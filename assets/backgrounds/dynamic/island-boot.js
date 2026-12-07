/* The watchdog lives outside the scene bundle so initialization failures are recoverable. */
(() => {
  const root=document.documentElement,loader=document.getElementById('loader');
  const url=new URL(location.href);
  const attempt=Math.min(2,Math.max(0,Number(url.searchParams.get('recovery'))||0));
  let phase='starting',lastFrame=performance.now(),retryAt=0,stopped=false;
  const report=(status,reason='')=>{
    root.dataset.renderState=status;
    window.parent.postMessage({type:'dayan:island-health',status,reason:String(reason).slice(0,240),attempt},'*');
  };
  const fail=(reason,detail='')=>{
    if(stopped||phase==='fallback')return;
    phase='fallback';
    delete root.dataset.ready;
    root.dataset.fallback='true';
    loader.hidden=false;
    loader.textContent=attempt<2?'正在恢复海岛动画，暂时显示静态海岛':'3D 渲染暂不可用，已保留静态海岛；可切换其他背景';
    document.getElementById('greeting').hidden=true;
    report('fallback',reason+(detail?': '+detail:''));
    window.dispatchEvent(new Event('dayan:island-pause'));
    retryAt=attempt<2?performance.now()+(attempt?12000:4000):0;
  };
  window.__dayanIslandLifecycle={
    attempt,fail,
    frame(){
      if(stopped||phase==='fallback')return;
      lastFrame=performance.now();
      if(phase==='running')return;
      phase='running';retryAt=0;
      delete root.dataset.fallback;
      root.dataset.ready='true';loader.hidden=true;
      report('running');
    }
  };
  document.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    if(stopped||phase==='fallback')return;
    phase='lost';lastFrame=performance.now();
    delete root.dataset.ready;
    report('context-lost');
  },true);
  document.addEventListener('webglcontextrestored',()=>{
    if(stopped||phase==='fallback')return;
    phase='starting';lastFrame=performance.now();report('restoring');
  },true);
  window.addEventListener('error',event=>fail('initialization',event.message||'script-load'),true);
  window.addEventListener('unhandledrejection',event=>fail('initialization',event.reason?.message||String(event.reason)));
  document.addEventListener('visibilitychange',()=>{lastFrame=performance.now();});
  const watchdog=setInterval(()=>{
    if(stopped||document.hidden)return;
    const now=performance.now();
    if(retryAt&&now>=retryAt){
      retryAt=0;stopped=true;clearInterval(watchdog);
      url.searchParams.set('recovery',String(attempt+1));
      location.replace(url.href);
      return;
    }
    if(phase==='fallback')return;
    const timeout=phase==='lost'?10000:phase==='starting'?45000:25000;
    if(now-lastFrame>timeout)fail(phase==='lost'?'context-timeout':phase==='starting'?'first-frame-timeout':'frame-stalled');
  },1000);
  let delay=0;
  try{delay=Math.min(8000,Math.max(0,Number(window.frameElement?.dataset.startDelay)||0));}catch{}
  const startTimer=setTimeout(()=>{
    if(stopped)return;
    const script=document.createElement('script');
    script.src='derived/island.bundle.js';
    script.onerror=()=>fail('bundle-load');
    document.body.append(script);
  },delay);
  window.addEventListener('pagehide',()=>{stopped=true;clearInterval(watchdog);clearTimeout(startTimer);},{once:true});
  report('starting');
})();
