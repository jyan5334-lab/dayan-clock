'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {_electron}=require(process.env.DAYAN_PLAYWRIGHT_MODULE||'playwright');
const workspace=require('./workspace-paths.cjs');
const root=path.resolve(__dirname,'..'),packaged=process.argv.includes('--packaged');
(async()=>{
  const profile=fs.mkdtempSync(workspace.temp('weather-network-'));
  const env={...process.env,DAYAN_TEST:'1',DAYAN_TEST_DATA:profile};delete env.ELECTRON_RUN_AS_NODE;
  const desktop=await _electron.launch({executablePath:packaged?path.join(process.env.DAYAN_RELEASE_DIR,'win-unpacked/DAYANClock.exe'):require(path.join(root,'node_modules/electron')),args:packaged?[]:[root],env});
  try{
    const result=await desktop.evaluate(async({app})=>{
      const require=process.getBuiltinModule('node:module').createRequire(app.getAppPath()+'/package.json');
      const path=require('node:path'),{createWeatherService,parseOpenMeteo,parseMet,parseWttr}=require(path.join(app.getAppPath(),'desktop/weather.cjs')),{networkFetch}=require(path.join(app.getAppPath(),'desktop/update-network.cjs'));
      const calls=[];
      const service=createWeatherService({fetch:async(url,options)=>{const start=Date.now();try{const response=await networkFetch(url,options);calls.push({host:new URL(url).host,status:response.status,ms:Date.now()-start});return response;}catch(e){calls.push({host:new URL(url).host,error:e.message,ms:Date.now()-start});throw e;}}});
      const state=await service.refresh();service.stop();
      const providers=[];
      if(state?.location){
        const {latitude:lat,longitude:lon}=state.location;
        const candidates=[
          [`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,cloud_cover&timezone=auto`,parseOpenMeteo],
          [`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`,parseMet],
          [`https://wttr.in/${lat},${lon}?format=j1`,parseWttr]
        ];
        for(const [url,parse] of candidates){const host=new URL(url).host,start=Date.now();try{
          const response=await networkFetch(url,{signal:AbortSignal.timeout(12000),headers:{Accept:'application/json','User-Agent':'DAYANClock (https://github.com/jyan5334-lab/dayan-clock)'}});
          const data=parse(await response.json());providers.push({host,ok:true,condition:data.condition,ms:Date.now()-start});
        }catch(e){providers.push({host,ok:false,error:e.message,ms:Date.now()-start});}}
      }
      return {ok:state?.ok,provider:state?.provider,condition:state?.condition,astronomySource:state?.astronomySource,hasSunrise:!!state?.sunrise,hasMoonPhase:Number.isFinite(state?.moonPhase),calls,providers};
    });
    fs.writeFileSync(path.join(profile,'network-report.json'),JSON.stringify(result,null,2));
    console.log(JSON.stringify({packaged,profile,...result},null,2));
    assert.equal(result.ok,true,'Real desktop-network weather request failed');assert.equal(result.hasMoonPhase,true);
  }finally{await desktop.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
