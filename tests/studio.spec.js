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
