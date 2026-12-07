'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {pathToFileURL}=require('node:url');
const {chromium,_electron}=require(process.env.DAYAN_PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..');
const output=path.resolve(process.env.DAYAN_RECOVERY_OUTPUT||'D:/Codex/Outputs/dayan-startup-recovery');
fs.mkdirSync(output,{recursive:true});
const checks=[];
async function poll(page,predicate,timeout=120000){
  const until=Date.now()+timeout;
  while(Date.now()<until){
    if(await page.evaluate(predicate).catch(()=>false))return;
    await page.waitForTimeout(100);
  }
  throw new Error('Timed out waiting for packaged page condition');
}
function watchdogTests(){
  function fixture(attempt=0){
    let now=0,tick,start;
    const listeners={},messages=[],navigations=[];
    const elements={loader:{},greeting:{}};
    const document={hidden:false,documentElement:{dataset:{}},getElementById:id=>elements[id],addEventListener:(type,fn)=>listeners[type]=fn,createElement:()=>({}),body:{append(){}}};
    const window={parent:{postMessage:value=>messages.push(value)},addEventListener:(type,fn)=>listeners[type]=fn,dispatchEvent:event=>listeners[event.type]?.(event)};
    const context={window,document,URL,Event,performance:{now:()=>now},location:{href:'file:///island.html?recovery='+attempt,replace:url=>navigations.push(url)},setInterval:fn=>(tick=fn,1),clearInterval:()=>{},setTimeout:fn=>(start=fn,2),clearTimeout:()=>{start=null;}};
    vm.runInNewContext(fs.readFileSync(path.join(root,'assets/backgrounds/dynamic/island-boot.js'),'utf8'),context);
    return {window,document,messages,navigations,listeners,elements,advance:ms=>{now+=ms;tick();},start:()=>start?.()};
  }
  let f=fixture();f.advance(45001);assert.equal(f.document.documentElement.dataset.fallback,'true');assert.equal(f.document.documentElement.dataset.ready,undefined);f.advance(4001);assert.match(f.navigations[0],/recovery=1/);
  f=fixture(2);f.listeners.error({message:'Error creating WebGL context.'});f.advance(100000);assert.equal(f.navigations.length,0);assert.equal(f.elements.loader.hidden,false);
  f=fixture();f.window.__dayanIslandLifecycle.frame();f.listeners.webglcontextlost({preventDefault(){}});f.advance(10001);assert.equal(f.document.documentElement.dataset.fallback,'true');
  f=fixture();f.window.__dayanIslandLifecycle.frame();f.listeners.webglcontextlost({preventDefault(){}});f.listeners.webglcontextrestored();f.window.__dayanIslandLifecycle.frame();f.advance(11000);assert.equal(f.document.documentElement.dataset.ready,'true');assert.equal(f.navigations.length,0);
  f=fixture();f.document.hidden=true;f.advance(90000);assert.equal(f.document.documentElement.dataset.fallback,undefined);f.document.hidden=false;f.listeners.visibilitychange();f.advance(5000);assert.equal(f.document.documentElement.dataset.fallback,undefined);f.listeners.pagehide();f.advance(100000);assert.equal(f.navigations.length,0);
  f=fixture();f.window.__dayanIslandLifecycle.frame();f.advance(25001);assert.equal(f.document.documentElement.dataset.fallback,'true');
  checks.push('watchdog: first-frame, bounded retries, permanent loss, native restore, hidden/pagehide, stalled frames');
}
async function browserTests(){
  const browserExe=process.env.DAYAN_BROWSER_EXE||(process.platform==='win32'&&fs.existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')?'C:/Program Files/Google/Chrome/Application/chrome.exe':process.platform==='win32'?'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe':undefined);
  const browser=await chromium.launch({headless:true,...(browserExe?{executablePath:browserExe}:{}),args:['--allow-file-access-from-files']});
  const url=pathToFileURL(path.join(root,'assets/backgrounds/dynamic/island.html')).href;
  try{
    const failure=await browser.newContext({viewport:{width:1280,height:720}});
    await failure.addInitScript(()=>{
      const getContext=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args){if(/webgl/i.test(type))return null;return getContext.call(this,type,...args);};
    });
    const page=await failure.newPage();
    const attempts=[];page.on('framenavigated',frame=>{if(frame===page.mainFrame())attempts.push(frame.url());});
    await page.goto(url);await page.waitForFunction(()=>document.documentElement.dataset.fallback==='true');
    assert.equal(await page.locator('#loader').isVisible(),true);
    const pixels=await page.evaluate(async()=>{
      const img=new Image();img.src='preview-pelican-island.png';await img.decode();const c=document.createElement('canvas');c.width=64;c.height=36;const ctx=c.getContext('2d');ctx.drawImage(img,0,0,64,36);return new Set(ctx.getImageData(0,0,64,36).data).size;
    });
    assert.ok(pixels>40,'fallback must contain an actual island image');
    await page.waitForURL(/recovery=2/,{timeout:35000});
    await page.waitForFunction(()=>document.documentElement.dataset.fallback==='true');
    await page.waitForTimeout(14000);
    assert.equal(attempts.length,3,'no unbounded reload loop');
    await page.screenshot({path:path.join(output,'webgl-unavailable.png')});
    await failure.close();checks.push('browser: unavailable WebGL shows island poster; stops after two retries');

    const context=await browser.newContext({viewport:{width:1280,height:720}});
    await context.addInitScript(()=>{
      const getContext=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args){if(/webgl/i.test(type)&&!location.search.includes('recovery=1'))return null;return getContext.call(this,type,...args);};
    });
    const recovered=await context.newPage();
    await recovered.goto(url);await recovered.waitForURL(/recovery=1/,{timeout:20000});
    await recovered.waitForSelector('html[data-ready=true]',{timeout:60000});
    const before=await recovered.evaluate(()=>window.__pelican.getState().frames);
    await recovered.evaluate(()=>{window.__lostExtension=window.__pelican.renderer.getContext().getExtension('WEBGL_lose_context');window.__lostExtension.loseContext();});
    await recovered.waitForSelector('html[data-render-state="context-lost"]');
    await recovered.evaluate(()=>window.__lostExtension.restoreContext());
    await recovered.waitForFunction(before=>document.documentElement.dataset.ready==='true'&&window.__pelican.getState().frames>before+3,before,{timeout:45000});
    await recovered.screenshot({path:path.join(output,'native-context-restored.png')});
    // Exhausted retry budget must still leave a usable wallpaper, not a loader.
    await recovered.evaluate(()=>window.__lostExtension.loseContext());
    await recovered.waitForSelector('html[data-fallback=true]',{timeout:18000});
    assert.equal(await recovered.locator('#loader').isVisible(),true);
    await context.close();checks.push('browser: transient startup failure recovers animation; context restores without navigation; permanent loss falls back');
  }finally{await browser.close();}
}
async function desktopTests(){
  const packaged=process.argv.includes('--packaged');
  const data=fs.mkdtempSync('D:/Codex/Temp/dayan-island-startup-');
  fs.writeFileSync(path.join(data,'preferences.json'),JSON.stringify({settingsGuideVersion:1,autoStart:true,style:2,displaySettings:{showAlmanac:false,showClockDate:false,modes:{clock:false,watch:false,down:false,up:false}},windowLayers:{unlocked:'bottom',locked:'top',displayScope:'all'},widget:{privateContent:{version:2,simpleTimers:Array.from({length:14},()=>({clock:true,mode:'up',background:'pelican-island',target:300000,elapsed:0}))}}}));
  const env={...process.env,DAYAN_TEST:'1',DAYAN_TEST_DATA:data};delete env.ELECTRON_RUN_AS_NODE;
  const desktop=await _electron.launch({executablePath:packaged?path.join(process.env.DAYAN_RELEASE_DIR,'win-unpacked/DAYANClock.exe'):require(path.join(root,'node_modules/electron')),args:[...(packaged?[]:[root]),'--dayan-login-start'],env});
  try{
    const page=await desktop.firstWindow();
    await page.waitForSelector('html[data-desktop-hosted=true]',{timeout:45000});
    const waitSettled=()=>poll(page,()=>{
      const frames=[...document.querySelectorAll('.wallpaper-media>iframe')];
      return frames.length>0&&frames.every(f=>{const d=f.contentDocument?.documentElement.dataset;return d?.ready==='true'||d?.fallback==='true';});
    });
    await waitSettled();
    const initial=await page.evaluate(()=>[...document.querySelectorAll('.wallpaper-media>iframe')].map(f=>({display:f.dataset.display,delay:f.dataset.startDelay,state:f.contentDocument.documentElement.dataset.renderState,frames:f.contentWindow.__pelican?.getState().frames})));
    assert.equal(initial.length,await desktop.evaluate(({screen})=>screen.getAllDisplays().length));
    assert.equal(initial.every(f=>f.state==='running'),true,'normal multi-display startup must animate: '+JSON.stringify(initial));
    assert.equal(new Set(initial.map(f=>f.delay)).size,initial.length);
    const gpu=await desktop.evaluate(({app})=>app.getAppMetrics().find(p=>p.type==='GPU')?.pid);
    assert.ok(gpu,'isolated test GPU process exists');process.kill(gpu);
    await page.waitForTimeout(2000);await waitSettled();
    assert.equal(await page.evaluate(async()=>(await window.dayan.load()).fullscreen),true,'GPU recovery must preserve desktop fullscreen');
    await page.screenshot({path:path.join(output,packaged?'packaged-after-gpu-crash.png':'desktop-after-gpu-crash.png')});
    const log=fs.readFileSync(path.join(data,'diagnostics/render-events.jsonl'),'utf8');
    assert.match(log,/"event":"child-process-gone","type":"GPU"/);
    assert.match(log,/"event":"island-health"/);
    await page.locator('section:not([hidden]) [data-background="pelican-bike"]').evaluate(b=>b.click());
    await poll(page,()=>document.querySelector('.wallpaper-media>iframe')?.src.includes('scene=pelican-bike'));
    await page.locator('section:not([hidden]) [data-background="pelican-island"]').evaluate(b=>b.click());
    await waitSettled();
    const saved=await page.evaluate(async()=>(await window.dayan.load()).widget.privateContent.simpleTimers);
    assert.ok(saved.every(s=>s.background==='pelican-island'));
    checks.push({desktop:packaged?'packaged':'development',profile:data,initial,fullscreenPreserved:true,canSwitchAfterGpuFailure:true});
  }finally{await desktop.close();}
}
(async()=>{
  watchdogTests();
  if(!process.argv.includes('--desktop-only'))await browserTests();
  if(!process.argv.includes('--browser-only'))await desktopTests();
  fs.writeFileSync(path.join(output,process.argv.includes('--packaged')?'packaged-report.json':'recovery-report.json'),JSON.stringify({result:'PASS',checks},null,2));
  console.log(JSON.stringify({result:'PASS',checks,output},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;});
