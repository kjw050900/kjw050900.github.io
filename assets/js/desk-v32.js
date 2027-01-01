(() => {
  'use strict';
  const q=(s,el=document)=>el.querySelector(s);
  const all=(s,el=document)=>Array.from(el.querySelectorAll(s));
  const scene=q('.desk-scene'), room=q('.room',scene), shell=q('#jk-workspace');
  const sign=q('.jk-sign');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const quiet=()=>reduce.matches||scene.classList.contains('paused')||document.documentElement.classList.contains('mx-paused');
  const clock=q('.jk-time'), clockSource=q('#v-kst');
  const announce=q('.desk-a11y',scene),tip=q('.desk-tip',scene);
  const sessions={
    read(k){try{return sessionStorage.getItem('jk32.'+k)}catch{return null}},
    write(k,v){try{sessionStorage.setItem('jk32.'+k,v)}catch{}}
  };
  if(sign && 'IntersectionObserver' in window && !quiet()){
    const observer=new IntersectionObserver(rows=>{
      if(!rows.some(r=>r.isIntersecting))return;
      observer.disconnect();
      if(!quiet())sign.classList.add('jk-ink');
    },{threshold:.24});
    observer.observe(sign);
  }
  // Leaves pivot about the rim. The pot, table, and original scene remain fixed.
  function prepareLeaves(){
    if(q('.jk-sprig',room))return;
    const sprig=document.createElement('div');
    sprig.className='jk-sprig';
    for(const picture of all('img.plate',room)){
      const clone=picture.cloneNode(false);
      clone.removeAttribute('fetchpriority');
      clone.classList.remove('plate');
      sprig.append(clone);
    }
    room.append(sprig);
  }
  const pot=q('.jk-plant'),cup=q('[data-prop=mug]',scene);
  let settle=0, coffee=0,leafFrame=0,coffeeFrame=0;
  function leaves(){
    clearTimeout(settle);scene.classList.remove('jk-sway');
    if(quiet()){announce.textContent='화분을 살짝 건드렸습니다.';return;}
    prepareLeaves();cancelAnimationFrame(leafFrame);
    leafFrame=requestAnimationFrame(()=>{
      if(document.hidden||quiet())return;
      scene.classList.add('jk-sway');
      settle=setTimeout(()=>scene.classList.remove('jk-sway'),1360);
    });
  }
  function hint(b,label,x,y){
    const show=()=>{
      if(!q('#desk-pop').hidden)return;
      tip.textContent=label;tip.style.left=x+'%';tip.style.top=y+'%';tip.classList.add('show');
    };
    b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show()});
    b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))show()});
    for(const t of ['pointerleave','blur'])b.addEventListener(t,()=>tip.classList.remove('show'));
  }
  function clearPop(){
    if(!q('#desk-pop').hidden)q('#desk-pop .dismiss').click();
    tip.classList.remove('show');
  }
  hint(pot,'잎사귀 흔들기',79,26);
  pot.addEventListener('click',()=>{clearPop();leaves()});
  cup.addEventListener('click',()=>{
    if(quiet())return;
    clearTimeout(coffee);scene.classList.remove('jk-brew');
    cancelAnimationFrame(coffeeFrame);
    coffeeFrame=requestAnimationFrame(()=>{
      if(document.hidden||quiet())return;
      scene.classList.add('jk-brew');
      coffee=setTimeout(()=>scene.classList.remove('jk-brew'),1800);
    });
  });
  function reset(){
    scene.classList.remove('jk-sway','jk-brew');
    clearTimeout(settle);clearTimeout(coffee);
    cancelAnimationFrame(leafFrame);cancelAnimationFrame(coffeeFrame);
  }
  q('.pause')?.addEventListener('click',reset);
  reduce.addEventListener?.('change',reset);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
  if(!shell?.showModal)return;
  const tabs=all('[data-app]',shell),panels=all('[data-panel]',shell),leavesList=all('.jk-leaf',shell);
  const laptop=q('[data-prop=laptop]',scene),memo=q('[data-prop=notes]',scene);
  const close=q('.jk-close',shell);
  const buttons=all('[data-flip]',shell);
  let page=0,origin=null;
  function note(n){
    page=(n+leavesList.length)%leavesList.length;
    leavesList.forEach((node,i)=>{node.hidden=i!==page});
    q('.jk-pager span',shell).textContent=String(page+1).padStart(2,'0')+' / '+String(leavesList.length).padStart(2,'0');
  }
  function setPanel(key){
    panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==key});
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.app===key)));
    shell.dataset.active=key;
    q('.jk-desk-body',shell).scrollTop=0;
    if(key==='notes')note(page);
    if(key==='mail'){
      scene.classList.add('jk-read');shell.classList.add('mail-seen');sessions.write('mail','1');
    }
  }
  function updateTime(){clock.textContent=clockSource?.textContent||''}
  const clockObserver=clockSource?new MutationObserver(updateTime):null;
  if(sessions.read('mail')){scene.classList.add('jk-read');shell.classList.add('mail-seen');}
  for(const [el,key,label] of [[laptop,'files','노트북에서 프로젝트 폴더 열기'],[memo,'notes','아이디어 노트 펼치기']]){
    el.setAttribute('aria-controls',shell.id);
    el.setAttribute('aria-label',label);
    el.setAttribute('aria-haspopup','dialog');
    el.addEventListener('click',e=>{
      e.stopImmediatePropagation();
      if(shell.open)return;
      clearPop();
      origin=el;el.focus({preventScroll:true});
      if(key==='notes')note(0);
      setPanel(key);
      updateTime();clockObserver?.observe(clockSource,{childList:true});
      shell.showModal();el.setAttribute('aria-expanded','true');
      close.focus({preventScroll:true});
    },true);
  }
  hint(laptop,'프로젝트 폴더 열기',54,19);
  tabs.forEach(tab=>tab.addEventListener('click',()=>setPanel(tab.dataset.app)));
  buttons.forEach(btn=>btn.addEventListener('click',()=>note(page+Number(btn.dataset.flip))));
  shell.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
    const dir=e.key==='ArrowLeft'?-1:1;
    const tab=e.target.closest('[data-app]');
    if(tab){
      e.preventDefault();const pick=tabs[(tabs.indexOf(tab)+dir+tabs.length)%tabs.length];
      pick.focus();pick.click();
    }else if(shell.dataset.active==='notes'){
      e.preventDefault();
      const follow=e.target.closest('.jk-leaf a');
      note(page+dir);
      if(follow)q('a',leavesList[page]).focus({preventScroll:true});
    }
  });
  close.addEventListener('click',()=>shell.close());
  shell.addEventListener('click',e=>{
    if(e.target===shell){
      const r=shell.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shell.close();
    }
    const link=e.target.closest('a[href="#inha-flow"]');
    if(link && !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey){
      e.preventDefault();shell.close();
      const launcher=q('.flow-launch');
      const opening=launcher.getAttribute('aria-expanded')!=='true';
      if(opening)launcher.click();
      const control=q('.flow-toggle');
      control?.focus({preventScroll:true});
      if(!opening)q('#inha-flow').scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
    }
  });
  shell.addEventListener('close',()=>{
    if(shell.open)return;
    clockObserver?.disconnect();
    if(origin)origin.setAttribute('aria-expanded','false');
    origin=null;
  });
})();
