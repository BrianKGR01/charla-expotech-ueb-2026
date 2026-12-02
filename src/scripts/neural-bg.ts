/**
 * Red neuronal ambiental sutil que reacciona al cursor y cambia de color
 * según el acento activo de la diapositiva. Inspirada en la identidad GDG Santa Cruz.
 */
interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export interface NeuralBackground {
  refreshColors(): void;
  setActive(active: boolean): void;
}

export function initNeuralBackground(canvas: HTMLCanvasElement): NeuralBackground {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return { refreshColors() {}, setActive() {} };

  const isSmall = window.matchMedia('(max-width: 820px)').matches;
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maxDpr = isSmall ? 1 : 1.5;
  const frameInterval = 1000 / 30;

  let width = 0;
  let height = 0;
  let nodes: NodePoint[] = [];
  let nodeColor = '#1a73e8';
  let lineColor = '#9aa0a6';
  let pointer: { x: number; y: number } | null = null;
  let lastTs = 0;
  let running = false;
  let enabled = true;

  function resolveCssColor(varName: string, fallback: string): string {
    const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    return val || fallback;
  }

  function refreshColors() {
    nodeColor = resolveCssColor('--accent-vivid', '#4285f4');
    lineColor = resolveCssColor('--border-strong', '#9aa0a6');
    if (!running) draw();
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(16, Math.min(isSmall ? 26 : 58, Math.round((width * height) / (isSmall ? 30000 : 25000))));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 16,
      r: 1.3 + Math.random() * 1.5,
    }));
    draw();
  }

  function update(dt: number) {
    for (const n of nodes) {
      n.x += n.vx * dt;
      n.y += n.vy * dt;
      if (n.x < -20) n.x = width + 20;
      else if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20;
      else if (n.y > height + 20) n.y = -20;

      if (pointer) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 24000 && d2 > 1) {
          const force = (1 - d2 / 24000) * 7 * dt;
          n.x += dx * force * 0.06;
          n.y += dy * force * 0.06;
        }
      }
    }
  }

  function draw() {
    ctx!.clearRect(0, 0, width, height);
    const maxDist = Math.min(width, height) * (isSmall ? 0.28 : 0.2);
    const maxDist2 = maxDist * maxDist;

    ctx!.lineWidth = 1;
    ctx!.strokeStyle = lineColor;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i]!;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j]!;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxDist2) {
          ctx!.globalAlpha = (1 - d2 / maxDist2) * 0.42;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
      }
    }

    if (pointer) {
      ctx!.strokeStyle = nodeColor;
      for (const n of nodes) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 28000) {
          ctx!.globalAlpha = (1 - d2 / 28000) * 0.65;
          ctx!.beginPath();
          ctx!.moveTo(n.x, n.y);
          ctx!.lineTo(pointer.x, pointer.y);
          ctx!.stroke();
        }
      }
    }

    ctx!.globalAlpha = 0.85;
    ctx!.fillStyle = nodeColor;
    for (const n of nodes) {
      ctx!.beginPath();
      ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx!.fill();
    }
    ctx!.globalAlpha = 1;
  }

  function loop(ts: number) {
    if (!running) return;
    requestAnimationFrame(loop);
    if (ts - lastTs < frameInterval) return;
    const dt = Math.min((ts - lastTs) / 1000, 0.1);
    lastTs = ts;
    update(dt);
    draw();
  }

  function start() {
    if (running || !enabled || reducedMotion() || document.hidden) return;
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointer = { x: e.clientX, y: e.clientY };
    },
    { passive: true },
  );
  window.addEventListener('pointerleave', () => {
    pointer = null;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  refreshColors();

  return {
    refreshColors,
    setActive(active: boolean) {
      enabled = active;
      if (active) start();
      else {
        stop();
        draw();
      }
    },
  };
}
