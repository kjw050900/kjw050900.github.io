function experienceStart(label) {
  const date = label?.match(/^\s*(\d{4})(?!\d)(?:\s*[./-]\s*(\d{1,2})(?!\d)|\s*년(?:\s*(\d{1,2})\s*월)?)?/);
  if (!date) return 0;

  const month = Number(date[2] ?? date[3] ?? 0);
  return Number(date[1]) * 100 + (month >= 1 && month <= 12 ? month : 0);
}

// 1. 경력 타임라인 최신순 정렬
const timeline = document.querySelector('#experience > .timeline');
if (timeline) {
  const entries = Array.from(timeline.children, item => ({
    item,
    start: experienceStart(item.querySelector('.when')?.textContent),
  }));
  entries.sort((first, second) => second.start - first.start);

  entries.forEach(({ item }, index) => {
    const current = timeline.children[index];
    if (item !== current) timeline.insertBefore(item, current);
  });
}

// 2. Apple Scroll Choreography Engine (100% Unified Lerp + GPU Compositor)
(function initAppleScrollMotion() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const root = document.documentElement;
  root.classList.add('has-apple-scroll');

  const header = document.querySelector('.site-header');
  const hero = document.querySelector('.hero');
  const profileCard = document.querySelector('.profile-card');

  const headings = Array.from(document.querySelectorAll('.section-heading'));
  const cards = Array.from(
    document.querySelectorAll(
      '.principle, .interest, .project-card, .experience .timeline > li, .credential, .contact, .detail-sections section'
    )
  );
  const artworks = Array.from(document.querySelectorAll('.project-card .artwork'));

  const cardStates = new Map();
  for (const el of cards) {
    cardStates.set(el, {
      scale: 0.96,
      y: 22,
      opacity: 0.72,
    });
  }

  function cosineBell(t) {
    const clamped = Math.min(Math.max(t, 0), 1);
    return 0.5 - 0.5 * Math.cos(Math.PI * clamped);
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
    return t * t * (3 - 2 * t);
  }

  let rafId = null;
  let currentProgress = 0;

  function renderFrame() {
    const scrollY = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || root.clientHeight;
    const maxScroll = Math.max(root.scrollHeight - vh, 1);
    const targetProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

    // Apple 트랙패드 관성 물리와 동일한 부드러운 감쇠 보간
    currentProgress += (targetProgress - currentProgress) * 0.16;

    // 1) 상단 Vibrancy 글래스 헤더 및 읽기 진행률 바
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 24);
      header.style.setProperty('--scroll-progress', currentProgress.toFixed(4));
    }

    // 2) Hero 스테이지 스크롤 아웃 깊이감
    if (hero) {
      const heroRect = hero.getBoundingClientRect();
      if (heroRect.bottom > 0) {
        const leaveRatio = Math.min(Math.max(-heroRect.top / Math.max(heroRect.height * 0.85, 1), 0), 1);
        const heroScale = 1 - leaveRatio * 0.035;
        const heroY = leaveRatio * 18;
        const heroOpacity = 1 - leaveRatio * 0.35;
        hero.style.transform = `translate3d(0, ${heroY.toFixed(2)}px, 0) scale(${heroScale.toFixed(4)})`;
        hero.style.opacity = heroOpacity.toFixed(3);
      }
    }

    // 3) 프로필 카드 미세 시차(Parallax)
    if (profileCard && window.innerWidth > 690 && scrollY < 750) {
      const ratio = Math.min(scrollY / 750, 1);
      profileCard.style.transform = `translate3d(0, ${(ratio * 28).toFixed(2)}px, 0)`;
      profileCard.style.setProperty('--portrait-scale', (1 + ratio * 0.05).toFixed(4));
    }

    // 4) 섹션 타이틀 스크롤 연동 등장
    for (const heading of headings) {
      const rect = heading.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > vh + 100) continue;
      const enter = smoothstep(vh * 0.95, vh * 0.50, rect.top);
      heading.style.setProperty('--heading-opacity', (0.28 + enter * 0.72).toFixed(3));
      heading.style.setProperty('--heading-y', `${((1 - enter) * 24).toFixed(2)}px`);
    }

    // 5) 화면 중앙 포커스 스케일링 (확실히 체감되는 Apple Stage Focus)
    const focusLine = vh * 0.48;
    const focusBand = Math.max(vh * 0.46, 280);
    const maxScaleBoost = window.innerWidth <= 690 ? 0.036 : 0.042;
    let needsMoreFrames = Math.abs(targetProgress - currentProgress) > 0.0005;

    for (const [el, state] of cardStates.entries()) {
      const rect = el.getBoundingClientRect();
      const inZone = rect.bottom >= -220 && rect.top <= vh + 220;

      let targetScale = 0.96;
      let targetY = 20;
      let targetOpacity = 0.72;
      let bell = 0;

      if (inZone) {
        const elCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(elCenter - focusLine);
        const proximity = Math.max(0, 1 - dist / focusBand);
        bell = cosineBell(proximity);

        const belowCenter = elCenter > focusLine ? Math.min((elCenter - focusLine) / focusBand, 1) : 0;
        const aboveCenter = elCenter < focusLine ? Math.min((focusLine - elCenter) / focusBand, 1) : 0;

        targetScale = 1 - belowCenter * 0.038 - aboveCenter * 0.02 + bell * maxScaleBoost;
        targetY = belowCenter * 24 - bell * 8;
        targetOpacity = 1 - belowCenter * 0.34 - aboveCenter * 0.14;
      }

      state.scale += (targetScale - state.scale) * 0.16;
      state.y += (targetY - state.y) * 0.16;
      state.opacity += (targetOpacity - state.opacity) * 0.16;

      el.style.setProperty('--scroll-scale', state.scale.toFixed(4));
      el.style.setProperty('--scroll-y', `${state.y.toFixed(2)}px`);
      el.style.setProperty('--scroll-opacity', state.opacity.toFixed(3));
      el.classList.toggle('is-in-focus', bell > 0.62);

      if (
        inZone &&
        (Math.abs(targetScale - state.scale) > 0.0004 ||
          Math.abs(targetY - state.y) > 0.05 ||
          Math.abs(targetOpacity - state.opacity) > 0.002)
      ) {
        needsMoreFrames = true;
      }
    }

    // 6) 프로젝트 카드 내부 아트워크 스크롤 스크러빙
    for (const art of artworks) {
      const rect = art.getBoundingClientRect();
      if (rect.bottom < -60 || rect.top > vh + 60) continue;
      const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
      art.style.setProperty('--art-progress', progress.toFixed(4));
    }

    if (needsMoreFrames) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function requestTick() {
    if (rafId === null) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  requestTick();
})();
