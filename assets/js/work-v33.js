(() => {
  'use strict';
  const q=(s,node=document)=>node.querySelector(s);
  const all=(s,node=document)=>Array.from(node.querySelectorAll(s));
  const root=document.documentElement;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const quiet=()=>reduce.matches||root.classList.contains('mx-paused')||document.hidden;
  const lens=q('.jw-lens');
  if(lens){
    const tablist=q('.jw-tabs',lens), group=q('.jw-cases',lens);
    const tabs=all('[role=tab]',tablist);
    const cases=tabs.map(t=>document.getElementById(t.getAttribute('aria-controls')));
    function select(active,moved=false){
      tabs.forEach((tab,i)=>{
        const picked=active===i;
        tab.setAttribute('aria-selected',String(picked));
        tab.tabIndex=picked?0:-1;
        const content=cases[i];
        content.setAttribute('role','tabpanel');
        content.setAttribute('aria-labelledby',tab.id);
        content.setAttribute('aria-hidden',String(!picked));
        content.toggleAttribute('inert',!picked);
        content.classList.toggle('jw-picked',picked&&moved);
      });
    }
    const fromHash=()=>cases.findIndex(el=>'#'+el.id===location.hash);
    const go=(n,focus)=>{
      select(n,true);
      if(focus)tabs[n].focus({preventScroll:true});
      if(fromHash()>=0){
        try{history.replaceState(history.state,'','#'+cases[n].id)}catch{}
      }
    };
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>go(i,false));
      tab.addEventListener('keydown',e=>{
        if(e.ctrlKey||e.altKey||e.metaKey)return;
        const target={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
        if(!Number.isInteger(target))return;
        e.preventDefault();go(target,true);
      });
    });
    select(Math.max(0,fromHash()));
    group.classList.add('is-ready');
    tablist.hidden=false;
    const route=()=>{
      const i=fromHash();
      if(i>=0){
        select(i);
        tabs[i].focus({preventScroll:true});
        lens.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
      }
    };
    for(const a of all('#skills a[href^="#case-"]')){
      a.addEventListener('click',e=>{
        if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
        const i=cases.findIndex(node=>'#'+node.id===a.hash);
        if(i<0)return;
        e.preventDefault();
        if(a.hash!==location.hash){
          try{history.pushState({...history.state,lastCard:null},'',a.hash)}catch{}
        }
        go(i,true);
        lens.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
      });
    }
    window.addEventListener('hashchange',route);
    if(fromHash()>=0&&performance.getEntriesByType?.('navigation')?.[0]?.type!=='back_forward'){
      window.addEventListener('load',()=>{if(fromHash()>=0)lens.scrollIntoView({block:'start',behavior:'instant'})},{once:true});
    }
    const flow=q('.jw-data a[href="#inha-flow"]');
    flow?.addEventListener('click',e=>{
      if(e.button||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
      const launch=q('.flow-launch');
      if(!launch)return;
      e.preventDefault();
      if(launch.getAttribute('aria-expanded')!=='true')launch.click();
      else q('#inha-flow').scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
      q('.flow-toggle')?.focus({preventScroll:true});
    });
    const years=q('.jw-years'),buttons=all('[data-from]',years);
    const list=all('.jw-record'), status=q('#year-count');
    for(const btn of buttons)btn.addEventListener('click',()=>{
      if(btn.getAttribute('aria-pressed')==='true')return;
      const key=btn.dataset.from;
      const at=years.getBoundingClientRect().top;
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
      let count=0;
      list.forEach(li=>{
        li.hidden=key!=='all'&&key!==li.dataset.start;
        if(!li.hidden)count++;
      });
      status.textContent=(key==='all'?'전체':key+'년 시작')+' 활동 '+count+'건';
      if(at>=0 && q('.jw-track').getBoundingClientRect().top<80)
        q('.jw-chron').scrollIntoView({block:'start',behavior:'instant'});
    });
    years.hidden=false;
  }

  // Static final values remain accessible throughout the one-time animation.
  const metrics=all('.jw-count').filter(b=>Number(b.dataset.total)>=10);
  if(!metrics.length||reduce.matches||!('IntersectionObserver' in window))return;
  const running=new Map();
  function finish(el){
    q('[aria-hidden]',el).textContent=el.dataset.total;
    running.delete(el);
  }
  function tick(now){
    for(const [el,start] of running){
      const t=Math.min(1,Math.max(0,(now-start)/540));
      if(quiet()||t>=1){finish(el);continue}
      const value=String(Math.round(Number(el.dataset.total)*(1-(1-t)**3)));
      const slot=q('[aria-hidden]',el);
      if(value!==slot.textContent)slot.textContent=value;
    }
    if(running.size)requestAnimationFrame(tick);
  }
  const io=new IntersectionObserver(rows=>{
    const idle=running.size===0;
    for(const r of rows){
      if(!r.isIntersecting||r.intersectionRatio<.45)continue;
      io.unobserve(r.target);
      if(!quiet())running.set(r.target,performance.now());
    }
    if(idle&&running.size)requestAnimationFrame(tick);
  },{threshold:.45});
  metrics.forEach(el=>io.observe(el));
  const settle=()=>{for(const el of running.keys())finish(el)};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
  window.addEventListener('pagehide',settle);
  reduce.addEventListener?.('change',settle);
})();
