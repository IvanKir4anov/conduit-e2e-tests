import { expect, test } from '@playwright/test';

test('publication status becomes visible', async ({ page }, testInfo) => {
  // The pending state on attempt zero is deliberate and makes the demo repeatable.
  const status = testInfo.retry === 0 ? 'Pending' : 'Published';
  await page.setContent(`<p role="status">${status}</p>`);

  await expect(page.getByRole('status')).toHaveText('Published', { timeout: 750 });
});
