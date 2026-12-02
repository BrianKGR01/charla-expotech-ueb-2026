import gsap from 'gsap';
import {
  clampIndex,
  computeProgress,
  mapKeyToAction,
  parseSlideHash,
  resolveSwipeDirection,
} from '@/lib/navigation';

function initKeynote() {
  const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
  if (!slides.length) return;

  const progressRail = document.querySelector<HTMLElement>('[data-progress-rail]');
  const hudCount = document.querySelector<HTMLElement>('[data-hud-count]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-hud-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-hud-next]');
  const blackoutEl = document.querySelector<HTMLElement>('[data-blackout]');
  const indexModal = document.querySelector<HTMLElement>('[data-index-modal]');
  const lightboxModal = document.querySelector<HTMLElement>('[data-lightbox-modal]');
  const lightboxImg = document.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const lightboxCaption = document.querySelector<HTMLElement>('[data-lightbox-caption]');

  let mode: 'plano' | 'presentacion' = 'plano';
  let currentIndex = parseSlideHash(window.location.hash, slides.length);
  let activeTimeline: gsap.core.Timeline | null = null;
  let orbitTween: gsap.core.Tween | null = null;
  let requestedNativeFullscreen = false;

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tema claro / oscuro
  const savedTheme = localStorage.getItem('ueb-keynote-theme');
  const initialTheme: 'light' | 'dark' = savedTheme === 'dark' ? 'dark' : 'light';

  function applyTheme(theme: 'light' | 'dark') {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ueb-keynote-theme', theme);
    document.querySelectorAll<HTMLElement>('[data-toggle-theme]').forEach((btn) => {
      btn.textContent = theme === 'dark' ? '☀️ Claro' : '🌙 Oscuro';
    });
  }

  function clearAllAnimations() {
    activeTimeline?.kill();
    activeTimeline = null;
    orbitTween?.kill();
    orbitTween = null;
    gsap.set(slides, { clearProps: 'all' });
    gsap.set('[data-anim]', { clearProps: 'all' });
  }

  function syncA11yAndHud() {
    const activeSlide = slides[currentIndex];
    const accent = activeSlide?.dataset.accent ?? 'blue';
    document.documentElement.setAttribute('data-accent', accent);

    slides.forEach((slide, idx) => {
      const isCurrent = idx === currentIndex;
      slide.classList.toggle('is-active', isCurrent);
      const hidden = mode === 'presentacion' && !isCurrent;
      slide.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      slide.inert = hidden;
    });

    if (hudCount) {
      hudCount.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }
    if (progressRail) {
      progressRail.style.width = `${computeProgress(currentIndex, slides.length)}%`;
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;

    document.querySelectorAll<HTMLElement>('[data-jump-index]').forEach((btn) => {
      btn.classList.toggle('is-current', Number(btn.dataset.jumpIndex) === currentIndex);
    });
  }

  function animateActiveSlide(direction: -1 | 0 | 1) {
    if (mode !== 'presentacion' || prefersReducedMotion()) return;

    const slideEl = slides[currentIndex];
    if (!slideEl) return;

    activeTimeline?.kill();
    orbitTween?.kill();
    orbitTween = null;

    const animTargets = slideEl.querySelectorAll<HTMLElement>('[data-anim]');
    gsap.set(animTargets, { clearProps: 'all' });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    activeTimeline = tl;

    // Entrada general direccional
    if (direction !== 0) {
      tl.fromTo(
        slideEl,
        { opacity: 0, x: direction * 44 },
        { opacity: 1, x: 0, duration: 0.36, clearProps: 'transform' },
        0,
      );
    } else {
      tl.fromTo(slideEl, { opacity: 0 }, { opacity: 1, duration: 0.32 }, 0);
    }

    const fadeDown = slideEl.querySelectorAll('[data-anim="fade-down"]');
    if (fadeDown.length) {
      tl.from(fadeDown, { y: -16, opacity: 0, duration: 0.35 }, 0.05);
    }

    const titles = slideEl.querySelectorAll('[data-anim="title-reveal"]');
    if (titles.length) {
      tl.from(titles, { y: 32, opacity: 0, duration: 0.52 }, 0.08);
    }

    const lineGrow = slideEl.querySelectorAll('[data-anim="line-grow"]');
    if (lineGrow.length) {
      tl.from(lineGrow, { scaleX: 0, duration: 0.55, ease: 'power2.out' }, 0.14);
    }

    const stamp = slideEl.querySelectorAll('[data-anim="stamp-slam"]');
    if (stamp.length) {
      tl.fromTo(
        stamp,
        { scale: 2.15, opacity: 0, rotation: -12 },
        { scale: 1, opacity: 1, rotation: -2, duration: 0.55, ease: 'back.out(1.75)' },
        0.1,
      );
    }

    const fadeUp = slideEl.querySelectorAll('[data-anim="fade-up"]');
    if (fadeUp.length) {
      tl.from(fadeUp, { y: 22, opacity: 0, duration: 0.44, stagger: 0.07 }, 0.18);
    }

    const staggerItems = slideEl.querySelectorAll('[data-anim="stagger-item"]');
    if (staggerItems.length) {
      tl.from(staggerItems, { y: 26, opacity: 0, duration: 0.45, stagger: 0.09 }, 0.22);
    }

    const photoPop = slideEl.querySelectorAll('[data-anim="photo-pop"]');
    if (photoPop.length) {
      tl.from(
        photoPop,
        { scale: 0.88, y: 20, opacity: 0, duration: 0.42, stagger: 0.055, ease: 'power2.out' },
        0.18,
      );
    }

    const orbits = slideEl.querySelectorAll('[data-anim="orbit"]');
    if (orbits.length) {
      orbitTween = gsap.to(orbits, {
        y: 'random(-14, 14)',
        x: 'random(-10, 10)',
        rotation: 'random(-8, 8)',
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });
    }
  }

  function goToSlide(targetIndex: number, direction: -1 | 0 | 1 = 0) {
    const nextIdx = clampIndex(targetIndex, slides.length);
    if (nextIdx === currentIndex && direction !== 0) return;
    currentIndex = nextIdx;
    syncA11yAndHud();
    history.replaceState(null, '', `#/${currentIndex + 1}`);

    if (mode === 'presentacion') {
      slides[currentIndex].scrollTop = 0;
      animateActiveSlide(direction);
    } else {
      slides[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function enterPresentation(startIdx?: number) {
    mode = 'presentacion';
    if (typeof startIdx === 'number') {
      currentIndex = clampIndex(startIdx, slides.length);
    }
    document.body.setAttribute('data-mode', 'presentacion');
    syncA11yAndHud();
    history.replaceState(null, '', `#/${currentIndex + 1}`);
    animateActiveSlide(0);

    // Intenta fullscreen nativo en escritorio (si el navegador lo permite)
    if (window.innerWidth > 820 && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      try {
        requestedNativeFullscreen = true;
        await document.documentElement.requestFullscreen();
      } catch {
        requestedNativeFullscreen = false;
      }
    }
  }

  async function exitPresentation() {
    if (mode !== 'presentacion') return;
    mode = 'plano';
    blackoutEl?.setAttribute('hidden', '');
    clearAllAnimations();
    document.body.setAttribute('data-mode', 'plano');
    syncA11yAndHud();

    if (document.fullscreenElement && document.exitFullscreen) {
      try {
        await document.exitFullscreen();
      } catch {
        // ignore
      }
    }
    requestedNativeFullscreen = false;
    slides[currentIndex]?.scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  function toggleOverview(force?: boolean) {
    if (!indexModal) return;
    const isHidden = indexModal.hasAttribute('hidden');
    const show = force !== undefined ? force : isHidden;
    if (show) indexModal.removeAttribute('hidden');
    else indexModal.setAttribute('hidden', '');
  }

  function closeLightbox() {
    lightboxModal?.setAttribute('hidden', '');
  }

  // Botones UI
  document.querySelectorAll('[data-start-presentation]').forEach((btn) => {
    btn.addEventListener('click', () => enterPresentation(currentIndex));
  });

  document.querySelector('[data-exit-presentation]')?.addEventListener('click', exitPresentation);
  prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1, -1));
  nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1, 1));

  document.querySelectorAll('[data-toggle-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });

  document.querySelectorAll('[data-open-index]').forEach((btn) => {
    btn.addEventListener('click', () => toggleOverview());
  });
  document.querySelector('[data-close-index]')?.addEventListener('click', () => toggleOverview(false));

  document.querySelectorAll<HTMLElement>('[data-jump-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.jumpIndex ?? 0);
      toggleOverview(false);
      goToSlide(idx, idx > currentIndex ? 1 : -1);
    });
  });

  // Lightbox para las 8 fotos reales de la UEB
  document.querySelectorAll<HTMLElement>('[data-lightbox-open]').forEach((tile) => {
    tile.addEventListener('click', () => {
      const img = tile.querySelector('img');
      if (img && lightboxImg && lightboxModal) {
        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt;
        if (lightboxCaption) lightboxCaption.textContent = tile.dataset.lightboxCaption ?? img.alt;
        lightboxModal.removeAttribute('hidden');
      }
    });
  });

  document.querySelector('[data-close-lightbox]')?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  blackoutEl?.addEventListener('click', () => blackoutEl.setAttribute('hidden', ''));

  // Salida limpia cuando el usuario presiona Esc en fullscreen nativo
  document.addEventListener('fullscreenchange', () => {
    if (requestedNativeFullscreen && !document.fullscreenElement && mode === 'presentacion') {
      requestedNativeFullscreen = false;
      exitPresentation();
    }
  });

  // Teclado y puntero / clicker
  document.addEventListener('keydown', (event) => {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    const action = mapKeyToAction(event.key);
    if (!action) return;

    if (action === 'theme') {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      return;
    }

    if (action === 'overview') {
      toggleOverview();
      return;
    }

    if (action === 'exit') {
      if (lightboxModal && !lightboxModal.hasAttribute('hidden')) {
        closeLightbox();
        return;
      }
      if (blackoutEl && !blackoutEl.hasAttribute('hidden')) {
        blackoutEl.setAttribute('hidden', '');
        return;
      }
      if (indexModal && !indexModal.hasAttribute('hidden')) {
        toggleOverview(false);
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

    // Navegación con flechas y puntero/clicker (activa en Modo Presentación)
    if (mode === 'presentacion') {
      if (action === 'blackout' && blackoutEl) {
        event.preventDefault();
        if (blackoutEl.hasAttribute('hidden')) blackoutEl.removeAttribute('hidden');
        else blackoutEl.setAttribute('hidden', '');
        return;
      }
      if (action === 'next') {
        event.preventDefault();
        goToSlide(currentIndex + 1, 1);
      } else if (action === 'prev') {
        event.preventDefault();
        goToSlide(currentIndex - 1, -1);
      } else if (action === 'first') {
        event.preventDefault();
        goToSlide(0, -1);
      } else if (action === 'last') {
        event.preventDefault();
        goToSlide(slides.length - 1, 1);
      }
    }
  });

  // Swipe táctil en mobile dentro de Modo Presentación (dispara animaciones GSAP)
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
      if (dir !== 0) {
        goToSlide(currentIndex + dir, dir);
      }
    },
    { passive: true },
  );

  // Estado inicial: Vista Plana vertical sin animaciones
  applyTheme(initialTheme);
  document.body.setAttribute('data-mode', 'plano');
  syncA11yAndHud();
}

initKeynote();
