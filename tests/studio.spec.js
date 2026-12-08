import { expect, test } from '@playwright/test';
import { extractText } from 'unpdf';

test('a visitor can enter the studio, scroll to the CV and open the GTA paper', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.getByRole('button', { name: 'Exit studio' })).toBeVisible({ timeout: 25_000 });

  const title = 'Straight Outta Los Santos';
  const project = page.getByRole('listitem').filter({
    has: page.getByRole('heading', { name: title, exact: true }),
  });
  const paper = project.getByRole('link', { name: /Read paper/ });
  await expect(paper).not.toBeInViewport();
  const { width, height } = page.viewportSize();
  await page.mouse.move(width / 2, height / 2);
  await expect(async () => {
    const bounds = await paper.boundingBox();
    await page.mouse.wheel(0, bounds.y - height / 2);
    await expect(paper).toBeInViewport({ timeout: 2_000 });
  }).toPass({ timeout: 20_000 });

  const [tab] = await Promise.all([page.waitForEvent('popup'), paper.click()]);
  await tab.waitForURL(/^https?:\/\//);
  // Chromium exposes the viewer HTML to Playwright. Read the PDF at the URL the visitor opened.
  const pdf = await page.request.get(tab.url());
  await expect(pdf).toBeOK();
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  const { text } = await extractText(new Uint8Array(await pdf.body()), { pages: [1], mergePages: true });
  expect(text).toContain(title);
});

test('a visitor can open the CV directly from the welcome screen and jump via chapters', async ({ page }) => {
  const warnings = [];
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
    if (msg.type() === 'warning') warnings.push(msg.text());
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Read CV' }).click();
  await expect(page.getByRole('heading', { name: 'Full-stack engineer' })).toBeInViewport();
  await expect(page.getByRole('link', { name: 'Download CV (PDF)' })).toBeInViewport();
  await page.getByRole('button', { name: 'Back' }).click();

  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.getByRole('button', { name: 'Exit studio' })).toBeVisible({ timeout: 25_000 });
  const region = page.getByRole('region', { name: 'Interactive 3D studio journey' });
  await expect(region).not.toHaveAttribute('data-focus-ring', 'true');

  await page.getByRole('button', { name: /CV/ }).click();
  await expect(page.getByRole('heading', { name: 'Full-stack engineer' })).toBeInViewport({ timeout: 10_000 });

  expect(errors).toEqual([]);
  expect(warnings.filter((w) => w.includes('preloaded'))).toEqual([]);
});

test('bookmark preview frames CV above the fold and never overscrolls off screen on desktop or mobile', async ({ browser }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto('/?preview=bookmark');
    const heading = page.getByRole('heading', { name: 'Full-stack engineer' });
    const download = page.getByRole('link', { name: 'Download CV (PDF)' });
    const region = page.getByRole('region', { name: 'Interactive 3D studio journey' });
    await expect(region).not.toHaveAttribute('aria-busy', 'true', { timeout: 10_000 });
    await expect(region).not.toHaveAttribute('data-focus-ring', 'true');
    await expect(heading).toBeVisible();
    await expect(heading).toBeInViewport();
    await expect(download).toBeInViewport();

    // Scroll to the very bottom of the journey container and verify the CV sheet stays anchored.
    await region.evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });
    await page.waitForTimeout(800);
    const sheetBox = await page.locator('#folio').boundingBox();
    expect(sheetBox).not.toBeNull();
    expect(sheetBox.y + sheetBox.height).toBeGreaterThanOrEqual(viewport.height - 2);
    await expect(page.getByRole('button', { name: 'Back to studio' })).toBeInViewport();

    const favicon = await page.request.get('/favicon.ico');
    expect(favicon.status()).toBe(200);
    await context.close();
  }
});
