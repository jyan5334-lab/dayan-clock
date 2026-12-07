(() => {
  const root=document.getElementById('simple-timers');
  const variants=window.dayanStyles.catalog.map(item=>item.id);
  const backgrounds=window.timerBackgrounds;
  let weatherState=null;
  const segmentMap=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const matrixMap=['01110100011001110101110011000101110','00100011000010000100001000010001110','01110100010000100010001000100011111','11110000010000101110000010000111110','00010001100101010010111110001000010','11111100001000011110000010000111110','01110100001000011110100011000101110','11111000010001000100010000100001000','01110100011000101110100011000101110','01110100011000101111000010000101110'];
  function electronicDigits(text,kind){
    const glyphs=Array.from(text).map(char=>{
      if(char===':')return kind==='stage'?'<span class="led-colon"></span>':`<span class="matrix-colon">${Array.from({length:7},(_,j)=>`<i class="pixel ${j===2||j===4?'on':''}"></i>`).join('')}</span>`;
      if(kind==='stage')return `<span class="led-digit">${Array.from('abcdefg').map(segment=>`<i class="seg ${segment} ${segmentMap[Number(char)].includes(segment)?'lit':''}"></i>`).join('')}</span>`;
      return `<span class="matrix-digit">${Array.from(matrixMap[Number(char)]).map(on=>`<i class="pixel ${on==='1'?'on':''}"></i>`).join('')}</span>`;
    }).join('');
    return `<span class="literal">${text}</span><span class="glyphs" aria-hidden="true">${glyphs}</span>`;
  }
  const models=[];let sharedState;
  let wallpaperState={background:null,mediaKey:null};
  const wallpaperLayer=document.createElement('div');
  wallpaperLayer.className='wallpaper-layer';
  wallpaperLayer.innerHTML='<div class="wallpaper-transition" aria-hidden="true"></div><div class="wallpaper-media" aria-hidden="true"></div>';
  root.prepend(wallpaperLayer);
  const sharedMedia=wallpaperLayer.querySelector('.wallpaper-media');
  const sharedTransition=wallpaperLayer.querySelector('.wallpaper-transition');
  window.addEventListener('message',event=>{
    if(event.data?.type!=='dayan:island-health')return;
    const frame=[...sharedMedia.querySelectorAll('iframe')].find(item=>item.contentWindow===event.source&&item.dataset.wallpaperBackground==='pelican-island');
    if(!frame)return;
    window.dayan?.reportWallpaperHealth?.({status:event.data.status,reason:event.data.reason,attempt:event.data.attempt,display:frame.dataset.display||'viewport'});
  });
  let lastSave='';
  let displaySettings=window.dayanDisplaySettings||{showAlmanac:true,showClockDate:true,modes:{clock:false,watch:true,down:true,up:true}};
  const pad=n=>String(n).padStart(2,'0');
  const icon=name=>`<i data-lucide="${name}" aria-hidden="true"></i>`;
  const refresh=()=>{if(globalThis.lucide)globalThis.lucide.createIcons({attrs:{width:16,height:16}});};
  const sentWeather=new WeakMap();
  const sendWeather=(frame,force=false)=>{
    if(!frame?.contentWindow)return;
    const greetings=frame.dataset.greetings==='true',previous=sentWeather.get(frame);
    if(!force&&previous?.weather===weatherState&&previous.greetings===greetings)return;
    frame.contentWindow.postMessage({type:'dayan:wallpaper-context',greetings,weather:weatherState},'*');
    sentWeather.set(frame,{weather:weatherState,greetings});
  };
  const broadcastWeather=()=>sharedMedia.querySelectorAll('iframe').forEach(sendWeather);
  let presentationLayout=window.dayanPresentationLayout;
  let positionFrame;
  const reportClockBounds=()=>{
    if(positionFrame||document.documentElement.dataset.desktopHosted!=='true'||!displaySettings.clockEditActive||!displaySettings.showClockDate)return;
    positionFrame=requestAnimationFrame(()=>{
      positionFrame=null;
      const section=root.querySelector('section:not([hidden])');
      const rects=[...(section?.querySelectorAll('.readout,.date,.artwork,.ring,.almanac')||[])].filter(element=>!element.closest('.designed .readout')).map(element=>element.getBoundingClientRect()).filter(rect=>rect.width>0&&rect.height>0);
      if(!rects.length)return;
      const x=Math.min(...rects.map(rect=>rect.x)),y=Math.min(...rects.map(rect=>rect.y));
      window.dayan?.reportClockDragBounds?.({x,y,width:Math.max(...rects.map(rect=>rect.right))-x,height:Math.max(...rects.map(rect=>rect.bottom))-y});
    });
  };
  addEventListener('resize',reportClockBounds);
  const syncPresentationLayout=layout=>{
    presentationLayout=layout;
    const all=layout?.scope==='all'&&layout.area&&layout.content;
    root.classList.toggle('presentation-all',Boolean(all));
    const contentDisplay=layout?.displays?.find(display=>display.bounds?.x===layout.content?.x&&display.bounds?.y===layout.content?.y);
    root.classList.toggle('weather-primary',!layout?.content||layout.scope==='all'||String(contentDisplay?.id)===String(layout.primaryDisplayId));
    if(!layout?.area||!layout?.content){
      for(const name of ['--dayan-primary-left','--dayan-primary-top','--dayan-primary-width','--dayan-primary-height'])root.style.removeProperty(name);
      models.forEach(model=>applyClockPosition(model));
      return;
    }
    root.style.setProperty('--dayan-primary-left',`${layout.content.x-layout.area.x}px`);
    root.style.setProperty('--dayan-primary-top',`${layout.content.y-layout.area.y}px`);
    root.style.setProperty('--dayan-primary-width',`${layout.content.width}px`);
    root.style.setProperty('--dayan-primary-height',`${layout.content.height}px`);
    models.forEach(model=>applyClockPosition(model));
  };
  const applyClockPosition=model=>{
    const position=displaySettings.clockPosition||{x:0,y:0};
    const content=presentationLayout?.content;
    const displays=presentationLayout?.displays||[];
    const targetDisplay=displays.find(display=>String(display.id)===String(displaySettings.clockDisplayId||presentationLayout?.clockDisplayId));
    const target=targetDisplay?.bounds||presentationLayout?.clockBounds||content;
    const width=target?.width||innerWidth,height=target?.height||innerHeight;
    const active=Boolean(presentationLayout?.content);
    const dx=active&&target&&content?target.x+target.width/2-(content.x+content.width/2)+position.x*width:0;
    const dy=active&&target&&content?target.y+target.height/2-(content.y+content.height/2)+position.y*height:0;
    const elements=[...model.app.querySelectorAll('.readout,.date,.artwork,.ring,.marker,.almanac')].filter(element=>!element.closest('.artwork .readout'));
    elements.forEach(element=>{element.style.translate=`${dx}px ${dy}px`;element.style.scale=String(displaySettings.clockScale||1);});
    reportClockBounds();
  };
  syncPresentationLayout(window.dayanPresentationLayout);
  root.addEventListener('dayan:presentation-layout',event=>syncPresentationLayout(event.detail));
  const current=s=>s.elapsed+(s.running?performance.now()-s.anchor:0);
  function format(ms) {
    const n=Math.max(0,Math.floor(ms/1000));
    return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60);
  }
  function save() {
    const simpleTimers=models.map(({s})=>({mode:s.mode,clock:s.clock,background:s.background,target:s.target,elapsed:Math.min(current(s),s.mode==='down'?s.target:Infinity)}));
    const state={version:2,simpleTimers};lastSave=JSON.stringify(state);
    window.openai?.setWidgetState?.({modelContent:{样式:window.dayanStyles.catalog.map(item=>item.name),功能:'正计时、倒计时、秒表、年月日时钟',背景:backgrounds.map(b=>b.label)},privateContent:state})?.catch(()=>{});
  }
  [...root.querySelectorAll('section[data-variant]')].forEach((section,i)=>{
    const s=sharedState||(sharedState={mode:'up',clock:true,background:backgrounds[1]?.id||'original',target:300000,elapsed:0,running:false,anchor:0});
    const ring=variants[i]==='orbit'?'<svg class="ring" viewBox="0 0 240 240" aria-label="时间进度" role="img"><circle class="ticks" cx="120" cy="120" r="117"/><circle class="track" cx="120" cy="120" r="110"/><circle class="inner-track" cx="120" cy="120" r="98"/><circle class="arc" cx="120" cy="120" r="110"/></svg><span class="marker" aria-hidden="true"></span>':'';
    const backgroundMarkup=backgrounds.map((b,index)=>`${index===0||b.group!==backgrounds[index-1].group?`<div class="background-group-heading">${b.group||'内置背景'}</div>`:''}<button type="button" class="background-choice cursor-interaction" data-background="${b.id}" aria-label="${b.label}" aria-pressed="false"><img src="${b.thumb||b.src}" alt="" loading="lazy"><span>${b.label}</span></button>`).join('');
    section.innerHTML=`<div class="timer ${variants[i]}" aria-label="${section.dataset.variant}"><header><div class="brand">${icon('timer')}<span>计时器</span></div><div class="modes" role="group" aria-label="显示模式"><button class="cursor-interaction" type="button" data-mode="up"><span class="mode-label">正计时</span></button><button class="cursor-interaction" type="button" data-mode="down"><span class="mode-label">倒计时</span></button><button class="cursor-interaction" type="button" data-mode="watch"><span class="mode-label">秒表</span></button><button class="cursor-interaction" type="button" data-mode="clock"><span class="mode-label">时钟</span></button></div></header><div class="display">${ring}<div class="readout" role="timer" aria-label="时间"><span class="digits">00:00</span><span class="fraction" hidden>.00</span></div><time class="date" hidden></time><span class="status" aria-live="polite">准备就绪</span></div><div class="settings"><label hidden><input type="number" class="minutes" min="0" max="5999" step="1" value="5" aria-label="分钟"> 分</label><label hidden><input type="number" class="seconds" min="0" max="59" step="1" value="0" aria-label="秒"> 秒</label></div><div class="actions"><button type="button" class="action primary cursor-interaction" data-action="toggle">${icon('play')}<span>开始</span></button><button type="button" class="action reset cursor-interaction" data-action="reset" aria-label="重置" data-tooltip="重置">${icon('rotate-ccw')}</button></div><div class="error" role="alert"></div><div class="background-tools"><button type="button" class="background-toggle cursor-interaction" data-background-toggle aria-label="选择背景" data-tooltip="选择背景" aria-expanded="false">${icon('image')}</button></div><div class="background-picker" id="background-picker-${i}" role="dialog" aria-label="背景选择" hidden><div class="picker-heading"><span>背景</span><button type="button" class="picker-close cursor-interaction" data-background-close aria-label="关闭背景选择">${icon('x')}</button></div><div class="background-grid">${backgroundMarkup}</div><button type="button" class="original-background cursor-interaction" data-background="original" aria-pressed="false">${icon('rotate-ccw')}<span>原始背景</span></button></div></div>`;
    const app=section.querySelector('.timer'),q=sel=>app.querySelector(sel);
    q('.background-picker').insertAdjacentHTML('afterend','<aside class="weather-module" aria-label="当前位置天气" hidden><div class="weather-heading"><span class="weather-city"></span><span class="weather-condition"></span></div><div class="weather-temperature"></div><div class="weather-details"><div><span>湿度</span><strong data-weather="humidity"></strong></div><div><span>日出</span><strong data-weather="sunrise"></strong></div><div><span>日落</span><strong data-weather="sunset"></strong></div><div><span>月出</span><strong data-weather="moonrise"></strong></div><div><span>月落</span><strong data-weather="moonset"></strong></div></div></aside>');
    const renderWeather=()=>{
      const panel=q('.weather-module'),state=weatherState,loc=state?.location;
      panel.hidden=displaySettings.showWeather===false;
      q('.weather-city').textContent=loc?.city||loc?.country||'当前位置';
      q('.weather-condition').textContent=({clear:'晴', 'partly-cloudy':'少云',cloudy:'阴',fog:'雾',rain:'小雨','heavy-rain':'暴雨',storm:'雷暴',snow:'雪'})[state?.condition]||'天气加载中';
      q('.weather-temperature').textContent=Number.isFinite(state?.temperatureC)?`${Math.round(state.temperatureC)}°C`:'--°C';
      const time=value=>{
        if(!value)return '—';
        const date=new Date(value);if(!Number.isFinite(date.getTime()))return '—';
        try{return new Intl.DateTimeFormat('zh-CN',{timeZone:state?.timezone||'UTC',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(date);}
        catch{return '—';}
      };
      q('[data-weather="humidity"]').textContent=Number.isFinite(state?.humidity)?`${Math.round(state.humidity)}%`:'—';
      for(const key of ['sunrise','sunset','moonrise','moonset'])q(`[data-weather="${key}"]`).textContent=time(state?.[key]);
    };
    renderWeather();
    q('.date').insertAdjacentHTML('afterend','<div class="almanac" hidden aria-label="今日黄历"><div class="almanac-main"><span class="almanac-lunar"></span><span class="almanac-day"></span></div><div class="almanac-note"></div><div class="almanac-row"><span class="almanac-label good">宜</span><span data-almanac-yi></span></div><div class="almanac-row"><span class="almanac-label avoid">忌</span><span data-almanac-ji></span></div></div>');
    q('.brand span').textContent='DAYAN桌面';
    q('.almanac').insertAdjacentHTML('afterend',`<button type="button" class="unlock-launch" aria-label="点击解锁">${icon('lock-keyhole')}<span>点击解锁</span></button>`);
    q('.unlock-launch').addEventListener('click',()=>root.dispatchEvent(new Event('dayan:show-unlock')));
    ['clock','watch','down','up'].forEach(mode=>q('.modes').append(q(`[data-mode="${mode}"]`)));
    const artwork=window.dayanStyles.attach(app,variants[i]);
    let lastDisplay='',lastAction='',lastStatus='';
    function closeBackgrounds(){q('.background-picker').hidden=true;q('.background-toggle').setAttribute('aria-expanded','false');}
    function releaseMediaNode(node){
      if(node instanceof HTMLVideoElement){node.pause();node.removeAttribute('src');node.load();}
      else if(node instanceof HTMLIFrameElement)node.src='about:blank';
      node.remove();
    }
    function clearMedia(container){[...container.children].forEach(releaseMediaNode);}
    function render() {
      const now=new Date();if(!s.running&&document.activeElement!==q('.minutes')&&document.activeElement!==q('.seconds')){q('.minutes').value=Math.floor(s.target/60000);q('.seconds').value=Math.floor(s.target/1000)%60;}
      const background=backgrounds.find(b=>b.id===s.background);
      document.documentElement.dataset.clockDrag=String(displaySettings.clockEditActive===true);
      const displayTiles=background&&presentationLayout?.scope==='all'&&presentationLayout.displays?.length?presentationLayout.displays:null;
      const mediaLayout=displayTiles?JSON.stringify({area:presentationLayout.area,displays:[...displayTiles].sort((a,b)=>String(a.id).localeCompare(String(b.id)))}):'';
      const mediaKey=JSON.stringify({layout:mediaLayout,primary:background?.companion?presentationLayout?.primaryDisplayId??presentationLayout?.content:null});
      const owner=section===root.querySelector('section:not([hidden])');
      if(owner){
        root.classList.toggle('has-background',Boolean(background));
        root.classList.toggle('has-original-motion-background',Boolean(background?.originalColors));
        root.classList.toggle('has-wallpaper-media',Boolean(background));
        root.classList.toggle('has-motion-background',background?.kind==='video'||background?.kind==='html');
        // Apply the same state to the active style on every render. Style
        // changes keep the shared media alive, so they must also keep the
        // active panel's contrast and transparent surface rules in sync.
        app.classList.toggle('has-background',Boolean(background));
        app.classList.toggle('has-original-motion-background',Boolean(background?.originalColors));
        app.classList.toggle('has-wallpaper-media',Boolean(background));
        app.classList.toggle('has-motion-background',background?.kind==='video'||background?.kind==='html');
      }
      if(owner&&(wallpaperState.background!==s.background||wallpaperState.mediaKey!==mediaKey)){
        const backgroundChanged=wallpaperState.background!==s.background;
        app.style.setProperty('--wallpaper','none');
        const media=sharedMedia;
        const transition=sharedTransition;
        const preserveTransition=background?.kind==='html';
        if(backgroundChanged&&(!background||!preserveTransition)){clearMedia(media);clearMedia(transition);}
        else if(backgroundChanged){
          clearMedia(transition);
          [...media.children].forEach(frame=>transition.append(frame));
        }
        // Only the visible style owns a live media element. Hidden styles are
        // still real DOM sections, but their animation frames must stay stopped.
        if(background&&!section.hidden){
          const existing=new Map([...media.children]
            .filter(frame=>frame.dataset.wallpaperBackground===background.id)
            .map(frame=>[frame.dataset.display||'viewport',frame]));
          const wanted=new Set((displayTiles||[null]).map(display=>String(display?.id??'viewport')));
          for(const frame of [...media.children]){
            const id=frame.dataset.display||'viewport';
            if(frame.dataset.wallpaperBackground===background.id&&!wanted.has(id))releaseMediaNode(frame);
          }
          for(const display of displayTiles||[null]){
            const id=String(display?.id??'viewport');
            let frame=existing.get(id);
            if(!frame){
              frame=document.createElement(background.kind==='html'?'iframe':background.kind==='video'?'video':'img');
              frame.dataset.wallpaperBackground=background.id;
              frame.style.opacity=preserveTransition?'0':'1';
              if(preserveTransition){
                [...media.children].forEach(stale=>{stale.style.zIndex='1';});
                frame.style.zIndex='2';
              }
              if(background.kind==='html'){
                if(background.id==='pelican-island')frame.dataset.startDelay=String(existing.size*1800);
                frame.title=background.label;frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');frame.setAttribute('loading','eager');
                frame.addEventListener('load',()=>{
                  let checks=0;
                  const reveal=()=>{
                    if(frame.dataset.wallpaperBackground!==s.background)return;
                    const ready=frame.contentDocument?.documentElement?.dataset.ready==='true'||frame.contentDocument?.documentElement?.dataset.fallback==='true';
                    if(ready||checks++>40){
                      frame.style.opacity='1';
                      if(frame.dataset.wallpaperBackground!==s.background)return;
                      clearMedia(transition);
                      return;
                    }
                    window.setTimeout(reveal,50);
                  };
                  reveal();
                });
              }else if(background.kind==='video'){
                frame.autoplay=true;frame.loop=true;frame.muted=true;frame.playsInline=true;
                frame.addEventListener('loadeddata',()=>{frame.style.opacity='1';},{once:true});
              }else{frame.alt='';frame.draggable=false;frame.addEventListener('load',()=>{frame.style.opacity='1';},{once:true});}
              if(background.companion){
                frame.addEventListener('load',()=>sendWeather(frame,true));
              }
              frame.src=background.src;
              existing.set(id,frame);
            }
            if(display){
              const bounds=display.bounds,area=presentationLayout.area;
              Object.assign(frame.style,{position:'absolute',left:`${bounds.x-area.x}px`,top:`${bounds.y-area.y}px`,width:`${bounds.width}px`,height:`${bounds.height}px`});
              frame.dataset.display=display.id;
            }
            if(background.companion){
              const primary=display?String(display.id)===String(presentationLayout.primaryDisplayId)||(!presentationLayout.primaryDisplayId&&display.bounds.x===presentationLayout.content?.x&&display.bounds.y===presentationLayout.content?.y):true;
              const greetings=primary&&!document.documentElement.classList.contains('presentation-editor');
              frame.dataset.greetings=String(greetings);
              sendWeather(frame);
            }
            // Moving even a connected iframe can reload its document. Keep
            // live media in place when only monitor geometry/order changes.
            if(!frame.isConnected){
              const stale=[...media.children].find(item=>item.dataset.wallpaperBackground!==background.id);
              if(stale)media.insertBefore(frame,stale);else media.append(frame);
            }
          }
        }
        app.querySelectorAll('[data-background]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.background===s.background)));
        wallpaperState={background:s.background,mediaKey};
      }
      let total=current(s);
      if(s.running&&s.mode==='down'&&total>=s.target) {s.elapsed=s.target;s.running=false;total=s.target;save();}
      const value=s.mode==='down'?Math.max(0,s.target-total):total;
      const text=s.clock?`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`:format(value);
      artwork?.update({clock:s.clock,mode:s.mode,value,now});
      q('.readout').classList.toggle('hours',text.length>5);
      q('.readout').setAttribute('aria-label',s.clock?'电脑本地时间':'时间');
      if(lastDisplay!==text) {
        if(variants[i]==='stage'||variants[i]==='terminal') q('.digits').innerHTML=electronicDigits(text,variants[i]);
        else if(variants[i]==='flip') {
          let position=0;
          q('.digits').innerHTML=text.split(':').map(part=>{
            const unit=part.split('').map(n=>{const changed=lastDisplay!==''&&lastDisplay[position]!==n;position++;return `<span class="digit ${changed?'changed':''}"><span class="face">${n}</span></span>`;}).join('');position++;return `<span class="unit">${unit}</span>`;
          }).join('<span class="colon">:</span>');
        } else q('.digits').textContent=text;
        lastDisplay=text;
      }
      q('.fraction').hidden=s.clock||s.mode!=='watch';q('.fraction').textContent='.'+pad(Math.floor(value/10)%100);
      const ended=s.mode==='down'&&total>=s.target;
      app.classList.toggle('ended',ended&&!s.clock);
      app.classList.toggle('clock-content-hidden',s.clock&&displaySettings.showClockDate===false);
      q('.date').hidden=!s.clock||displaySettings.showClockDate===false;
      if(s.clock){
        const year=now.getFullYear(),month=pad(now.getMonth()+1),day=pad(now.getDate());
        const weekdays=['日','一','二','三','四','五','六'];
        q('.date').textContent=`${year}年 ${month}月 ${day}日 · 星期${weekdays[now.getDay()]}`;
        q('.date').setAttribute('datetime',`${year}-${month}-${day}`);
        const almanac=window.dayanAlmanac?.(now);
        q('.almanac').hidden=!almanac||displaySettings.showAlmanac===false;
        if(almanac){
          q('.almanac-lunar').textContent=almanac.lunar;
          q('.almanac-day').textContent=almanac.day;
          q('.almanac-note').textContent=almanac.festival;
          q('[data-almanac-yi]').textContent=almanac.yi.join(' · ');
          q('[data-almanac-ji]').textContent=almanac.ji.join(' · ');
        }
      }
      q('.almanac').hidden=!s.clock||displaySettings.showAlmanac===false;
      const status=s.clock?'':ended?'时间到':s.running?'计时中':total>0?'已暂停':'准备就绪';
      q('.status').hidden=s.clock;
      if(lastStatus!==status){q('.status').textContent=status;lastStatus=status;}
      const actionKey=`${s.running}:${total>0}`;
      if(lastAction!==actionKey){q('[data-action="toggle"]').innerHTML=icon(s.running?'pause':'play')+`<span>${s.running?'暂停':total>0?'继续':'开始'}</span>`;lastAction=actionKey;refresh();}
      q('[data-action="toggle"]').disabled=ended;
      app.classList.toggle('running',s.running&&!s.clock);
      app.querySelectorAll('[data-mode]').forEach(button=>{const visible=displaySettings.modes[button.dataset.mode]!==false;button.hidden=!visible;button.disabled=!visible;button.classList.toggle('mode-label-hidden',!visible);button.setAttribute('aria-label',visible?button.textContent.trim():`${button.textContent.trim()}（文字已隐藏）`);button.setAttribute('aria-pressed',String(button.dataset.mode===(s.clock?'clock':s.mode)));});
      app.querySelectorAll('.settings label').forEach(label=>label.hidden=s.clock||s.mode!=='down');
      app.querySelectorAll('[data-action]').forEach(button=>button.hidden=s.clock);
      app.querySelectorAll('input').forEach(input=>input.disabled=s.running);
      if(q('.arc')){
        const progress=s.clock?(now.getSeconds()+now.getMilliseconds()/1000)/60:s.mode==='down'?Math.max(0,1-total/s.target):(total%60000)/60000;
        q('.arc').style.strokeDashoffset=String(691.15*(1-progress));
        q('.marker').style.setProperty('--angle',`${progress*360}deg`);
      }
    }
    function restore(item){
      if(!item||!['up','down','watch'].includes(item.mode)||!Number.isFinite(item.elapsed)||item.elapsed<0||!Number.isFinite(item.target)||item.target<1000||item.target>359999000)return;
      Object.assign(s,item,{clock:item.clock===true,background:backgrounds.some(b=>b.id===item.background)||item.background==='original'?item.background:s.background,running:false,anchor:0});q('.minutes').value=Math.floor(s.target/60000);q('.seconds').value=Math.floor(s.target/1000)%60;render();
    }
    function reset(){s.elapsed=0;s.running=false;s.anchor=0;q('.error').textContent='';}
    app.addEventListener('click',event=>{
      const b=event.target.closest('button');if(!b||b.disabled)return;
      if(b.hasAttribute('data-background-toggle')){
        const picker=q('.background-picker'),opening=picker.hidden;
        picker.hidden=!opening;q('.background-toggle').setAttribute('aria-expanded',String(opening));
        if(opening)q('[data-background]')?.focus();return;
      }
      if(b.hasAttribute('data-background-close')){closeBackgrounds();q('.background-toggle').focus();return;}
      if(b.dataset.background){s.background=b.dataset.background;if(!document.documentElement.classList.contains('presentation-editor'))closeBackgrounds();render();save();return;}
      if(b.dataset.mode==='clock'){s.clock=true;q('.error').textContent='';}
      else if(b.dataset.mode){if(b.dataset.mode!==s.mode){reset();s.mode=b.dataset.mode;}s.clock=false;}
      if(b.dataset.action==='reset')reset();
      if(b.dataset.action==='toggle'){
        if(s.running){s.elapsed=current(s);s.running=false;}
        else{s.anchor=performance.now();s.running=true;}
      }
      render();save();
    });
    app.addEventListener('dblclick',event=>{
      if(!displaySettings.dragClock||document.documentElement.classList.contains('locked'))return;
      if(event.target.closest('.readout,.date,.artwork,.ring,.marker,.almanac')) window.dayan?.startClockEdit?.();
    });
    app.addEventListener('keydown',event=>{if(event.key==='Escape'&&!q('.background-picker').hidden){closeBackgrounds();q('.background-toggle').focus();}});
    app.addEventListener('click',event=>{if(!event.target.closest('.background-picker,.background-tools'))closeBackgrounds();});
    app.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{
      const minutes=Number(q('.minutes').value),seconds=Number(q('.seconds').value);
      if(!Number.isInteger(minutes)||!Number.isInteger(seconds)||minutes<0||minutes>5999||seconds<0||seconds>59||(minutes===0&&seconds===0)){
        q('.minutes').value=Math.floor(s.target/60000);q('.seconds').value=Math.floor(s.target/1000)%60;q('.error').textContent='请输入大于 0 的时间';return;
      }
      s.target=(minutes*60+seconds)*1000;reset();render();save();
    }));
    models.push({s,render,restore,section,app,renderWeather});
    applyClockPosition(models.at(-1));
    const state=window.openai?.widgetState?.privateContent;
    if(state?.version===2)restore(state.simpleTimers?.[0]);
    s.clock=true;render();
    if(globalThis.Tweak){
      const appearance={accent:['#75fff0','#e53546','#efd29b','#79f1e4','#c3ff85'][i]};
      new globalThis.Tweak({container:app,onChange:()=>app.style.setProperty('--accent',appearance.accent)}).addColorPicker(appearance,'accent',{label:'强调色',reference:'--accent'});
    }
  });
  root.addEventListener('dayan:refresh',()=>{models.forEach(model=>model.render());reportClockBounds();});
  root.addEventListener('dayan:display-settings',event=>{displaySettings=event.detail||displaySettings;models.forEach(model=>{model.renderWeather();model.render();applyClockPosition(model);});});
  root.addEventListener('dayan:checkpoint',save);
  refresh();
  window.dayan?.onWeather?.(value=>{weatherState=value||null;broadcastWeather();models.forEach(model=>{model.renderWeather();model.render();});});
  window.dayan?.weatherState?.().then(value=>{if(value){weatherState=value;broadcastWeather();models.forEach(model=>{model.renderWeather();model.render();});}}).catch(()=>{});
  let ticker;
  const tick=()=>{
    if(!root.isConnected)return;
    if(sharedState.running||sharedState.clock)models.filter(m=>!m.section.hidden).forEach(m=>m.render());
    reportClockBounds();
    // The HTML wallpaper owns its own requestAnimationFrame loop. Keep the
    // clock renderer responsive without repainting every style at 25 Hz.
    ticker=setTimeout(tick,sharedState.running&&!sharedState.clock?40:250);
  };
  tick();
  window.addEventListener('openai:set_globals',event=>{
    const state=event.detail?.globals?.widgetState?.privateContent;
    if(state?.version!==2||JSON.stringify(state)===lastSave)return;
    // Compare against the latest applied state, including changes from another
    // window, so returning to an earlier local selection is not discarded.
    lastSave=JSON.stringify(state);
    models.forEach((m,i)=>m.restore(state.simpleTimers?.[i]));
  });
})();
