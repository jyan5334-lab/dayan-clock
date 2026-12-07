'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const workspace=require('./workspace-paths.cjs');
const root=path.resolve(__dirname,'..');
async function checkIslandWeather(browser,output){
  fs.mkdirSync(output,{recursive:true});
  const context=await browser.newContext({viewport:{width:1440,height:900},offline:true});
  const page=await context.newPage(),errors=[],external=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url());});
  const report={weather:[],cameras:[],fog:[],tracks:[],errors,external};
  async function mode(value){
    await page.evaluate(value=>{window.DayanIslandDirector.shot=()=>({mode:value,phase:.4});window.__pelican.cam.blend=1;},value);
    await page.waitForFunction(value=>window.__pelican.cam.mode===value,value);
    const frame=await page.evaluate(()=>{window.__pelican.cam.blend=1;return window.__pelican.getState().frames;});
    await page.waitForFunction(frame=>window.__pelican.cam.blend===1&&window.__pelican.getState().frames>frame+1,frame);
  }
  async function weather(condition){
    await page.evaluate(condition=>window.__pelican.setTestWeather({condition,temperatureC:condition==='snow'?-2:18}),condition);
    await page.waitForTimeout(2200);
  }
  async function pixels(){
    const png=await page.screenshot();
    return page.evaluate(async base64=>{
      const img=new Image();img.src='data:image/png;base64,'+base64;await img.decode();
      const canvas=document.createElement('canvas');canvas.width=96;canvas.height=60;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,96,60);
      const data=ctx.getImageData(0,0,96,60).data,colors=new Set();let black=0,white=0;
      for(let i=0;i<data.length;i+=4){colors.add((data[i]>>4)+','+(data[i+1]>>4)+','+(data[i+2]>>4));if(data[i]<4&&data[i+1]<4&&data[i+2]<4)black++;if(data[i]>245&&data[i+1]>245&&data[i+2]>245)white++;}
      return {colors:colors.size,black:black/5760,white:white/5760};
    },png.toString('base64'));
  }
  try{
    await page.goto(pathToFileURL(path.join(root,'assets/backgrounds/dynamic/island.html')).href+'?test=1');
    await page.waitForFunction(()=>window.__appReady,null,{timeout:90000});
    await page.evaluate(()=>window.__pelican.setTestDate('2026-11-29T13:00:00'));
    await mode('follow');
    await weather('clear');
    const clearLight=await page.evaluate(()=>({sun:window.__pelican.sunLight.intensity,hemi:window.__pelican.scene.children.find(item=>item.isHemisphereLight).intensity,environment:window.__pelican.scene.environmentIntensity}));
    await weather('cloudy');
    const cloudyLight=await page.evaluate(()=>({sun:window.__pelican.sunLight.intensity,hemi:window.__pelican.scene.children.find(item=>item.isHemisphereLight).intensity,environment:window.__pelican.scene.environmentIntensity}));
    for(const key of ['sun','hemi','environment'])assert.ok(cloudyLight[key]>=clearLight[key]*.84,`cloud cover should not crush ${key} light: ${JSON.stringify({clearLight,cloudyLight})}`);
    report.cloudyLight={clear:clearLight,cloudy:cloudyLight};
    const keys=['clear','partly-cloudy','cloudy','rain','heavy-rain','storm','fog','snow'];
    for(const key of keys){
      await weather(key);const before=await page.evaluate(()=>window.__pelican.getState().frames);await page.waitForTimeout(150);
      const s=await page.evaluate(()=>window.__pelican.getState()),p=await pixels();
      assert.ok(s.frames>before);assert.equal(s.weather.condition,key);assert.ok(p.colors>18&&p.black<.6&&p.white<.8,'blank '+key);
      if(['rain','heavy-rain','storm'].includes(key)){assert.ok(s.effects.rainStreaks>0&&s.effects.surfaceImpacts>0&&s.effects.bodySamples>0&&s.effects.shoreSwash);}
      if(key==='snow')assert.ok(s.effects.snowflakes>0&&s.effects.trackSegments>0);
      report.weather.push({key,pixels:p,effects:s.effects});await page.screenshot({path:path.join(output,key+'.png')});
      if(key==='storm'){
        for(let i=0;i<24;i++){await page.evaluate(()=>window.__pelican.setTestWeather({condition:'storm'}));await page.waitForTimeout(250);}
        assert.ok(await page.evaluate(()=>window.__pelican.testWeatherLayer.stats().lightningCount>0),'Repeated weather context must not postpone lightning forever');
      }
    }
    const samples=await page.evaluate(()=>new Promise(resolve=>{
      const p=window.__pelican,render=p.composer.render,samples=[];
      p.composer.render=function(...args){const result=render.apply(this,args);samples.push({...p.testWeatherLayer.trackState(),x:p.bike.root.position.x,z:p.bike.root.position.z});if(samples.length===75){p.composer.render=render;resolve(samples);}return result;};
    }));
    for(const s of samples){assert.ok(s.head);assert.ok(Math.hypot(s.head.x-s.x,s.head.z-s.z)<.00003);assert.ok(s.maxStep<=s.spacing+.00001);assert.ok(s.segments<s.capacity);}
    report.tracks.push({frames:samples.length,first:samples[0],last:samples.at(-1)});
    const fixed=await page.evaluate(()=>Array.from(window.__pelican.scene.getObjectByName('weather-snow-tire-tracks').geometry.attributes.position.array.slice(0,120)));
    await page.waitForTimeout(300);assert.deepEqual(await page.evaluate(()=>Array.from(window.__pelican.scene.getObjectByName('weather-snow-tire-tracks').geometry.attributes.position.array.slice(0,120))),fixed);
    await page.evaluate(()=>window.__pelican.setTestRoute(.9997));await page.waitForTimeout(150);
    const wrapBefore=await page.evaluate(()=>window.__pelican.testWeatherLayer.trackState());await page.waitForTimeout(900);
    const wrapAfter=await page.evaluate(()=>window.__pelican.testWeatherLayer.trackState());assert.equal(wrapAfter.breaks,wrapBefore.breaks,'route seam must preserve continuous trail');
    const recycled=await page.evaluate(()=>{
      const p=window.__pelican,t=p.scene.getObjectByName('weather-snow-tire-tracks'),saved=p.bike.root.position.clone(),heading=p.ride.h;p.ride.h=0;
      for(let i=0;i<p.testWeatherLayer.trackState().capacity*2;i++){p.bike.root.position.set(-40+i*.071,0,0);p.bike.root.updateMatrixWorld();p.testWeatherLayer.afterCamera(.033);}
      const positions=t.geometry.attributes.position.array,indices=t.geometry.index.array;let longest=0;
      for(let i=0;i<indices.length;i+=3)for(let j=0;j<3;j++){const a=indices[i+j]*3,b=indices[i+(j+1)%3]*3;longest=Math.max(longest,Math.hypot(positions[a]-positions[b],positions[a+2]-positions[b+2]));}
      const state=p.testWeatherLayer.trackState();p.ride.h=heading;p.bike.root.position.copy(saved);p.bike.root.updateMatrixWorld();return {state,longest};
    });
    assert.equal(recycled.state.segments,recycled.state.capacity-1);assert.ok(recycled.longest<.16,'recycled trail creates long triangle');report.tracks.push({wrapBefore,wrapAfter,recycled});
    const modes=['follow','side','chase','low','wide','overlook','orbit','aerial','coast'];
    for(const [width,height] of [[1440,900],[2560,1080],[390,844]]){
      await page.setViewportSize({width,height});
      for(const key of modes){
        await mode(key);await page.waitForTimeout(100);
        const s=await page.evaluate(()=>{const p=window.__pelican,c=p.renderer.domElement,v=p.bike.root.position.clone();v.y=1;v.project(p.camera);return {canvas:[c.clientWidth,c.clientHeight],aspect:p.camera.aspect,projection:v.toArray(),position:p.camera.position.toArray(),glError:p.renderer.getContext().getError()};});
        assert.deepEqual(s.canvas,[width,height]);assert.ok(Math.abs(s.aspect-width/height)<.001);assert.equal(s.glError,0);assert.ok(s.position.every(Number.isFinite));
        if(!['aerial','coast'].includes(key))assert.ok(Math.abs(s.projection[0])<1.05&&Math.abs(s.projection[1])<1.05&&s.projection[2]>-1&&s.projection[2]<1,'rider clipped '+key);
        const p=await pixels();assert.ok(p.colors>12&&p.black<.75&&p.white<.85,'blank camera '+key);
        report.cameras.push({width,height,mode:key,...s,pixels:p});
      }
    }
    await page.setViewportSize({width:1440,height:900});await weather('fog');await mode('aerial');
    for(const hour of [9,13,18,23]){
      await page.evaluate(hour=>window.__pelican.setTestDate('2026-11-29T'+String(hour).padStart(2,'0')+':00:00'),hour);await page.waitForTimeout(250);
      const s=await page.evaluate(()=>{const p=window.__pelican,center=new p.THREE.Vector3().applyMatrix4(p.camera.matrixWorldInverse),fog=p.testWeatherLayer.stats().fog,t=Math.max(0,Math.min(1,(-center.z-fog.near)/(fog.far-fog.near)));return {fog,centerFog:t*t*(3-2*t)};});
      assert.ok(s.fog.overview>.99&&s.fog.far>450&&s.centerFog>.15&&s.centerFog<.8);const p=await pixels();assert.ok(p.colors>12);report.fog.push({hour,...s,pixels:p});
      await page.screenshot({path:path.join(output,'fog-aerial-'+hour+'.png')});
    }
    await page.evaluate(()=>{
      const p=window.__pelican,render=p.composer.render;window.__fogFrames=[];
      p.composer.render=function(...args){const value=render.apply(this,args);window.__fogFrames.push(p.testWeatherLayer.stats().fog.far);return value;};window.__restoreFog=()=>{p.composer.render=render;};
      window.DayanIslandDirector.shot=()=>({mode:'follow',phase:.4});
    });
    await page.waitForFunction(()=>window.__pelican.cam.mode==='follow'&&window.__pelican.cam.blend===1,null,{timeout:30000});
    const transition=await page.evaluate(()=>{window.__restoreFog();return window.__fogFrames;});let maxStep=0;for(let i=1;i<transition.length;i++)maxStep=Math.max(maxStep,Math.abs(transition[i]-transition[i-1]));assert.ok(transition.length>30&&maxStep<60,'fog transition jumps');report.fogTransition={frames:transition.length,maxStep};
    const close=await page.evaluate(()=>window.__pelican.testWeatherLayer.stats().fog);assert.equal(close.overview,0);assert.ok(close.far<30);
    for(const [condition,hour,match] of [['heavy-rain',18,'下班时间'],['fog',9,'上班时间'],['storm',23,'雷雨']]){
      await weather(condition);await page.evaluate(hour=>window.__pelican.setTestDate('2026-11-29T'+String(hour).padStart(2,'0')+':00:00'),hour);
      await page.waitForFunction(match=>!document.getElementById('greeting').hidden&&document.getElementById('greeting').textContent.includes(match),match);
    }
    await weather('clear');const before=await page.evaluate(()=>window.__pelican.testWeatherLayer.stats());
    for(const key of [...keys,...keys]){await page.evaluate(key=>window.__pelican.setTestWeather({condition:key}),key);await page.waitForTimeout(80);}
    await page.waitForTimeout(300);const after=await page.evaluate(()=>window.__pelican.testWeatherLayer.stats());assert.ok(after.geometries<=before.geometries+2&&after.textures<=before.textures+2);
    report.resources={before,after};
    // A real weather update must reach the existing document without navigation.
    const navigations=[];page.on('framenavigated',f=>navigations.push(f.url()));
    await page.evaluate(()=>window.postMessage({type:'dayan:wallpaper-context',greetings:false,weather:{condition:'rain',location:{latitude:31.2,longitude:121.5}}},'*'));
    await page.waitForFunction(()=>window.__pelican.getState().weather?.condition==='rain'&&window.__pelican.getState().astronomy);
    assert.equal(await page.evaluate(()=>window.__pelican.getState().greetingsAllowed),false);assert.deepEqual(navigations,[]);
    const astronomical=await page.evaluate(()=>window.__pelican.getState().astronomy);assert.ok(Number.isFinite(astronomical.sun.altitude)&&Number.isFinite(astronomical.moon.altitude));report.astronomy=astronomical;
    assert.deepEqual(errors,[]);assert.deepEqual(external,[]);report.pass=true;
  }finally{fs.writeFileSync(path.join(output,'weather-report.json'),JSON.stringify(report,null,2));await context.close();}
  return report;
}
module.exports={checkIslandWeather};
if(require.main===module){
  const {chromium}=require(process.env.DAYAN_PLAYWRIGHT_MODULE||'playwright');
  (async()=>{const browser=await chromium.launch({headless:true,args:['--allow-file-access-from-files'],executablePath:process.env.DAYAN_BROWSER_EXE||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});try{const r=await checkIslandWeather(browser,process.env.DAYAN_WEATHER_OUTPUT||workspace.output('weather-1.6.36/source'));console.log(JSON.stringify({pass:r.pass,weather:r.weather.length,cameras:r.cameras.length,fog:r.fog.length}));}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
}
