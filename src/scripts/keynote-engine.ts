import gsap from 'gsap';
import {
  clampIndex,
  computeProgress,
  mapKeyToAction,
  parseSlideHash,
  resolvePhaseForSlide,
  resolveSwipeDirection,
} from '@/lib/navigation';
import { initNeuralBackground } from './neural-bg';

function initKeynote() {
  const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
  if (!slides.length) return;

  const neuralCanvas = document.querySelector<HTMLCanvasElement>('[data-neural-canvas]');
  const neuralBg = neuralCanvas ? initNeuralBackground(neuralCanvas) : null;

  const progressBar = document.querySelector<HTMLElement>('[data-progress-bar]');
  const stepDotsWrap = document.querySelector<HTMLElement>('[data-step-dots]');
  const hudCount = document.querySelector<HTMLElement>('[data-hud-count]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-hud-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-hud-next]');
  const blackoutEl = document.querySelector<HTMLElement>('[data-blackout]');
  const indexModal = document.querySelector<HTMLElement>('[data-index-modal]');
  const helpModal = document.querySelector<HTMLElement>('[data-help-modal]');

  let mode: 'plano' | 'presentacion' = 'plano';
  let currentIndex = parseSlideHash(window.location.hash, slides.length);
  let revealedSteps = 0;
  let activeTourIndex = 0;
  let activeTimeline: gsap.core.Timeline | null = null;
  let pulseTween: gsap.core.Tween | null = null;

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tema claro / oscuro
  const savedTheme = localStorage.getItem('ueb-keynote-theme');
  const initialTheme: 'light' | 'dark' = savedTheme === 'dark' ? 'dark' : 'light';

  function applyTheme(theme: 'light' | 'dark') {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ueb-keynote-theme', theme);
    neuralBg?.refreshColors();
  }

  function getSlideSteps(slideEl: HTMLElement): HTMLElement[] {
    return Array.from(slideEl.querySelectorAll<HTMLElement>('[data-step]')).sort(
      (a, b) => Number(a.dataset.step ?? 0) - Number(b.dataset.step ?? 0),
    );
  }

  function isUebTourSlide(slideEl: HTMLElement): boolean {
    return slideEl.dataset.slideLayout === 'ueb-gallery';
  }

  function clearAllGsap() {
    activeTimeline?.kill();
    activeTimeline = null;
    pulseTween?.kill();
    pulseTween = null;
    gsap.set(slides, { clearProps: 'all' });
    gsap.set(
      '[data-anim], [data-step], [data-evo-fill], [data-sdd-chip], [data-asm-piece], [data-asm-link] span, .ag-pulse, .ueb-tour__frame, .ueb-tour__img',
      {
        clearProps: 'all',
      },
    );
    document.querySelectorAll<HTMLElement>('[data-step]').forEach((el) => {
      el.removeAttribute('data-revealed');
    });
    document.querySelectorAll<HTMLElement>('[data-asm-piece], [data-asm-link]').forEach((el) => {
      el.removeAttribute('data-assembled');
    });
  }

  function renderStepDots(total: number, done: number) {
    if (!stepDotsWrap) return;
    if (total <= 0) {
      stepDotsWrap.innerHTML = '';
      return;
    }
    stepDotsWrap.innerHTML = Array.from({ length: total })
      .map((_, i) => `<span class="paso-dot ${i < done ? 'is-done' : ''}"></span>`)
      .join('');
  }

  function syncChrome() {
    const activeSlide = slides[currentIndex];
    const accent = activeSlide?.dataset.accent ?? 'blue';
    document.documentElement.setAttribute('data-accent', accent);
    neuralBg?.refreshColors();

    slides.forEach((slide, idx) => {
      const isCurrent = idx === currentIndex;
      slide.classList.toggle('is-active', isCurrent);
      const hidden = mode === 'presentacion' && !isCurrent;
      slide.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      slide.inert = hidden;
    });

    // Fases superiores
    const activePhase = resolvePhaseForSlide(currentIndex);
    document.querySelectorAll<HTMLElement>('[data-phase-btn]').forEach((btn) => {
      const id = Number(btn.dataset.phaseBtn);
      if (activePhase === id) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });

    if (hudCount) {
      hudCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    if (progressBar) {
      const pct = computeProgress(currentIndex, slides.length);
      if (mode === 'presentacion' && !prefersReducedMotion()) {
        gsap.to(progressBar, { width: `${pct}%`, duration: 0.45, ease: 'power3.out' });
      } else {
        progressBar.style.width = `${pct}%`;
      }
    }

    if (prevBtn) prevBtn.disabled = currentIndex === 0 && revealedSteps === 0;
    if (nextBtn) {
      const steps = getSlideSteps(activeSlide);
      const atEndOfSlide = isUebTourSlide(activeSlide) ? activeTourIndex >= 7 : revealedSteps >= steps.length;
      nextBtn.disabled = currentIndex === slides.length - 1 && atEndOfSlide;
    }

    const coverCta = document.querySelector<HTMLElement>('.cover-cta span');
    if (coverCta) {
      coverCta.textContent = mode === 'presentacion' ? 'Comenzar recorrido →' : '▶ Iniciar presentación';
    }

    document.querySelectorAll<HTMLElement>('[data-jump-index]').forEach((btn) => {
      btn.classList.toggle('is-current', Number(btn.dataset.jumpIndex) === currentIndex);
    });

    const steps = getSlideSteps(activeSlide);
    if (isUebTourSlide(activeSlide)) {
      renderStepDots(8, activeTourIndex + 1);
    } else {
      renderStepDots(steps.length, revealedSteps);
    }
  }

  function updateEvolutionBar(slideEl: HTMLElement, stepCount: number, revealed: number) {
    const fill = slideEl.querySelector<HTMLElement>('[data-evo-fill]');
    if (!fill || stepCount <= 0) return;
    const ratio = revealed === 0 ? 0.06 : Math.min(1, revealed / stepCount);
    gsap.to(fill, { scaleX: ratio, duration: 0.55, ease: 'expo.out' });
  }

  function selectUebPhoto(slideEl: HTMLElement, nextPhotoIdx: number) {
    const frames = Array.from(slideEl.querySelectorAll<HTMLElement>('[data-tour-frame]'));
    const buttons = Array.from(slideEl.querySelectorAll<HTMLElement>('[data-tour-btn]'));
    if (!frames.length) return;

    const clamped = Math.max(0, Math.min(frames.length - 1, nextPhotoIdx));
    activeTourIndex = clamped;

    buttons.forEach((btn, idx) => btn.classList.toggle('is-active', idx === clamped));
    frames.forEach((frame, idx) => {
      const isShown = idx === clamped;
      frame.classList.toggle('is-shown', isShown);
      if (mode === 'presentacion' && !prefersReducedMotion()) {
        if (isShown) {
          gsap.fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });
          const img = frame.querySelector('img');
          if (img) {
            gsap.fromTo(img, { scale: 1.09 }, { scale: 1, duration: 1.4, ease: 'power2.out' });
          }
        } else {
          gsap.to(frame, { opacity: 0, duration: 0.25 });
        }
      }
    });

    syncChrome();
  }

  function animateSlideEntrance(slideEl: HTMLElement, direction: -1 | 0 | 1) {
    if (mode !== 'presentacion' || prefersReducedMotion()) return;

    activeTimeline?.kill();
    pulseTween?.kill();
    pulseTween = null;

    const animEls = slideEl.querySelectorAll<HTMLElement>('[data-anim]');
    gsap.set(animEls, { clearProps: 'all' });

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    activeTimeline = tl;

    // Transición cinemática de escena
    if (direction !== 0) {
      tl.fromTo(
        slideEl,
        { opacity: 0, x: direction * 70, filter: 'blur(4px)' },
        { opacity: 1, x: 0, filter: 'blur(0px)', duration: 0.48, clearProps: 'transform,filter' },
        0,
      );
    } else {
      tl.fromTo(slideEl, { opacity: 0 }, { opacity: 1, duration: 0.36 }, 0);
    }

    const titles = slideEl.querySelectorAll('[data-anim="title-reveal"]');
    if (titles.length) {
      tl.from(
        titles,
        { y: 46, opacity: 0, clipPath: 'inset(0 0 100% 0)', duration: 0.68, clearProps: 'clipPath' },
        0.08,
      );
    }

    const lines = slideEl.querySelectorAll('[data-anim="line-grow"]');
    if (lines.length) {
      tl.from(lines, { scaleX: 0, duration: 0.72, ease: 'expo.out' }, 0.16);
    }

    // Efecto especial Parental Advisory: golpe + vibración visceral
    const stamp = slideEl.querySelectorAll('[data-anim="stamp-slam"]');
    if (stamp.length) {
      tl.fromTo(
        stamp,
        { scale: 3.1, opacity: 0, rotation: -18, filter: 'blur(10px)' },
        {
          scale: 1,
          opacity: 1,
          rotation: -3,
          filter: 'blur(0px)',
          duration: 0.62,
          ease: 'expo.out',
          clearProps: 'filter',
        },
        0.08,
      ).to(
        slideEl,
        {
          keyframes: [{ x: -8 }, { x: 8 }, { x: -5 }, { x: 5 }, { x: 0 }],
          duration: 0.32,
          ease: 'power2.out',
          clearProps: 'x',
        },
        0.58,
      );
    }

    const fadeUp = slideEl.querySelectorAll('[data-anim="fade-up"]');
    if (fadeUp.length) {
      tl.from(fadeUp, { y: 28, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.18);
    }

    const staggers = slideEl.querySelectorAll('[data-anim="stagger-item"]');
    if (staggers.length) {
      tl.from(staggers, { y: 34, opacity: 0, duration: 0.52, stagger: 0.1 }, 0.24);
    }

    // Contadores numéricos animados (7+, 2, 3, +10, +5)
    slideEl.querySelectorAll<HTMLElement>('[data-count-to]').forEach((el) => {
      const target = Number(el.dataset.countTo ?? 0);
      const prefix = el.dataset.countPrefix ?? '';
      const suffix = el.dataset.countSuffix ?? '';
      const counter = { val: 0 };
      tl.to(
        counter,
        {
          val: target,
          duration: 1.05,
          ease: 'power2.out',
          snap: { val: 1 },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
          },
        },
        0.3,
      );
    });

    // Chips secuenciales de SDD
    const sddChips = slideEl.querySelectorAll('[data-sdd-chip]');
    if (sddChips.length) {
      tl.from(sddChips, { scale: 0.86, y: 16, opacity: 0, duration: 0.42, stagger: 0.09, ease: 'back.out(1.4)' }, 0.24);
    }

    // Pulso animado en pipeline de Google Antigravity
    const pulses = slideEl.querySelectorAll('.ag-pulse');
    if (pulses.length) {
      pulseTween = gsap.fromTo(
        pulses,
        { xPercent: -100 },
        { xPercent: 260, duration: 1.5, repeat: -1, ease: 'power1.inOut', stagger: 0.4 },
      );
    }

    // Barra inicial de evolución
    if (slideEl.hasAttribute('data-evo-slide') || slideEl.querySelector('[data-evo-fill]')) {
      const steps = getSlideSteps(slideEl);
      updateEvolutionBar(slideEl, steps.length, revealedSteps);
    }
  }

  function syncSddAssembly(slideEl: HTMLElement, stepNum: number, animateLatest = false) {
    if (!slideEl.querySelector('[data-sdd-assembly]')) return;

    slideEl.querySelectorAll<HTMLElement>('[data-asm-piece]').forEach((piece) => {
      const n = Number(piece.dataset.asmPiece ?? 0);
      if (n <= stepNum) {
        piece.setAttribute('data-assembled', 'true');
        if (animateLatest && n === stepNum && !prefersReducedMotion()) {
          gsap.fromTo(
            piece,
            { y: -44, scale: 1.14, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.48, ease: 'back.out(1.9)', clearProps: 'transform' },
          );
        } else {
          gsap.set(piece, { clearProps: 'all' });
        }
      } else {
        piece.removeAttribute('data-assembled');
        gsap.set(piece, { clearProps: 'all' });
      }
    });

    slideEl.querySelectorAll<HTMLElement>('[data-asm-link]').forEach((link) => {
      const n = Number(link.dataset.asmLink ?? 0);
      const bar = link.querySelector('span');
      if (n <= stepNum) {
        link.setAttribute('data-assembled', 'true');
        if (bar && animateLatest && n === stepNum && !prefersReducedMotion()) {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: 'expo.out' });
        } else if (bar) {
          gsap.set(bar, { scaleX: 1 });
        }
      } else {
        link.removeAttribute('data-assembled');
        if (bar) gsap.set(bar, { scaleX: 0 });
      }
    });
  }

  function revealStepElement(el: HTMLElement) {
    el.setAttribute('data-revealed', 'true');
    if (prefersReducedMotion()) return;
    gsap.fromTo(
      el,
      { y: 42, scale: 0.96, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.56, ease: 'power3.out', clearProps: 'transform' },
    );

    const bar = el.querySelector<HTMLElement>('[data-bar-pct]');
    if (bar) {
      gsap.fromTo(
        bar,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.9, ease: 'expo.out', clearProps: 'transform' },
      );
    }

    const methodDiagram = el.querySelector<HTMLElement>('.method-diagram');
    if (methodDiagram) {
      gsap.fromTo(
        methodDiagram,
        { y: 18, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, delay: 0.14, ease: 'power3.out', clearProps: 'transform' },
      );
    }
  }

  function prepareSlide(index: number, direction: -1 | 0 | 1, revealAllSteps = false) {
    currentIndex = clampIndex(index, slides.length);
    const slideEl = slides[currentIndex];
    const steps = getSlideSteps(slideEl);

    if (mode === 'presentacion') {
      if (isUebTourSlide(slideEl)) {
        activeTourIndex = revealAllSteps ? 7 : 0;
        revealedSteps = 0;
      } else if (revealAllSteps) {
        revealedSteps = steps.length;
        steps.forEach((s) => s.setAttribute('data-revealed', 'true'));
      } else {
        revealedSteps = 0;
        steps.forEach((s) => s.removeAttribute('data-revealed'));
      }

      syncChrome();
      history.replaceState(null, '', `#/${currentIndex + 1}`);
      slideEl.scrollTop = 0;
      animateSlideEntrance(slideEl, direction);
      syncSddAssembly(slideEl, revealedSteps, false);
      if (isUebTourSlide(slideEl)) {
        selectUebPhoto(slideEl, activeTourIndex);
      }
    } else {
      syncChrome();
      history.replaceState(null, '', `#/${currentIndex + 1}`);
      slideEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function advance() {
    if (mode !== 'presentacion') return;
    const slideEl = slides[currentIndex];

    // En la galería UEB, avanzar recorre las 8 fotos suavemente con GSAP antes de pasar a Slide 16
    if (isUebTourSlide(slideEl) && activeTourIndex < 7) {
      selectUebPhoto(slideEl, activeTourIndex + 1);
      return;
    }

    const steps = getSlideSteps(slideEl);
    if (revealedSteps < steps.length) {
      const nextStep = steps[revealedSteps];
      revealedSteps += 1;
      revealStepElement(nextStep);
      updateEvolutionBar(slideEl, steps.length, revealedSteps);
      syncSddAssembly(slideEl, revealedSteps, true);
      syncChrome();
      return;
    }

    if (currentIndex < slides.length - 1) {
      prepareSlide(currentIndex + 1, 1, false);
    }
  }

  function retreat() {
    if (mode !== 'presentacion') return;
    const slideEl = slides[currentIndex];

    if (isUebTourSlide(slideEl) && activeTourIndex > 0) {
      selectUebPhoto(slideEl, activeTourIndex - 1);
      return;
    }

    const steps = getSlideSteps(slideEl);
    if (revealedSteps > 0) {
      revealedSteps -= 1;
      steps[revealedSteps]?.removeAttribute('data-revealed');
      updateEvolutionBar(slideEl, steps.length, revealedSteps);
      syncSddAssembly(slideEl, revealedSteps, false);
      syncChrome();
      return;
    }

    if (currentIndex > 0) {
      prepareSlide(currentIndex - 1, -1, true);
    }
  }

  async function enterPresentation(startIdx?: number) {
    mode = 'presentacion';
    document.body.setAttribute('data-mode', 'presentacion');
    neuralBg?.setActive(true);
    prepareSlide(typeof startIdx === 'number' ? startIdx : currentIndex, 0, false);

    if (window.innerWidth > 820 && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // Fallback limpio a full-viewport 100vw x 100dvh
      }
    }
  }

  async function exitPresentation() {
    if (mode !== 'presentacion') return;
    mode = 'plano';
    blackoutEl?.setAttribute('hidden', '');
    clearAllGsap();
    document.body.setAttribute('data-mode', 'plano');
    neuralBg?.setActive(false);
    syncChrome();

    if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    slides[currentIndex]?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  function toggleModal(el: HTMLElement | null, force?: boolean) {
    if (!el) return;
    const isHidden = el.hasAttribute('hidden');
    const show = force !== undefined ? force : isHidden;
    if (show) el.removeAttribute('hidden');
    else el.setAttribute('hidden', '');
  }

  // Controles UI
  document.querySelectorAll('[data-start-presentation]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (mode === 'presentacion') advance();
      else enterPresentation(currentIndex);
    });
  });

  document.querySelector('[data-toggle-mode]')?.addEventListener('click', () => {
    if (mode === 'plano') enterPresentation(currentIndex);
    else exitPresentation();
  });

  document.querySelector('[data-toggle-fullscreen]')?.addEventListener('click', async () => {
    if (mode === 'plano') {
      await enterPresentation(currentIndex);
      return;
    }
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // ignore
      }
    } else if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
  });

  document.querySelector('[data-brand-home]')?.addEventListener('click', (e) => {
    e.preventDefault();
    prepareSlide(0, -1, false);
  });

  document.querySelectorAll<HTMLElement>('[data-phase-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.phaseSlide ?? 0);
      prepareSlide(target, target >= currentIndex ? 1 : -1, false);
    });
  });

  prevBtn?.addEventListener('click', retreat);
  nextBtn?.addEventListener('click', advance);

  document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });

  document.querySelector('[data-open-index]')?.addEventListener('click', () => toggleModal(indexModal));
  document.querySelector('[data-close-index]')?.addEventListener('click', () => toggleModal(indexModal, false));
  document.querySelector('[data-open-help]')?.addEventListener('click', () => toggleModal(helpModal));
  document.querySelector('[data-close-help]')?.addEventListener('click', () => toggleModal(helpModal, false));

  document.querySelectorAll<HTMLElement>('[data-jump-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.jumpIndex ?? 0);
      toggleModal(indexModal, false);
      prepareSlide(target, target >= currentIndex ? 1 : -1, false);
    });
  });

  // Clic en la lista del tour de 8 fotos UEB
  const uebSlide = document.querySelector<HTMLElement>('[data-slide-layout="ueb-gallery"]');
  if (uebSlide) {
    uebSlide.querySelectorAll<HTMLElement>('[data-tour-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectUebPhoto(uebSlide, Number(btn.dataset.tourBtn ?? 0));
      });
    });
  }

  blackoutEl?.addEventListener('click', () => blackoutEl.setAttribute('hidden', ''));

  // Teclado y puntero / clicker
  document.addEventListener('keydown', (event) => {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const action = mapKeyToAction(event.key);
    if (!action) {
      if (event.key === 'l' || event.key === 'L') {
        if (mode === 'plano') enterPresentation(currentIndex);
        else exitPresentation();
      }
      return;
    }

    if (action === 'theme') {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return;
    }

    if (action === 'overview') {
      toggleModal(indexModal);
      return;
    }

    if (action === 'help') {
      toggleModal(helpModal);
      return;
    }

    if (action === 'exit') {
      if (blackoutEl && !blackoutEl.hasAttribute('hidden')) {
        blackoutEl.setAttribute('hidden', '');
        return;
      }
      if (indexModal && !indexModal.hasAttribute('hidden')) {
        toggleModal(indexModal, false);
        return;
      }
      if (helpModal && !helpModal.hasAttribute('hidden')) {
        toggleModal(helpModal, false);
        return;
      }
      if (mode === 'presentacion') {
        exitPresentation();
      }
      return;
    }

    if (action === 'fullscreen') {
      if (mode === 'plano') enterPresentation(currentIndex);
      else exitPresentation();
      return;
    }

    if (mode === 'presentacion') {
      if (action === 'blackout' && blackoutEl) {
        event.preventDefault();
        if (blackoutEl.hasAttribute('hidden')) blackoutEl.removeAttribute('hidden');
        else blackoutEl.setAttribute('hidden', '');
        return;
      }
      if (action === 'next') {
        event.preventDefault();
        advance();
      } else if (action === 'prev') {
        event.preventDefault();
        retreat();
      } else if (action === 'first') {
        event.preventDefault();
        prepareSlide(0, -1, false);
      } else if (action === 'last') {
        event.preventDefault();
        prepareSlide(slides.length - 1, 1, false);
      }
    }
  });

  // Swipe táctil en móvil dentro de Modo Presentación (dispara animaciones GSAP y pasos)
  let touchStartX = 0;
  let touchStartY = 0;
  document.addEventListener(
    'touchstart',
    (e) => {
      if (mode !== 'presentacion' || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true },
  );

  document.addEventListener(
    'touchend',
    (e) => {
      if (mode !== 'presentacion' || e.changedTouches.length !== 1) return;
      const dir = resolveSwipeDirection(
        touchStartX,
        touchStartY,
        e.changedTouches[0].clientX,
        e.changedTouches[0].clientY,
      );
      if (dir === 1) advance();
      else if (dir === -1) retreat();
    },
    { passive: true },
  );

  // Estado inicial: Vista Plana vertical sin animaciones
  applyTheme(initialTheme);
  document.body.setAttribute('data-mode', 'plano');
  neuralBg?.setActive(false);
  syncChrome();
}

initKeynote();
