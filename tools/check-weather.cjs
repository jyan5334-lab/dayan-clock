'use strict';
const assert = require('node:assert/strict');
const { createWeatherService, parseOpenMeteo, parseMet, parseWttr, astronomy, dst, num, codeCondition } = require('../desktop/weather.cjs');
const response = value => new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json' } });
const location = { latitude: 31.2, longitude: 121.5, city: 'Shanghai', country_name: 'China', timezone: 'Asia/Shanghai' };
const met = { properties: { timeseries: [{ time: '2026-11-29T06:00:00Z', data: { instant: { details: { air_temperature: 18, relative_humidity: 67, cloud_area_fraction: 92, wind_speed: 4 } }, next_1_hours: { summary: { symbol_code: 'rain' }, details: { precipitation_amount: 1.2 } } } }] } };
const wttr = { current_condition: [{ temp_C: '8', weatherCode: '122', humidity: '81', cloudcover: '95', weatherDesc: [{ value: 'Overcast' }] }] };
const open = { current: { time: '2026-11-29T14:00', temperature_2m: 20, relative_humidity_2m: 58, weather_code: 80, cloud_cover: 73 } };
(async () => {
  const checks = [];
  for (const invalid of [null, undefined, '', true, 'bad']) assert.equal(num(invalid), null);
  assert.equal(num('0'), 0);
  for (const code of [65, 67, 82]) assert.equal(codeCondition(code), 'heavy-rain');
  for (const code of [61, 63, 66, 80, 81]) assert.equal(codeCondition(code), 'rain');
  for (const parser of [parseOpenMeteo, parseMet, parseWttr]) assert.throws(() => parser({}));
  assert.equal(parseOpenMeteo(open).humidity, 58);
  assert.equal(parseMet(met).humidity, 67);
  assert.equal(parseWttr(wttr).humidity, 81);
  checks.push('null and corrupt payload rejection; WMO light/heavy showers');
  assert.equal(dst('America/New_York', new Date('2026-07-01T12:00Z')), true);
  assert.equal(dst('America/New_York', new Date('2026-01-01T12:00Z')), false);
  assert.equal(dst('Australia/Sydney', new Date('2026-01-01T12:00Z')), true);
  assert.equal(dst('Australia/Sydney', new Date('2026-07-01T12:00Z')), false);
  assert.equal(dst('Asia/Shanghai', new Date('2026-07-01T12:00Z')), false);
  const a = astronomy(new Date('2026-11-29T06:00Z'), 31.2, 121.5, 'Asia/Shanghai');
  assert.ok(a.sunrise && a.sunset && a.moonrise && a.moonset);
  assert.ok(a.moonPhase >= 0 && a.moonPhase <= 1 && a.moonIllumination >= 0 && a.moonIllumination <= 100);
  for (const key of ['moonrise', 'moonset']) assert.equal(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date(a[key])), '2026-11-29');
  const polar = astronomy(new Date('2026-06-21T12:00Z'), 78.2, 15.6, 'Arctic/Longyearbyen');
  assert.equal(polar.sunrise, null);assert.equal(polar.polarDay, true);
  for(const [latitude,longitude,timezone] of [[40.7,-74,'America/New_York'],[-33.9,151.2,'Australia/Sydney'],[-36.8,174.8,'Pacific/Auckland'],[21.3,-157.8,'Pacific/Honolulu']]){
    const date=new Date('2026-11-29T23:30Z'),events=astronomy(date,latitude,longitude,timezone),format=new Intl.DateTimeFormat('en-CA',{timeZone:timezone});
    for(const key of ['moonrise','moonset'])if(events[key])assert.equal(format.format(new Date(events[key])),format.format(date),timezone+' '+key+' civil date');
  }
  checks.push('northern/southern DST; local civil-day moon events; polar day');
  for (const target of ['open-meteo', 'met-no', 'wttr.in']) {
    const calls = [];
    const service = createWeatherService({ now: () => new Date('2026-11-29T06:00Z'), fetch: async url => {
      calls.push(url);
      if (url.includes('ipapi.co')) return response({ error: true });
      if (url.includes('ipwho.is')) return response({ success: true, ...location });
      if (url.includes('api.open-meteo')) return response(target === 'open-meteo' ? open : {});
      if (url.includes('api.met.no')) return response(target === 'met-no' ? met : {});
      if (url.includes('wttr.in')) return response(wttr);
      throw Error('unexpected URL');
    }});
    const state = await service.refresh();service.stop();
    assert.equal(state.provider, target);assert.equal(state.ok, true);assert.equal(state.stale, false);
    assert.equal(state.astronomySource, 'suncalc-1.9.0');assert.ok(state.moonrise);
    assert.ok(calls.some(url => url.includes('ipwho.is')));
    checks.push('validated provider path: ' + target);
  }
  let fail = false, calls = 0;
  const cache = createWeatherService({ fetch: async url => { calls++;if (fail) throw Error('offline');return response(url.includes('ipapi.co') ? location : open); } });
  const firstPromise = cache.refresh();assert.equal(cache.refresh(), firstPromise);
  const good = await firstPromise;fail = true;
  const stale = await cache.refresh();cache.stop();
  assert.equal(stale.condition, good.condition);assert.equal(stale.updatedAt, good.updatedAt);assert.equal(stale.stale, true);
  assert.equal(calls, 5);checks.push('refresh deduplication; offline last-good state');
  let published = 0;
  const aborting = createWeatherService({ timeoutMs: 20, onUpdate: () => published++, fetch: (_url, options) => new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(Error('aborted')), { once: true })) });
  const pending = aborting.refresh();aborting.stop();await pending;
  assert.equal(published, 0);assert.equal(aborting.getState(), null);
  const timeout = createWeatherService({ timeoutMs: 15, fetch: (_url, options) => new Promise((_resolve, reject) => options.signal.addEventListener('abort', () => reject(Error('aborted')), { once: true })) });
  assert.equal((await timeout.refresh()).ok, false);timeout.stop();
  checks.push('shutdown cancels pending fetch; request timeout');
  console.log(JSON.stringify({ result: 'PASS', checks, astronomy: a }, null, 2));
})().catch(error => { console.error(error.stack);process.exitCode = 1; });
