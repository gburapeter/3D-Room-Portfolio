import { expect, test } from '@playwright/test';

test('a visitor can enter the studio, scroll to the CV and open the GTA paper', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Enter the studio' }).click();
  await expect(page.getByRole('button', { name: 'Exit studio' })).toBeVisible({ timeout: 25_000 });

  const paper = page.getByRole('link', { name: /Read Straight Outta Los Santos/ });
  await expect(paper).not.toBeInViewport();
  const { width, height } = page.viewportSize();
  await page.mouse.move(width / 2, height / 2);
  await expect(async () => {
    const bounds = await paper.boundingBox();
    await page.mouse.wheel(0, bounds.y - height / 2);
    await expect(paper).toBeInViewport({ timeout: 2_000 });
  }).toPass({ timeout: 20_000 });

  const [tab] = await Promise.all([page.waitForEvent('popup'), paper.click()]);
  await expect(tab).toHaveURL(/\/straight-outta-los-santos\.pdf$/);
  const pdf = await page.request.get(tab.url());
  expect(pdf.ok()).toBe(true);
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
});
