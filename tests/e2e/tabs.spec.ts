import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('tabs：示例渲染与高级能力', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const advanced = page.locator('#advanced .u-tabs');
  await expect(advanced).toHaveClass(/u-tabs--card/);
  await expect(advanced).toHaveClass(/u-tabs--centered/);
  await expect(advanced).toHaveAttribute('style', /--u-tabs-gap: (20px|calc\(20)/);
  await expect(advanced.locator('.u-tabs__actions')).toHaveText('帮助');
  const tabs = advanced.getByRole('tab');
  await expect(tabs).toHaveCount(4);
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await captureStep(page, testInfo, '02-keyboard');

  await expect(page.locator('#overflow .u-tabs__show-all')).toBeVisible();
  await captureStep(page, testInfo, '03-result');
  expect(errors).toEqual([]);
});
