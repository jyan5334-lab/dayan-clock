const director=window.DayanIslandDirector;
let environmentReady=false;
const cam={mode:'',focus:V3(),fromP:V3(),fromT:V3(),lastRider:V3(),followBlend:false,blend:1,init:false};
const desiredP=V3(),desiredT=V3(),offset=V3(),projected=V3(),forward=V3(),left=V3();
const greetingEl=document.getElementById('greeting');
let greetingsAllowed=window.parent===window, greetingUntil=0, greetingAt=-Infinity, greetingSlot='', slowUntil=0, actionAt=Infinity;
let simTime=0, frameCount=0, lastTime=0, raf=0, suspended=false, contextLost=false, hour=0, qualityTier=0, renderCost=0;
let dateProvider=()=>new Date();
const nowDate=()=>dateProvider();
let weatherState=null;
const weatherLayer=createWeatherLayer({THREE,scene,camera,renderer,sky,skyUniforms,sunLight,hemiLight,env,uWind,uTime,terrain,ocean,road,groundY,roadSample,ROAD_LEN,roadDist,HOUSES,WATER_Y,pelican,bike,ride,cam});
let astronomyAt=-Infinity, astronomySun=null, astronomyMoon=null;
function updateAstronomy(date){
  const loc=weatherState?.location;
  if(!loc||!Number.isFinite(loc.latitude)||!Number.isFinite(loc.longitude)){astronomySun=null;astronomyMoon=null;return;}
  if(Math.abs(date.getTime()-astronomyAt)<1000)return;
  astronomyAt=date.getTime();astronomySun=SunCalc.getPosition(date,loc.latitude,loc.longitude);
  astronomyMoon=SunCalc.getMoonPosition(date,loc.latitude,loc.longitude);
}
function setWeather(weather){weatherState=weather;astronomyAt=-Infinity;weatherLayer.setWeather(weather);}
function stepWeather(dt){weatherLayer.step(dt);}
function applyWeatherLighting(){weatherLayer.lighting();}
/* Rear-quarter cameras preserve the road ahead and the rider silhouette. */
function setCamMode(mode,animate=true){
  if(!['follow','side','orbit','aerial','coast','chase','low','wide','overlook'].includes(mode)||mode===cam.mode)return;
  const overview=value=>['aerial','coast'].includes(value);
  cam.followBlend=!overview(cam.mode)&&!overview(mode);
  cam.fromP.copy(camera.position);cam.fromT.copy(cam.focus);cam.lastRider.set(ride.x,0,ride.z);
  cam.mode=mode;cam.blend=animate&&cam.init?0:1;actionAt=performance.now()+6500;
}
function updateCamera(dt,date){
  const shot=director.shot(date);setCamMode(shot.mode);
  const fit=Math.max(1,Math.min(1.4,1.1/camera.aspect));
  const fov=camera.aspect<1?70:54;
  if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
  forward.set(Math.cos(ride.h),0,-Math.sin(ride.h));left.set(Math.sin(ride.h),0,Math.cos(ride.h));
  desiredT.set(ride.x+2.8*forward.x,.55,ride.z+2.8*forward.z);
  if(cam.mode==='aerial'){
    const angle=shot.phase*.28;
    desiredP.set(-140*Math.cos(angle)*fit,115*fit,165*Math.cos(angle)*fit);desiredT.set(0,0,0);
  }else if(cam.mode==='coast'){
    desiredP.set(26,3.1,-48);desiredT.set(34,-.6,-66);
  }else{
    let back=5.8,lateral=-1.25,height=1.55;
    if(cam.mode==='side'){back=5.5;lateral=2.15;height=1.45;}
    else if(cam.mode==='orbit'){back=5.9;lateral=2.4*Math.sin(simTime/38);height=1.6;}
    else if(cam.mode==='chase'){back=7;lateral=0;height=1.35;}
    else if(cam.mode==='low'){back=6.4;lateral=-1.65;height=.95;}
    else if(cam.mode==='wide'){back=11;lateral=3.8;height=3.8;}
    else if(cam.mode==='overlook'){back=20;lateral=-9;height=12;}
    // Leave room for the full wheel and waving/leaning poses, including 4:3.
    const riderFit=fit*1.08;
    desiredP.copy(desiredT).addScaledVector(forward,-back*riderFit).addScaledVector(left,lateral*riderFit);
    desiredP.y+=height*riderFit;
  }
  if(cam.blend<1&&cam.followBlend){
    const dx=ride.x-cam.lastRider.x,dz=ride.z-cam.lastRider.z;
    cam.fromP.x+=dx;cam.fromP.z+=dz;cam.fromT.x+=dx;cam.fromT.z+=dz;
  }
  cam.lastRider.set(ride.x,0,ride.z);cam.blend=Math.min(1,cam.blend+dt/8);
  const t=cam.blend*cam.blend*(3-2*cam.blend);
  if(cam.blend<1){camera.position.lerpVectors(cam.fromP,desiredP,t);cam.focus.lerpVectors(cam.fromT,desiredT,t);}
  else{camera.position.copy(desiredP);cam.focus.copy(desiredT);}
  camera.position.y=Math.max(camera.position.y,groundY(camera.position.x,camera.position.z)+(cam.mode==='low'?1.1:1.6));
  camera.lookAt(cam.focus);camera.updateMatrixWorld();cam.init=true;
}

