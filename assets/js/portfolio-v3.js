(() => {
  'use strict';
  const q = s => document.querySelector(s);
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const quiet = () => reduce.matches || root.classList.contains('mx-paused');
  const onceVisible = (node, fn) => {
    if (!node) return;
    if (!('IntersectionObserver' in window)) { fn(); return; }
    const io = new IntersectionObserver(rows => {
      if (rows.some(r => r.isIntersecting)) { io.disconnect(); fn(); }
    }, {threshold:0.14});
    io.observe(node);
  };
  const clock = q('#v-kst');
  if (clock) {
    const time = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Seoul'});
    let timer, visible = true;
    const tick = () => {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      const value=time.format(new Date());
      if(clock.textContent!==value)clock.textContent=value;
      timer = setTimeout(tick,60060 - Date.now()%60000);
    };
    tick();
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(([row]) => {visible = row.isIntersecting; tick()});
      io.observe(clock.closest('.desk-scene'));
    }
    document.addEventListener('visibilitychange',tick);
    addEventListener('pageshow',tick);
    const month = new Date(Date.now()+32400000).toISOString().slice(0,7).replace('-','');
    document.querySelectorAll('.v-active[data-end]').forEach(el=>{
      if(el.dataset.end && month > el.dataset.end) el.hidden = true;
    });
  }
  const metric = q('#v-percent');
  onceVisible(metric, () => {
    if (quiet()) return;
    const start = performance.now();
    const target = Number(metric.textContent);
    const frame = t => {
      const progress = Math.max(0, Math.min(1,(t-start)/790));
      if (quiet() || progress >= 1 || document.hidden) {metric.textContent=target.toFixed(1);return;}
      metric.textContent = (target*(1-Math.pow(1-progress,3))).toFixed(1);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
  const game = q('#jw-grid .game-pair');
  if (game) {
    let frame = 0, x = 0, box;
    const fine = matchMedia('(hover:hover) and (pointer:fine)');
    const reset = () => {
      cancelAnimationFrame(frame); frame=0; box=null;
      game.style.removeProperty('--edge-top');
      game.style.removeProperty('--edge-bottom');
    };
    game.addEventListener('pointermove',e => {
      if (!fine.matches || quiet() || e.pointerType==='touch') return;
      x = e.clientX;
      if (!frame) frame=requestAnimationFrame(()=>{
        frame=0;
        if(quiet()) return;
        box ||= game.getBoundingClientRect();
        const dx = (0.5-Math.max(0,Math.min(1,(x-box.left)/box.width)))*20;
        game.style.setProperty('--edge-top',(89+dx)+'%');
        game.style.setProperty('--edge-bottom',(70+dx)+'%');
      });
    },{passive:true});
    ['pointerleave','pointercancel'].forEach(name=>game.addEventListener(name,reset));
    addEventListener('resize',reset);
    reduce.addEventListener('change',reset);
    q('.pause')?.addEventListener('click',reset);
  }
  const range = q('.v-compare input');
  if (range) {
    const buttons = document.querySelectorAll('[data-pos]');
    const sync = () => {
      const value = Number(range.value);
      range.parentNode.style.setProperty('--split',value+'%');
      range.parentNode.classList.toggle('end',value===0||value===100);
      range.setAttribute('aria-valuetext','초안 '+value+'%, 최종본 '+(100-value)+'%');
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.pos)===value)));
    };
    range.addEventListener('input',sync);
    buttons.forEach(b=>b.addEventListener('click',()=>{range.value=b.dataset.pos;sync()}));
    sync();
  }
  const copy = q('.v-copy'), link=q('#contact .actions a[href^="mailto:"]');
  if(copy && link) {
    const status = q('.v-status'), email = link.getAttribute('href').slice(7).split('?')[0];
    let timer;
    copy.hidden = false;
    copy.addEventListener('click', async ()=>{
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(email);
        status.textContent='이메일 주소를 복사했습니다.';
        timer=setTimeout(()=>{status.textContent=''},2900);
      } catch {
        status.textContent=email;
        const pick = document.createRange();
        pick.selectNodeContents(status);
        const sel=window.getSelection();
        if(sel){sel.removeAllRanges();sel.addRange(pick)}
      }
    });
  }
  const theme = () => {
    try {
      const val = localStorage.getItem('jw.portfolio.theme');
      if(val==='day'||val==='night') root.dataset.theme=val;
    } catch {}
  };
  if(!clock && !q('.jw-detail')){
    addEventListener('storage',e=>{if(e.key==='jw.portfolio.theme') theme()});
    addEventListener('pageshow',e=>{if(e.persisted) theme()});
  }
})();
