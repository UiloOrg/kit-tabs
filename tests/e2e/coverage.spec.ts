import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('tabs：键盘导航与禁用项跳过', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const tabs = page.locator('#app').getByRole('tab');
  await expect(tabs).toHaveCount(4);
  await expect(tabs.nth(3)).toBeDisabled();
  await expect(tabs.nth(3)).toHaveAttribute('aria-disabled', 'true');
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');

  await tabs.nth(0).focus();
  await page.keyboard.press('a');
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#app .u-tabs__panel[data-uilo-tab-panel="settings"]')).toContainText(
    '设置面板',
  );
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'false');
  await captureStep(page, testInfo, '02-keyboard', {
    selector: '#app .u-tabs',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('tabs：滚动联动、外部面板定位、实例访问与卸载', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/?coverage=1');

  const section = page.locator('#tabs-coverage');
  const tabs = section.getByRole('tab');
  const events = section.locator('.coverage-tabs__events');
  await expect(tabs).toHaveCount(4);
  await expect(section.locator('.u-tabs')).toHaveAttribute(
    'style',
    /--u-tabs-sticky-offset:\s*8px/,
  );
  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
  await expect(events).toHaveText('');

  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(events).toContainText('change:usage');
  await expect(events).toContainText('scroll:usage');
  const usagePanel = section.locator('.coverage-tabs__section[data-uilo-tab-panel="usage"]');
  const usagePanelTop = await usagePanel.evaluate((element) =>
    Math.round(element.getBoundingClientRect().top),
  );
  expect(Math.abs(usagePanelTop - 8)).toBeLessThanOrEqual(2);

  await page.evaluate(() => {
    const panel = document.querySelector(
      '#tabs-coverage .coverage-tabs__section[data-uilo-tab-panel="api"]',
    );
    if (!panel) throw new Error('缺少 api 外部面板');
    window.scrollTo(0, panel.getBoundingClientRect().top + window.scrollY);
  });
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(events).toContainText('change:api');
  await expect(events).toContainText('scroll:api');
  await section.locator('.u-tabs').scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '03-scrollspy', {
    selector: '#tabs-coverage .u-tabs',
    kind: 'after',
  });

  await section.locator('#tabs-read-exposed').click();
  await expect(section.locator('.coverage-tabs__exposed')).toContainText('u-tabs');
  await expect(section.locator('.coverage-tabs__exposed')).toContainText('|sticky');

  await section.locator('#tabs-toggle-mounted').click();
  await expect(section.locator('.u-tabs')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('tabs：show-all 展开与收起', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const overflow = page.locator('#overflow');
  const tabsRoot = overflow.locator('.u-tabs');
  const toggle = overflow.locator('.u-tabs__show-all');
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(tabsRoot).not.toHaveClass(/u-tabs--expanded/);

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(tabsRoot).toHaveClass(/u-tabs--expanded/);
  await expect(toggle).toBeVisible();
  await overflow.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '04-show-all', {
    selector: '#overflow .u-tabs',
    kind: 'after',
  });

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(tabsRoot).not.toHaveClass(/u-tabs--expanded/);
  await expect(toggle).toBeVisible();
  expect(errors).toEqual([]);
});
