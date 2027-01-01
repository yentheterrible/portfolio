import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { screenshots, email, discord } from '../src/data';
import { workloads } from '../src/benchmarks';

const widths = [
  320, 360, 375, 390, 393, 402, 414, 430, 480, 600, 650, 768, 820, 850, 1024,
  1280, 1363, 1366, 1440, 1536, 1920, 2560,
];

async function audit(page: Page) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual(
    [],
  );
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
});

test('layout and resources across breakpoints', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type()))
      errors.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  page.on('requestfailed', (request) => errors.push(request.url()));
  await page.reload({ waitUntil: 'networkidle' });
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const issues = await page.evaluate(() => {
      const title = document.querySelector('h1')!;
      const items = [
        ...document.querySelectorAll(
          'body,h1,h2,h3,p,.actions,.feature,.benchmark,.contact-list,nav',
        ),
      ];
      const results = items
        .filter((n) => n.scrollWidth > n.clientWidth + 1)
        .map((n) => n.className || n.nodeName);
      if (
        title.offsetHeight >
        parseFloat(getComputedStyle(title).lineHeight) + 1
      )
        results.push('headline wrap');
      return results;
    });
    expect(issues, 'viewport ' + width).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('keyboard navigation, anchors and mobile dismissal', async ({ page }) => {
  const key = (value: string) => page.keyboard.press(value);
  await key('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await key('Enter');
  await expect(page.locator('main')).toBeFocused();
  for (const width of [1363, 390]) {
    await page.setViewportSize({ width, height: 820 });
    const menu = page.locator('.menu');
    if (width === 390) {
      await menu.focus();
      await key('Enter');
      await expect(page.locator('nav a').first()).toBeFocused();
      await key('Escape');
      await expect(menu).toBeFocused();
      await menu.click();
      await page.mouse.click(10, 425);
      await expect(menu).toHaveAttribute('aria-expanded', 'false');
    }
    for (const link of await page.locator('nav a').all()) {
      if (width === 390) await menu.click();
      const id = await link.getAttribute('href');
      await link.click();
      await expect(page.locator(id!)).toBeInViewport();
      await expect(link).toHaveAttribute('aria-current', 'location');
      expect((await page.locator(id!).boundingBox())!.y).toBeGreaterThanOrEqual(
        64,
      );
    }
    await page.getByText('Back to top').click();
    await expect(page.locator('h1')).toBeInViewport();
    await page.getByText('View projects').click();
    await expect(page.locator('#projects h2')).toBeInViewport();
    await page.locator('.wordmark').click();
    await expect(page.locator('h1')).toBeInViewport();
  }
});

test('gallery cycles, enlarges and restores focus', async ({ page }) => {
  const preview = page.locator('.preview');
  const viewer = page.getByRole('dialog');
  await page.getByRole('button', { name: 'Previous screenshot' }).click();
  await expect(preview).toHaveAccessibleName(/Axiom/);
  await page.getByRole('button', { name: 'Next screenshot' }).click();
  await preview.focus();
  await page.keyboard.press('Enter');
  await expect(viewer).toBeVisible();
  for (const shot of screenshots) {
    await expect(viewer.getByAltText(shot.alt)).toBeVisible();
    await viewer.locator('img').evaluate((el: HTMLImageElement) => el.decode());
    await page.keyboard.press('ArrowRight');
  }
  await page.keyboard.press('ArrowLeft');
  await viewer.getByLabel('Next screenshot').click();
  await viewer.getByLabel('Zoom in').click();
  await viewer.getByLabel('Fit screenshot').click();
  await audit(page);
  await page.keyboard.press('Escape');
  await expect(preview).toBeFocused();
  await preview.click();
  await viewer.getByLabel('Close gallery').click();
  await expect(viewer).toBeHidden();
});

test('notes, workload values and accessibility', async ({ page }) => {
  await audit(page);
  for (const summary of await page.locator('summary').all()) {
    await summary.click();
    await expect(summary.locator('..').getByRole('link')).toBeVisible();
  }
  for (const { name, actor, locked } of workloads) {
    await page.getByRole('combobox').selectOption({ label: name });
    await expect(page.locator('.readings strong')).toHaveText(
      [actor, locked].map((v) =>
        v === null ? 'No result' : v.toLocaleString('en-US') + ' ns/op',
      ),
    );
  }
  await page.setViewportSize({ width: 320, height: 780 });
  await audit(page);
  await page.locator('.menu').click();
  await audit(page);
});

test('email, Discord and clipboard denial', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await expect(page.getByRole('link', { name: email })).toHaveAttribute(
    'href',
    'mailto:' + email,
  );
  for (const [label, value] of [
    ['email address', email],
    ['Discord username', discord],
  ]) {
    await page.getByLabel('Copy ' + label).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      value,
    );
  }
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined }),
  );
  for (const button of await page.locator('.contact-list button').all())
    await button.click();
  await expect(page.getByRole('status')).toHaveText([
    /Copy failed/,
    /Copy failed/,
  ]);
});

test('Havoc credits Yen and links the documented workflow', async ({
  page,
}) => {
  const project = page.getByRole('article', { name: 'Havoc' });
  await expect(project.getByRole('link', { name: 'By Yen' })).toHaveAttribute(
    'href',
    'https://github.com/yentheterrible',
  );
  await expect(project.getByRole('link', { name: 'Docs' })).toHaveAttribute(
    'href',
    'https://havocbot.pages.dev/docs/',
  );
  await expect(project.getByRole('listitem')).toHaveCount(3);
});
