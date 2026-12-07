'use strict';

const SunCalc = require('suncalc');
const REFRESH_MS = 30 * 60 * 1000;
const USER_AGENT = 'DAYANClock (https://github.com/jyan5334-lab/dayan-clock)';
const num = value => value == null || value === '' || typeof value === 'boolean' ? null : Number.isFinite(Number(value)) ? Number(value) : null;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

async function json(fetch, url, signal, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': USER_AGENT }, signal: AbortSignal.any([signal, controller.signal]) });
    if (!response.ok) throw Error(`weather HTTP ${response.status}`);
    return await response.json();
  } finally { clearTimeout(timer); }
}

function zoneParts(timeZone, date) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date);
  const get = type => Number(parts.find(p => p.type === type).value);
  return { year: get('year'), month: get('month'), day: get('day') };
}
function offsetMinutes(timeZone, date) {
  const text = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' }).formatToParts(date).find(p => p.type === 'timeZoneName').value;
  const match = text.match(/GMT([+-])(\d{2}):(\d{2})/);
  return match ? (match[1] === '-' ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3])) : 0;
}
function dst(timeZone, date) {
  const { year } = zoneParts(timeZone, date);
  return offsetMinutes(timeZone, date) > Math.min(offsetMinutes(timeZone, new Date(Date.UTC(year, 0, 1))), offsetMinutes(timeZone, new Date(Date.UTC(year, 6, 1))));
}
function season(latitude, month) {
  const north = ['winter', 'spring', 'summer', 'autumn'][Math.floor(month % 12 / 3)];
  return latitude >= 0 ? north : ({ winter: 'summer', spring: 'autumn', summer: 'winter', autumn: 'spring' })[north];
}
function astronomy(date, latitude, longitude, timezone) {
  const { year, month, day } = zoneParts(timezone, date);
  const dayUTC = Date.UTC(year, month - 1, day);
  let midnight = dayUTC - offsetMinutes(timezone, new Date(dayUTC)) * 60000;
  midnight = dayUTC - offsetMinutes(timezone, new Date(midnight)) * 60000;
  const noon = new Date(midnight + 12 * 3600000), sun = SunCalc.getTimes(noon, latitude, longitude);
  // SunCalc's moon search is UTC-day based. Join adjacent UTC days, then keep
  // only events in the location's civil day (including DST transitions).
  const events = [];
  for (const delta of [-1, 0, 1]) events.push(SunCalc.getMoonTimes(new Date(dayUTC + delta * 86400000), latitude, longitude, true));
  const iso = value => value instanceof Date && Number.isFinite(value.getTime()) ? value.toISOString() : null;
  const inDay = value => value && JSON.stringify(zoneParts(timezone, value)) === JSON.stringify({ year, month, day });
  const moon = SunCalc.getMoonIllumination(date);
  return { source: 'suncalc-1.9.0', sunrise: iso(sun.sunrise), sunset: iso(sun.sunset),
    moonrise: iso(events.map(e => e.rise).find(inDay)), moonset: iso(events.map(e => e.set).find(inDay)),
    moonPhase: moon.phase, moonIllumination: moon.fraction * 100,
    polarDay: !iso(sun.sunrise) && SunCalc.getPosition(noon, latitude, longitude).altitude > 0,
    polarNight: !iso(sun.sunrise) && SunCalc.getPosition(noon, latitude, longitude).altitude <= 0 };
}
function codeCondition(code) {
  if ([95, 96, 99].includes(code)) return 'storm';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
  if ([45, 48].includes(code)) return 'fog';
  if ([65, 67, 82].includes(code)) return 'heavy-rain';
  if ([51, 53, 55, 56, 57, 61, 63, 66, 80, 81].includes(code)) return 'rain';
  if (![0, 1, 2, 3].includes(code)) throw Error('invalid WMO code');
  return code === 2 ? 'partly-cloudy' : code === 3 ? 'cloudy' : 'clear';
}
function parseOpenMeteo(data) {
  const c = data.current;
  if (!c || num(c.temperature_2m) == null || num(c.weather_code) == null || !Number.isFinite(Date.parse(c.time))) throw Error('invalid Open-Meteo payload');
  return { provider: 'open-meteo', condition: codeCondition(num(c.weather_code)), weatherCode: num(c.weather_code), temperatureC: num(c.temperature_2m), humidity: num(c.relative_humidity_2m), feelsLikeC: num(c.apparent_temperature), cloudCover: clamp(num(c.cloud_cover) ?? 0, 0, 100), precipitationMm: num(c.precipitation) ?? 0, rainMm: num(c.rain) ?? 0, windKmh: num(c.wind_speed_10m), isDay: c.is_day == null ? null : Boolean(c.is_day), observedAt: c.time };
}
function parseMet(data) {
  const first = data.properties?.timeseries?.[0], instant = first?.data?.instant?.details, next = first?.data?.next_1_hours || first?.data?.next_6_hours;
  const symbol = next?.summary?.symbol_code || '', precipitation = num(next?.details?.precipitation_amount) ?? 0, cloud = clamp(num(instant?.cloud_area_fraction) ?? 0, 0, 100);
  if (num(instant?.air_temperature) == null || !symbol || !Number.isFinite(Date.parse(first?.time))) throw Error('invalid MET payload');
  const condition = /thunder/.test(symbol) ? 'storm' : /snow|sleet|hail/.test(symbol) ? 'snow' : /rain|drizzle|shower/.test(symbol) ? /heavy/.test(symbol) || precipitation / (first.data.next_1_hours ? 1 : 6) > 3 ? 'heavy-rain' : 'rain' : /fog/.test(symbol) ? 'fog' : cloud > 85 ? 'cloudy' : cloud > 45 ? 'partly-cloudy' : 'clear';
  return { provider: 'met-no', condition, weatherCode: null, temperatureC: num(instant.air_temperature), humidity: num(instant.relative_humidity), feelsLikeC: null, cloudCover: cloud, precipitationMm: precipitation, rainMm: precipitation, windKmh: num(instant.wind_speed) == null ? null : num(instant.wind_speed) * 3.6, isDay: null, observedAt: first.time };
}
function parseWttr(data) {
  const c = data.current_condition?.[0];
  if (!c || num(c.temp_C) == null || num(c.weatherCode) == null || !c.weatherDesc?.[0]?.value) throw Error('invalid wttr payload');
  const cloud = clamp(num(c.cloudcover) ?? 0, 0, 100), rain = num(c.precipMM) ?? 0, text = c.weatherDesc[0].value.toLowerCase();
  const condition = /thunder|storm/.test(text) ? 'storm' : /snow|sleet|ice/.test(text) ? 'snow' : /heavy rain|torrential/.test(text) ? 'heavy-rain' : /rain|drizzle|shower/.test(text) ? 'rain' : /fog|mist/.test(text) ? 'fog' : cloud > 85 ? 'cloudy' : cloud > 45 ? 'partly-cloudy' : 'clear';
  return { provider: 'wttr.in', condition, weatherCode: num(c.weatherCode), temperatureC: num(c.temp_C), humidity: num(c.humidity), feelsLikeC: num(c.FeelsLikeC), cloudCover: cloud, precipitationMm: rain, rainMm: rain, windKmh: num(c.windspeedKmph), isDay: null, observedAt: c.localObsDateTime || c.observation_time || null };
}
function createWeatherService({ fetch, onUpdate, refreshMs = REFRESH_MS, timeoutMs = 9000, now = () => new Date() } = {}) {
  if (typeof fetch !== 'function') throw new TypeError('weather service requires fetch');
  let timer = null, running = null, controller = null, last = null, location = null, locationAt = 0, stopped = false;
  const request = (url, signal) => json(fetch, url, signal, timeoutMs);
  async function locate(signal) {
    for (const url of ['https://ipapi.co/json/', 'https://ipwho.is/']) {
      try {
        const d = await request(url, signal), latitude = num(d.latitude), longitude = num(d.longitude);
        if (signal.aborted) throw Error('aborted');
        if (d.error || d.success === false || latitude == null || longitude == null || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) throw Error('invalid location');
        const timezone = typeof d.timezone === 'string' ? d.timezone : d.timezone?.id;
        zoneParts(timezone || 'UTC', now());
        return { latitude, longitude, city: d.city || '', country: d.country_name || d.country || '', timezone: timezone || 'UTC' };
      } catch (e) { if (signal.aborted) throw e; }
    }
    throw Error('weather location unavailable');
  }
  async function fetchWeather(loc, signal) {
    const lat = encodeURIComponent(loc.latitude), lon = encodeURIComponent(loc.longitude);
    const candidates = [
      [`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,rain,weather_code,cloud_cover,wind_speed_10m,is_day&timezone=auto&forecast_days=1`, parseOpenMeteo],
      [`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`, parseMet],
      [`https://wttr.in/${lat},${lon}?format=j1`, parseWttr]
    ];
    for (const [url, parse] of candidates) { try { const data = parse(await request(url, signal)); if (signal.aborted) throw Error('aborted'); return data; } catch (e) { if (signal.aborted) throw e; } }
    throw Error('all weather providers failed');
  }
  function publish(value) { if (stopped) return; last = value; try { onUpdate?.(value); } catch {} }
  function refresh() {
    if (stopped) return Promise.resolve(last);
    if (running) return running;
    controller = new AbortController(); const signal = controller.signal;
    running = (async () => {
      try {
        if (!location || now().getTime() - locationAt > 6 * 3600000) {
          try { location = await locate(signal); locationAt = now().getTime(); } catch (e) { if (!location || signal.aborted) throw e; }
        }
        const data = await fetchWeather(location, signal), date = now(), timezone = location.timezone;
        const a = astronomy(date, location.latitude, location.longitude, timezone);
        publish({ ...data, ...a, astronomySource: a.source, ok: true, stale: false, location: { ...location }, timezone,
          isDaylightSavingTime: dst(timezone, date), season: season(location.latitude, zoneParts(timezone, date).month), updatedAt: date.toISOString() });
      } catch {
        if (!signal.aborted) publish(last?.ok ? { ...last, stale: true, error: 'weather unavailable' } : { ok: false, condition: 'unknown', stale: true, error: 'weather unavailable', updatedAt: now().toISOString() });
      }
      return last;
    })().finally(() => { running = null; controller = null; });
    return running;
  }
  return { start() { stopped = false; refresh(); clearInterval(timer); timer = setInterval(refresh, refreshMs); timer.unref?.(); return last; }, stop() { stopped = true; clearInterval(timer); timer = null; controller?.abort(); }, refresh, getState() { return last; } };
}
module.exports = { createWeatherService, parseOpenMeteo, parseMet, parseWttr, astronomy, dst, num, codeCondition };
