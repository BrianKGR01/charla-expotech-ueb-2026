import { expect, test } from '@playwright/test';

test.describe('Charla Feria Expotech UEB 2026 · GDG Santa Cruz', () => {
  test('arranca en vista plana, entra a presentación full-screen GSAP y soporta clicker/puntero', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Prueba de escritorio');
    await page.goto('/');

    // Vista plana por defecto (sin animaciones)
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
    await expect(page.getByRole('heading', { name: 'El nuevo estándar de la ingeniería' })).toBeVisible();

    // Inicia modo presentación
    await page.locator('.flat-bar [data-start-presentation]').click();
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'presentacion');

    // Slide activa ocupa el 100% del viewport
    const box = await page.locator('.k-slide.is-active').boundingBox();
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(1360);

    // Avanza con puntero (PageDown) a Slide 2 (Quién soy) y Slide 3 (Parental Advisory)
    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-2')).toHaveClass(/is-active/);

    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-3')).toHaveClass(/is-active/);
    await expect(page.locator('#slide-3 .pa-plate')).toBeVisible();

    // Prueba pausa de puntero (tecla B -> pantalla negra) y retorno
    await page.keyboard.press('b');
    await expect(page.locator('[data-blackout]')).toBeVisible();
    await page.keyboard.press('b');
    await expect(page.locator('[data-blackout]')).toBeHidden();

    // Salta a la galería UEB (Slide 15) y verifica las 8 fotos
    await page.keyboard.press('o');
    await page.locator('[data-jump-index="14"]').click();
    await expect(page.locator('#slide-15')).toHaveClass(/is-active/);
    await expect(page.locator('#slide-15 .ueb-photo-tile')).toHaveCount(8);

    // Sale a vista plana con Esc
    await page.keyboard.press('Escape');
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
  });

  test('en móvil abre en vista plana vertical sin overflow y soporta modo presentación con cambio de tema', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Prueba de móvil');
    await page.goto('/');

    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
    await page.locator('.flat-bar [data-toggle-theme]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2,
    );
    expect(overflow).toBe(false);

    // Entrar a presentación desde móvil
    await page.locator('.flat-bar [data-start-presentation]').click();
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'presentacion');
    await page.locator('[data-hud-next]').click();
    await expect(page.locator('#slide-2')).toHaveClass(/is-active/);
  });
});
