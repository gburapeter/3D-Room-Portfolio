import { expect, test } from '@playwright/test';
import { extractText } from 'unpdf';

test('a visitor can enter the studio, scroll to the CV and open the GTA paper', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.getByRole('button', { name: 'Exit studio' })).toBeVisible({ timeout: 25_000 });

  const title = 'Straight Outta Los Santos';
  const paper = page.getByRole('link', { name: /Read paper.*Straight Outta Los Santos/ });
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
  const { text } = await extractText(new Uint8Array(await pdf.body()), { pages: [1], mergePages: true });
  expect(text).toContain(title);
});

test('closing the welcome CV returns keyboard focus to Read CV', async ({ page }) => {
  await page.goto('/');
  const readCv = page.getByRole('button', { name: 'Read CV', exact: true });
  await readCv.press('Enter');
  await expect(page.getByRole('link', { name: 'Download CV (PDF)' })).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(readCv).toBeFocused();
});

test('keyboard visitors can navigate chapters and skip straight to a silent CV', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  const chapters = page.getByRole('list', { name: 'Current studio section' });
  await chapters.getByRole('button', { name: /Studio/ }).press('Enter');
  await page.keyboard.press('Tab');
  await expect(chapters.getByRole('button', { name: /Vinyl/ })).toBeFocused();

  await chapters.getByRole('button', { name: /CV/ }).press('Enter');
  const download = page.getByRole('link', { name: 'Download CV (PDF)' });
  await expect(download).toBeInViewport();
  await page.keyboard.press('Tab');
  await expect(download).toBeFocused();
  expect(await page.locator('audio').evaluate(audio => audio.played.length)).toBe(0);
});

test('the bookmark opens without input and the last CV action stays on screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/?preview=bookmark');
  const download = page.getByRole('link', { name: 'Download CV (PDF)' });
  await expect(download).toBeVisible({ timeout: 25_000 });
  await expect(download).toBeInViewport();

  await page.getByRole('region', { name: 'Interactive 3D studio journey' }).press('End');
  const back = page.getByRole('button', { name: 'Back to studio' });
  await expect(back).toBeInViewport();
  await back.click();
  await expect(page.getByRole('button', { name: 'Exit studio' })).toBeVisible();
});
