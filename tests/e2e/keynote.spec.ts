import { expect, test } from '@playwright/test';

test.describe('Charla Feria Expotech UEB 2026 · GDG Santa Cruz', () => {
  test('arranca en vista plana, entra a presentación full-screen GSAP con pasos, clicker, ERP, Versus y tour UEB', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Prueba de escritorio');
    await page.goto('/');

    // Vista plana por defecto
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
    await expect(page.locator('[data-neural-canvas]')).toBeVisible();

    // Inicia modo presentación
    await page.locator('.barra [data-start-presentation]').click();
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'presentacion');

    const box = await page.locator('.k-slide.is-active').boundingBox();
    expect(box?.width ?? 0).toBeGreaterThanOrEqual(1360);

    // Slide 2 (Quién soy con logos DevBro + Drinks on Chain)
    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-2')).toHaveClass(/is-active/);
    await expect(page.locator('#slide-2 .brand-thumb')).toHaveCount(2);

    // Slide 3 (Parental Advisory full-screen puro, sin texto extra)
    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-3')).toHaveClass(/is-active/);
    await expect(page.locator('#slide-3 .pa-plate--giant')).toBeVisible();
    await expect(page.locator('#slide-3 .k-title')).toHaveCount(0);

    // Slide 14 (Caso ERP antes vs hoy)
    await page.keyboard.press('o');
    await page.locator('[data-jump-index="13"]').click();
    await expect(page.locator('#slide-14')).toHaveClass(/is-active/);
    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-14 [data-step="1"]')).toHaveAttribute('data-revealed', 'true');

    // Slide 22 (Tour de las 8 fotos UEB)
    await page.keyboard.press('o');
    await page.locator('[data-jump-index="21"]').click();
    await expect(page.locator('#slide-22')).toHaveClass(/is-active/);
    await expect(page.locator('#slide-22 [data-tour-frame="0"]')).toHaveClass(/is-shown/);
    await page.keyboard.press('PageDown');
    await expect(page.locator('#slide-22 [data-tour-frame="1"]')).toHaveClass(/is-shown/);

    // Sale a vista plana con Esc
    await page.keyboard.press('Escape');
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
  });

  test('en móvil abre en vista plana vertical sin overflow y soporta modo presentación', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Prueba de móvil');
    await page.goto('/');

    await expect(page.locator('body')).toHaveAttribute('data-mode', 'plano');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2,
    );
    expect(overflow).toBe(false);

    await page.locator('.barra [data-start-presentation]').click();
    await expect(page.locator('body')).toHaveAttribute('data-mode', 'presentacion');
    await page.locator('[data-hud-next]').click();
    await expect(page.locator('#slide-2')).toHaveClass(/is-active/);
  });
});