function stabilizeSceneDepth(){
  // Render the terrain first, then water and road. Water does not write a
  // competing depth value, so the shoreline cannot alternate between meshes.
  terrain.renderOrder=0;
  ocean.renderOrder=1;
  ocean.material.depthTest=true;
  ocean.material.depthWrite=false;
  road.renderOrder=2;
  road.material.polygonOffset=true;
  road.material.polygonOffsetFactor=-1;
  road.material.polygonOffsetUnits=-1;
  for(const mat of [lineMat,centerMat]){
    mat.polygonOffset=true;
    mat.polygonOffsetFactor=-2;
    mat.polygonOffsetUnits=-2;
  }
  for(const mat of [vegMat,palmMat,grassMat,flowerMat]){
    mat.polygonOffset=true;
    mat.polygonOffsetFactor=-1;
    mat.polygonOffsetUnits=-1;
  }
  // Window materials are created inside the village builder, so find them by
  // their stable colors after the world has been assembled.
  scene.traverse(obj=>{
    const mats=Array.isArray(obj.material)?obj.material:[obj.material];
    for(const mat of mats){
      if(!mat?.color)continue;
      const color=mat.color.getHex();
      if(color!==0x3a4655&&color!==0x33404e)continue;
      mat.polygonOffset=true;
      mat.polygonOffsetFactor=-1;
      mat.polygonOffsetUnits=-1;
    }
  });
  const compileOcean=ocean.material.onBeforeCompile;
  ocean.material.onBeforeCompile=(shader,renderer)=>{
    compileOcean(shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace(
      'diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 5.5, vDepth));',
      'if(vDepth < -0.08) discard;\n         diffuseColor.rgb = mix(uShallow, uDeep, smoothstep(0.0, 5.5, vDepth));'
    );
  };
  ocean.material.needsUpdate=true;
}
function showGreeting(date,now){
  const slot=director.period(date)||'daytime';
  const signature=slot+':'+(weatherState?.condition||'clear');
  if(greetingSlot&&signature!==greetingSlot){greetingUntil=0;greetingAt=-Infinity;greetingSlot='';}
  if(!greetingsAllowed||['aerial','coast','overlook'].includes(cam.mode)||cam.blend<1||now-greetingAt<12*60*1000)return;
  const message=weatherLayer.reminder(date)||director.greeting(date);
  if(!message)return;
  greetingEl.textContent=message;greetingUntil=now+14000;greetingAt=now;greetingSlot=signature;
  pelican.greet(-1);slowUntil=now+3200;
}
window.addEventListener('message',event=>{
  if(event.source!==window.parent||event.data?.type!=='dayan:wallpaper-context')return;
  if(event.data.weather)setWeather(event.data.weather);
  if(typeof event.data.greetings!=='boolean')return;
  greetingsAllowed=event.data.greetings;
  if(!greetingsAllowed){greetingEl.hidden=true;greetingUntil=0;}
});
function positionGreeting(now){
  if(!greetingsAllowed||now>=greetingUntil||['aerial','coast','overlook'].includes(cam.mode)){greetingEl.hidden=true;return;}
  pelican.head.getWorldPosition(projected);projected.y+=.25;projected.project(camera);
  if(projected.z>1||Math.abs(projected.x)>1||Math.abs(projected.y)>1){greetingEl.hidden=true;return;}
  greetingEl.hidden=false;
  const x=(projected.x*.5+.5)*innerWidth,y=(-projected.y*.5+.5)*innerHeight;
  greetingEl.style.left=Math.max(16,Math.min(innerWidth-greetingEl.offsetWidth-16,x+22))+'px';
  greetingEl.style.top=Math.max(20,Math.min(innerHeight-greetingEl.offsetHeight-20,y-greetingEl.offsetHeight-22))+'px';
}
function degradeQuality(){
  if(qualityTier>=3)return;
  qualityTier++;
  if(qualityTier===1)pixelRatio=Math.max(1,pixelRatio*.86);
  if(qualityTier===2)bloomPass.enabled=false;
  if(qualityTier===3){
    sunLight.shadow.mapSize.set(1024,1024);
    if(sunLight.shadow.map){sunLight.shadow.map.dispose();sunLight.shadow.map=null;}
  }
  renderer.setPixelRatio(pixelRatio);composer.setPixelRatio(pixelRatio);onResize();
}
function frame(now){
  if(suspended||contextLost)return;raf=requestAnimationFrame(frame);
  if(lastTime&&now-lastTime<32)return;
  const rdt=Math.min(lastTime?(now-lastTime)/1000:1/30,.065);lastTime=now;
  const started=performance.now(),date=nowDate();hour=director.localHour(date);
  updateAstronomy(date);stepWeather(rdt);
  updateTimeOfDay(hour);
  applyWeatherLighting();
  ride.timeScale=now<slowUntil?.55:1;
  const dt=rdt*ride.timeScale;simTime+=dt;uTime.value=simTime;
  stepRide(dt,simTime);bike.root.updateMatrixWorld();bike.root.worldToLocal(camLocal.copy(camera.position));
  pelican.update(dt,{time:simTime,theta:ride.crank,speed:ride.v,effort:ride.effort,lean:ride.lean,pedal:pedalPos,pedalPitch,grip:gripPos,turnK:ride.turnK,stopped:ride.v<.1,camLocal});
  for(const f of world.update)f(dt,simTime);
  const n=env.night;bike.headlight.intensity=n*60;bike.lensMat.emissiveIntensity=.1+n*8;
  bike.rearLightMat.emissiveIntensity=.3+n*2.2*(.75+.25*Math.sin(simTime*6));
  updateCamera(rdt,date);sky.position.copy(camera.position);
  const shadowEnabled=!['aerial','coast','overlook'].includes(cam.mode);
  if(sunLight.castShadow!==shadowEnabled){
    sunLight.castShadow=shadowEnabled;
    sunLight.shadow.needsUpdate=true;
  }
  const ld=sunLight.userData.dir||sunDir;
  const shadowLead=shadowEnabled?8:0;
  sunLight.target.position.set(
    ride.x+.5+Math.cos(ride.h)*shadowLead,
    0,
    ride.z-Math.sin(ride.h)*shadowLead
  );
  sunLight.position.copy(sunLight.target.position).addScaledVector(ld,80);
  if(now>=actionAt&&!['aerial','coast','overlook'].includes(cam.mode)){pelican.greet(-1);slowUntil=now+3500;actionAt=Infinity;}
  weatherLayer.afterCamera(rdt);showGreeting(date,now);positionGreeting(now);composer.render();
  if(renderer.getContext().isContextLost())return;
  frameCount++;
  window.__dayanIslandLifecycle?.frame();
  renderCost=renderCost*.97+(performance.now()-started)*.03;
  if(frameCount%600===0&&renderCost>38)degradeQuality();
  if(!window.__appReady){window.__appReady=true;document.documentElement.dataset.ready='true';document.getElementById('loader').hidden=true;}
}
function resume(){
  cancelAnimationFrame(raf);lastTime=0;suspended=document.hidden||document.documentElement.dataset.fallback==='true';
  if(!suspended&&!contextLost)raf=requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',resume);
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();contextLost=true;cancelAnimationFrame(raf);});
renderer.domElement.addEventListener('webglcontextrestored',()=>{contextLost=false;environmentReady=false;updateTimeOfDay(director.localHour(nowDate()),false);resume();scheduleEnvironment();});
window.addEventListener('dayan:island-pause',()=>{suspended=true;cancelAnimationFrame(raf);});
window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);});
ride.vTarget=17/3.6;ride.v=ride.vTarget;
stabilizeSceneDepth();
// Render the first frame without blocking on a full PMREM rebuild. Refresh the
// environment during idle time so background switching reaches the desktop
// quickly while retaining the original lighting quality afterwards.
updateTimeOfDay(director.localHour(nowDate()),false);
const scheduleIdle=window.requestIdleCallback
  ? callback=>window.requestIdleCallback(callback,{timeout:1500})
  : callback=>window.setTimeout(callback,80);
