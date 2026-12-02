export type AccentColor = 'blue' | 'red' | 'yellow' | 'green';

export type ClickerAction = 'next' | 'prev' | 'first' | 'last' | 'blackout' | 'exit' | 'fullscreen' | 'overview' | 'theme' | null;

/**
 * Mapea teclas de teclado y punteros/clickers de presentación (Logitech, Kensington, etc.).
 */
export function mapKeyToAction(key: string): ClickerAction {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
    case 'PageDown':
    case ' ':
    case 'Enter':
      return 'next';
    case 'ArrowLeft':
    case 'ArrowUp':
    case 'PageUp':
    case 'Backspace':
      return 'prev';
    case 'Home':
      return 'first';
    case 'End':
      return 'last';
    case 'b':
    case 'B':
    case '.':
      return 'blackout';
    case 'Escape':
      return 'exit';
    case 'f':
    case 'F':
      return 'fullscreen';
    case 'o':
    case 'O':
      return 'overview';
    case 't':
    case 'T':
      return 'theme';
    default:
      return null;
  }
}

/**
 * Resuelve índice 0-based a partir de hash `#/3` o `#slide-3`.
 */
export function parseSlideHash(hash: string, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  const match = hash.match(/(\d+)/);
  if (!match) return 0;
  const num = Number.parseInt(match[1], 10);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(totalSlides - 1, num - 1));
}

export function clampIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, index));
}

/**
 * Determina dirección de navegación por gesto swipe horizontal en móvil.
 * Retorna +1 (siguiente), -1 (anterior) o 0 (no supera umbral).
 */
export function resolveSwipeDirection(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  thresholdPx = 48,
): -1 | 0 | 1 {
  const dx = endX - startX;
  const dy = endY - startY;
  if (Math.abs(dx) < thresholdPx) return 0;
  if (Math.abs(dy) > Math.abs(dx) * 0.85) return 0;
  return dx < 0 ? 1 : -1;
}

export function computeProgress(index: number, totalSlides: number): number {
  if (totalSlides <= 1) return 100;
  return Math.round(((clampIndex(index, totalSlides) + 1) / totalSlides) * 100);
}
