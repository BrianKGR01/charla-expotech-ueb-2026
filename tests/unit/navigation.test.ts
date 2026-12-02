import { describe, expect, it } from 'vitest';
import {
  clampIndex,
  computeProgress,
  mapKeyToAction,
  parseSlideHash,
  PHASES,
  resolvePhaseForSlide,
  resolveSwipeDirection,
} from '../../src/lib/navigation';
import { SLIDES, UEB_PHOTOS } from '../../src/data/talk';
import { generateQrSvg } from '../../src/lib/qr';

describe('keynote clicker, phases, swipe & navigation helpers', () => {
  it('mapea teclas de puntero/clicker y teclado correctamente', () => {
    expect(mapKeyToAction('PageDown')).toBe('next');
    expect(mapKeyToAction('ArrowRight')).toBe('next');
    expect(mapKeyToAction(' ')).toBe('next');
    expect(mapKeyToAction('PageUp')).toBe('prev');
    expect(mapKeyToAction('ArrowLeft')).toBe('prev');
    expect(mapKeyToAction('b')).toBe('blackout');
    expect(mapKeyToAction('.')).toBe('blackout');
    expect(mapKeyToAction('Escape')).toBe('exit');
    expect(mapKeyToAction('?')).toBe('help');
  });

  it('resuelve fases, hashes y límites de las 17 diapositivas', () => {
    expect(SLIDES).toHaveLength(17);
    expect(SLIDES[2].layout).toBe('parental');
    expect(UEB_PHOTOS).toHaveLength(8);
    expect(PHASES).toHaveLength(4);
    expect(resolvePhaseForSlide(0)).toBeNull();
    expect(resolvePhaseForSlide(5)).toBe(1);
    expect(resolvePhaseForSlide(8)).toBe(2);
    expect(resolvePhaseForSlide(11)).toBe(3);
    expect(resolvePhaseForSlide(14)).toBe(4);
    expect(parseSlideHash('#/3', SLIDES.length)).toBe(2);
    expect(clampIndex(-5, SLIDES.length)).toBe(0);
    expect(computeProgress(16, 17)).toBe(100);
  });

  it('detecta gestos swipe horizontales en móvil sin dispararse al scrollear vertical', () => {
    expect(resolveSwipeDirection(260, 400, 140, 410)).toBe(1);
    expect(resolveSwipeDirection(100, 400, 220, 395)).toBe(-1);
    expect(resolveSwipeDirection(200, 200, 220, 420)).toBe(0);
  });

  it('genera SVG QR válido para GDG Santa Cruz Linktree', async () => {
    const svg = await generateQrSvg('https://linktr.ee/GDG.SantaCruz');
    expect(svg).toContain('<svg');
    expect(svg).toContain('</svg>');
  });
});