function scheduleEnvironment(){
  if(window.__dayanIslandLifecycle?.attempt)return;
  scheduleIdle(()=>{if(!contextLost&&!suspended)updateTimeOfDay(director.localHour(nowDate()),true);});
}
window.__pelican={testWeatherLayer:new URLSearchParams(location.search).get('test')==='1'?weatherLayer:undefined,THREE,scene,camera,renderer,composer,bloomPass,sunLight,ride,bike,pelican,cam,
  getState:()=>({effects:weatherLayer.stats(),astronomy:astronomySun&&{sun:{...astronomySun},moon:{...astronomyMoon}},hour,night:env.night,mode:cam.mode,frames:frameCount,timeScale:ride.timeScale,greetingsAllowed,qualityTier,renderCost,weather:weatherState}),
  setTestDate:date=>{if(new URLSearchParams(location.search).get('test')==='1')dateProvider=date===null?()=>new Date():()=>new Date(date);},
  setTestRoute:fraction=>{if(new URLSearchParams(location.search).get('test')==='1')ride.s=Math.max(0,Math.min(1,fraction))*ROAD_LEN;},
  setTestWeather:weather=>{if(new URLSearchParams(location.search).get('test')==='1')setWeather(weather);}

};
// Settle shader compilation before the first full-resolution frame and PMREM.
if(window.__dayanIslandLifecycle?.attempt){degradeQuality();degradeQuality();}
renderer.compileAsync(scene,camera).then(()=>{
  if(document.documentElement.dataset.fallback==='true')return;
  resume();scheduleEnvironment();
}).catch(error=>window.__dayanIslandLifecycle?.fail('shader-initialization',error.message));
