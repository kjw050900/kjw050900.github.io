/* Portfolio 3.1 — project browsing */
(() => {
  'use strict';
  const body = document.body, root = document.documentElement;
  const q = (s, parent=document) => parent.querySelector(s);
  const all = (s, parent=document) => Array.from(parent.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const quiet = () => reduce.matches || root.classList.contains('mx-paused');
  const here = body.dataset.page;
  const cards = all('a[data-work]');
  const cardByKey = key => cards.find(a=>a.dataset.work===key);
  const restoreType = () => performance.getEntriesByType?.('navigation')?.[0]?.type==='back_forward';
  function afterReturn(){
    if(!location.hash.startsWith('#work-'))return;
    const a=cardByKey(location.hash.slice(6));
    if(a && !a.hidden)a.focus({preventScroll:true});
  }
  function remember(lastCard,href=location.href){
    try{history.replaceState({...history.state,lastCard},'',href)}catch{}
  }
  const main=q('#main');
  if(here==='index' && main){
    // The logo is a home action. Do not animate through every section on the way back.
    for(const link of all('.brand[href="#main"],footer a[href="#main"]')){
      link.addEventListener('click',e=>{
        if(e.defaultPrevented||e.button||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey)return;
        e.preventDefault();
        remember(null,'#main');
        main.focus({preventScroll:true});
        window.scrollTo({left:0,top:0,behavior:'instant'});
      });
    }
    const workspace=q('#jk-workspace');
    workspace?.addEventListener('click',e=>{
      const a=e.target.closest('a[href]');
      if(!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !a.getAttribute('href').startsWith('projects/'))return;
      remember(null);
      if(workspace.open)workspace.close();
    });
  }
  addEventListener('hashchange',afterReturn);
  addEventListener('pageshow',event=>{
    if(event.persisted || restoreType()){
      const a=cardByKey(history.state?.lastCard);
      if(a && !a.hidden){
        const rect=a.getBoundingClientRect();
        if(rect.bottom<94 || rect.top>innerHeight-12)a.scrollIntoView({block:'center',behavior:'instant'});
        a.focus({preventScroll:true});
      }
    }else if(here==='index' && location.hash==='#main'){
      window.scrollTo({left:0,top:0,behavior:'instant'});
    }else afterReturn();
    root.classList.add('jw-ready');
  });
  for(const a of cards){
    a.addEventListener('click',e=>{
      if(!e.defaultPrevented&&!e.button&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!e.metaKey)remember(a.dataset.work);
    });
  }
  // Never stretch an offscreen thumbnail across a heading or a home anchor.
  addEventListener('pageswap',e=>{
    if(!e.viewTransition)return;
    const url=e.activation?.entry?.url;
    if(quiet() || e.activation?.navigationType==='traverse' || (url&&new URL(url,location.href).hash))e.viewTransition.skipTransition();
  });
  addEventListener('pagereveal',e=>{
    if(!e.viewTransition)return;
    if(quiet() || location.hash || here==='index' || window.navigation?.activation?.navigationType==='traverse')e.viewTransition.skipTransition();
  });

  // Keep the original readers' touch and arrow controls; a mouse uses the same commands.
  function drag(area, paper, change, canDrag=()=>true) {
    if(!area || !paper) return;
    area.classList.add('drag-area');
    let start=null, moved=false, frame=0, distance=0, blockUntil=0;
    function finish(e,cancel=false){
      if (!start || start.id!==e.pointerId) return;
      const dx=e.clientX-start.x, dy=e.clientY-start.y, min=start.min;
      start=null;
      cancelAnimationFrame(frame); frame=0;
      paper.style.removeProperty('translate');
      area.classList.remove('dragging');
      if(area.hasPointerCapture?.(e.pointerId))area.releasePointerCapture(e.pointerId);
      if(!moved)return;
      blockUntil=performance.now()+340;
      if(!cancel && canDrag() && Math.abs(dx)>min && Math.abs(dx)>Math.abs(dy)*1.25)change(dx<0?1:-1);
    }
    area.addEventListener('dragstart',e=>e.preventDefault());
    area.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'||!e.isPrimary||e.button!==0||!canDrag())return;
      moved=false; blockUntil=0;
      start={x:e.clientX,y:e.clientY,id:e.pointerId,min:Math.max(30,Math.min(68,area.clientWidth*.092))};
    });
    area.addEventListener('pointermove',e=>{
      if(!start||start.id!==e.pointerId)return;
      if(!(e.buttons&1)){finish(e,true);return;}
      const dx=e.clientX-start.x;
      if(!moved){
        if(Math.abs(dx)<7 || Math.abs(dx)<Math.abs(e.clientY-start.y))return;
        moved=true;
        area.setPointerCapture(e.pointerId);area.classList.add('dragging');
      }
      distance=Math.max(-90,Math.min(90,dx*.56));
      if(!frame && !quiet())frame=requestAnimationFrame(()=>{
        frame=0;paper.style.translate=distance+'px 0';
      });
    });
    area.addEventListener('pointerup',e=>finish(e));
    for(const type of ['pointercancel','lostpointercapture'])area.addEventListener(type,e=>finish(e,true));
    area.addEventListener('click',e=>{
      if(e.detail && performance.now()<blockUntil){
        e.preventDefault();e.stopImmediatePropagation();blockUntil=0;
      }
    },true);
  }
  function progress(parent,count,select,label) {
    const bar=document.createElement('div');
    bar.className='slide-dots';bar.setAttribute('role','group');bar.setAttribute('aria-label',label);
    const dots=Array.from({length:count},(_,i)=>{
      const b=document.createElement('button');b.type='button';
      b.setAttribute('aria-label',(i+1)+'장 보기');
      b.addEventListener('click',()=>select(i));bar.append(b);return b;
    });
    parent.append(bar);
    return i=>dots.forEach((b,j)=>b.setAttribute('aria-current',String(i===j)));
  }
  function fullscreen(dialog, toolbar) {
    if(!document.fullscreenEnabled || !document.documentElement.requestFullscreen)return;
    const btn=document.createElement('button');
    btn.type='button';btn.className='read-full';
    const sync=()=>{
      const active=!!document.fullscreenElement;
      btn.setAttribute('aria-label',active?'전체화면 종료':'전체화면');
      btn.title=btn.getAttribute('aria-label');
      btn.setAttribute('aria-pressed',String(active));
      btn.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(active?'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6')+'"/></svg>';
    };
    let owner=false;
    document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)owner=false;sync()});
    btn.addEventListener('click',async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else {await root.requestFullscreen();owner=true;}
      } catch {btn.hidden=true;}
    });
    dialog.addEventListener('close',()=>{
      if(owner && document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
      owner=false;
    });
    sync();
    toolbar.insertBefore(btn,toolbar.lastElementChild);
  }
  if(q('.press-reader')) {
    const dialog=q('.press-light'),stage=q('.press-stage'),area=q('.press-zoomarea');
    const steps=all('.press-steps button');
    const turn=dir=>q('[data-go="'+dir+'"]',dialog.open?dialog:q('.press-controls')).click();
    const dot=progress(dialog,steps.length,i=>steps[i].click(),'확대 화면에서 장 선택');
    const sync=()=>{
      const current=steps.findIndex(b=>b.getAttribute('aria-current')==='true');
      dot(Math.max(current,0));
      steps.forEach((b,i)=>b.classList.toggle('visited',i<current));
    };
    new MutationObserver(sync).observe(q('.press-steps'),{subtree:true,attributes:true,attributeFilter:['aria-current']});
    sync();
    drag(stage,q('.press-print',stage),turn);
    drag(area,q('.press-print',area),turn,()=>!dialog.classList.contains('large'));
    fullscreen(dialog,q('.press-bar'));
  }
  if(here==='economy'){
    const dlg=q('dialog'), large=q('#large'), photos=all('.pic');
    drag(large,large,d=>q(d>0?'#forward':'#back').click());
    drag(q('.fan'),q('.fan'),d=>q(d>0?'#next':'#prev').click());
    const dot=progress(dlg,photos.length,i=>photos[i].click(),'생활경제 장 선택');
    const sync=()=>dot(parseInt(q('#readout').textContent,10)-1);
    new MutationObserver(sync).observe(q('#readout'),{childList:true});
    fullscreen(dlg,q('.toolbar',dlg));
  }
  if(here==='newsletters'){
    const dialog=q('#reader'),area=q('.ed-pages'),status=q('.letter-progress i');
    const links=all('[data-view]');
    const key='jw.news.opened.';
    const seen=link=>{
      const item=link.closest('.ed-item');
      item.classList.add('seen');
      q('.inbox-row span',item).textContent='경제 브리핑 · 읽음';
    };
    let frame=0;
    const scroll=()=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        if(!dialog.open)return;
        const max=area.scrollHeight-area.clientHeight;
        const value=max>0?Math.max(0,Math.min(1,area.scrollTop/max)):1;
        status.style.transform='scaleX('+value+')';
      });
    };
    links.forEach(link=>{
      try{if(sessionStorage.getItem(key+link.dataset.view))seen(link)}catch{}
      link.addEventListener('click',e=>{
        if(!dialog.open || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)return;
        q('#issue-topic').textContent=link.dataset.topic;
        q('#issue-date').textContent=link.dataset.issued+'  ·  받는 사람  나';
        q('#issue-pdf').href=link.href;
        seen(link);
        try{sessionStorage.setItem(key+link.dataset.view,'1')}catch{}
        scroll();
      });
    });
    q('.mail-return').addEventListener('click',()=>dialog.close());
    area.addEventListener('scroll',scroll,{passive:true});
    area.addEventListener('load',scroll,true);
    q('#size').addEventListener('click',scroll);
    addEventListener('resize',scroll);
  }
})();
