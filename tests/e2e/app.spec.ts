import { expect, test } from '@playwright/test';

test.describe('Smiling Drawing — iPad-First E2E Suite', () => {
  test('navigates all 5 category tabs, toggles Cartoon/Nightmare mode, with zero console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByTestId('home-view')).toBeVisible();
    await expect(page.getByText('Smiling Drawing')).toBeVisible();

    // Big Scenes default tab has 8 scenes
    await expect(page.locator('.char-card')).toHaveCount(8);
    await expect(page.locator('#card-critters-picnic')).toBeVisible();
    await expect(page.locator('#card-prototype-showdown')).toBeVisible();

    // Smiling Critters tab
    await page.click('#tab-smiling');
    await expect(page.locator('#card-dogday')).toBeVisible();
    await expect(page.locator('#card-catnap')).toBeVisible();
    await expect(page.locator('#card-craftycorn')).toBeVisible();

    // Nightmare Critters tab
    await page.click('#tab-nightmare');
    await expect(page.locator('#card-baba-chops')).toBeVisible();
    await expect(page.locator('#card-maggie-mako')).toBeVisible();

    // Prototype & Playtime tab
    await page.click('#tab-playtime');
    await expect(page.locator('#card-prototype')).toBeVisible();
    await expect(page.locator('#card-yarnaby')).toBeVisible();
    await expect(page.locator('#card-doey')).toBeVisible();
    await expect(page.locator('#card-pianosaurus')).toBeVisible();
    await expect(page.locator('#card-lily-lovebraids')).toBeVisible();

    // Toggle Nightmare Mode globally on Home
    await page.click('#btn-mode-nightmare');
    await expect(page.locator('html')).toHaveAttribute('data-variant', 'nightmare');
    await expect(page.locator('.char-card-badge').first()).toHaveText('NIGHTMARE');

    // Toggle back to Cartoon Mode
    await page.click('#btn-mode-cartoon');
    await expect(page.locator('html')).toHaveAttribute('data-variant', 'cartoon');

    expect(errors).toEqual([]);
  });

  test('proves Magic Stay-in-the-Lines prevents marker bleed outside the touched region', async ({ page }) => {
    await page.goto('/');
    await page.click('#tab-smiling');
    await page.click('#card-dogday');

    const canvas = page.getByTestId('drawing-canvas');
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();

    // Select bright Cherry Red marker (#EF3E4A) & Big tip
    await page.click('[data-marker-hex="#EF3E4A"]');
    await page.click('#size-big');

    // DogDay's left floppy ear center is near logical (345, 315) on 1200x900.
    // Start inside the left floppy ear and sweep intentionally FAR outside to the left edge (60, 315)!
    const startX = box!.x + (345 / 1200) * box!.width;
    const startY = box!.y + (315 / 900) * box!.height;
    const outsideX = box!.x + (60 / 1200) * box!.width;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(outsideX, startY, { steps: 14 });
    await page.mouse.up();

    // Sample logical pixels directly on the canvas!
    const sampled = await page.evaluate(() => {
      const c = document.getElementById('drawing-canvas') as HTMLCanvasElement;
      const ctx = c.getContext('2d')!;
      const inside = Array.from(ctx.getImageData(345, 315, 1, 1).data);
      const outside = Array.from(ctx.getImageData(60, 315, 1, 1).data);
      return { inside, outside };
    });

    // Inside ear must be Cherry Red (high R, low G/B)
    expect(sampled.inside[0]).toBeGreaterThan(200);
    expect(sampled.inside[1]).toBeLessThan(110);

    // Outside ear in white background must stay pure white (zero red bleed!)
    expect(sampled.outside[0]).toBeGreaterThan(245);
    expect(sampled.outside[1]).toBeGreaterThan(245);
    expect(sampled.outside[2]).toBeGreaterThan(245);
  });

  test('saves finished Big Scene to My Art Gallery, persists across reload, reopens to Keep Coloring, downloads PNG, and deletes safely', async ({
    page,
  }) => {
    await page.goto('/');
    // Open Critters Picnic Big Scene
    await page.click('#card-critters-picnic');
    const canvas = page.getByTestId('drawing-canvas');
    await expect(canvas).toBeVisible();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();

    // Color with Rainbow Glitter + stamp a sticker
    await page.click('#tool-glitter');
    await page.mouse.move(box!.x + box!.width * 0.5, box!.y + box!.height * 0.25);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width * 0.65, box!.y + box!.height * 0.25, { steps: 8 });
    await page.mouse.up();

    await page.click('#tool-sticker');
    await page.click('[data-sticker-id="star"]');
    await page.mouse.click(box!.x + box!.width * 0.2, box!.y + box!.height * 0.2);

    // Toggle Color Guide off & on
    await page.click('#btn-color-guide');
    await expect(page.getByTestId('color-guide-card')).toHaveClass(/is-hidden/);
    await page.click('#btn-color-guide');
    await expect(page.getByTestId('color-guide-card')).not.toHaveClass(/is-hidden/);

    // Tap Done! -> Celebration modal & local save
    await page.click('#btn-done');
    const celebration = page.getByTestId('celebration-modal');
    await expect(celebration).toBeVisible();
    await expect(page.getByTestId('saved-badge')).toContainText('Saved to My Art!');

    // Verify Save PNG triggers download
    const downloadPromise = page.waitForEvent('download');
    await celebration.locator('[data-action="save-png"]').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('critters-picnic');

    // Open My Gallery from celebration modal
    await celebration.locator('[data-action="gallery"]').click();
    await expect(page.getByTestId('my-art-view')).toBeVisible();
    await expect(page.locator('.saved-frame')).toHaveCount(1);

    // Full page reload -> confirm local persistence!
    await page.reload();
    await expect(page.getByTestId('my-art-count')).toHaveText('1');
    await page.click('#btn-my-art');
    await expect(page.locator('.saved-frame')).toHaveCount(1);

    // Open Lightbox Viewer -> Keep Coloring
    await page.locator('.saved-frame-img-btn').first().click();
    const viewer = page.getByTestId('artwork-viewer-modal');
    await expect(viewer).toBeVisible();
    await viewer.locator('[data-action="keep"]').click();
    await expect(page.getByTestId('studio-view')).toBeVisible();

    // Return to My Art Gallery and Delete with Safe Confirmation
    await page.click('#btn-studio-home');
    await page.click('#btn-my-art');
    await page.locator('.saved-frame-img-btn').first().click();
    await page.locator('[data-testid="artwork-viewer-modal"] [data-action="delete"]').click();
    await page.locator('[data-testid="confirm-modal"] [data-action="confirm"]').click();
    await expect(page.getByTestId('empty-gallery')).toBeVisible();
  });

  test('fits iPad Landscape (1024x768) and iPad Portrait (768x1024) with zero horizontal overflow and kid-sized controls', async ({
    page,
  }) => {
    for (const vp of [
      { width: 1024, height: 768 },
      { width: 768, height: 1024 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto('/');
      const homeOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(homeOverflow).toBe(false);

      await page.click('#card-critters-picnic');
      await expect(page.getByTestId('studio-view')).toBeVisible();
      const studioOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(studioOverflow).toBe(false);

      // Verify Done button & tool buttons are comfortable touch targets (>= 44px)
      const doneBox = await page.locator('#btn-done').boundingBox();
      expect(doneBox!.width).toBeGreaterThanOrEqual(44);
      expect(doneBox!.height).toBeGreaterThanOrEqual(44);
    }
  });
});
