(() => {
  const q = s => document.querySelector(s);
  const dialog = q('#reader'), pages = q('.ed-pages'), size = q('#size');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(items => {
      items.forEach(item => {
        if (!item.isIntersecting) return;
        item.target.classList.add('enter');
        io.unobserve(item.target);
      });
    }, { rootMargin: '60px 0px' });
    // Only reveal later rows. The first screen already fades in with the document.
    const fold=innerHeight+60;
    document.querySelectorAll('.jw-shelf .project-card,.ed-item').forEach(item=>{
      if(item.getBoundingClientRect().top>=fold)io.observe(item);
    });
  }
  if (!dialog || !dialog.showModal) return;
  const captions = {
    food: ['말차햇반 시제품 30종을 거쳐 맛과 그릇을 바꾼 과정', 'GLP-1 시대의 식탁, 맞춤 영양과 K-디저트'],
    oil: ['원유보다 나프타를 구하기 어려웠던 이유', '에틸렌에서 달걀판까지 이어진 포장재 가격 변화'],
    interview: ['스토리 투표와 틱톡샵 외부 구매에 대한 인터뷰 질문, 포럼 후기 피드 시안'],
    quiz: ['매출과 총거래액의 차이, 증가율 458%의 의미를 묻는 인스타그램 퀴즈']
  };
  document.querySelectorAll('[data-view]').forEach(link => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const key = link.dataset.view, labels = captions[key];
      if (!labels) return;
      const plan = labels.length === 1;
      const title = link.querySelector('h3').textContent;
      q('#issue-title').textContent = title;
      pages.className = 'ed-pages' + (plan ? ' plan' : '');
      size.textContent = '확대';
      size.setAttribute('aria-pressed','false');
      pages.replaceChildren(...labels.map((label, i) => {
        const img = new Image();
        img.alt = label;img.decoding='async';img.fetchPriority=i?'auto':'high';
        img.width = plan ? 2020 : 1480;
        img.height = plan ? 1429 : 2095;
        img.src = key + (plan ? '' : i + 1) + '.webp';
        return img;
      }));
      dialog.showModal();
      pages.scrollTo(0,0);
      e.preventDefault();
    });
  });
  size.addEventListener('click', () => {
    const y = pages.scrollTop / pages.scrollHeight;
    const zoom = pages.classList.toggle('zoom');
    size.textContent = zoom ? '맞춤' : '확대';
    size.setAttribute('aria-pressed', String(zoom));
    pages.scrollTo(0, pages.scrollHeight * y);
  });
  q('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {if(!dialog.open)pages.replaceChildren()});
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) dialog.close();
  });
})();
