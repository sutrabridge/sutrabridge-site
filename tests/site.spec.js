import { expect, test, devices } from '@playwright/test';

test('desktop layout, hydration, public contact links and footer', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  // Fonts are not part of the app bundle. Keep external network out of UI tests.
  await page.route('https://fonts.googleapis.com/**', (route) => route.fulfill({ body: '', contentType: 'text/css' }));
  await page.goto('/#contact');
  for (const id of ['home', 'services', 'workflow-lab', 'industries', 'work', 'approach', 'about', 'contact', 'disclaimer']) {
    await expect(page.locator('#' + id)).toBeVisible();
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Connect your systems\./);
  const eyebrow = page.locator('.hero-eyebrow');
  await expect(eyebrow.locator('.hero-orbit-mark')).toBeVisible();
  await expect(eyebrow.locator('.hero-orbit-mark > i')).toHaveCount(3);
  await expect(eyebrow.locator('.pulse')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Real estate' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('link', { name: /Send a project enquiry/ })).toHaveAttribute(
    'href', 'https://docs.google.com/forms/d/e/1FAIpQLSdmw4dfK4VX4erhgnEmIRH2ndwWm-aszt6VPWojkjYUgDI2tA/viewform',
  );
  await expect(page.getByRole('link', { name: 'sutrabridge@gmail.com' })).toHaveAttribute('href', 'mailto:sutrabridge@gmail.com');
  await expect(page.getByRole('link', { name: /Message on WhatsApp/ })).toHaveAttribute('href', 'https://wa.me/917411923698');
  await expect(page.getByRole('heading', { name: 'A note about our work' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('orbit, section links and both sets of disclosures', async ({ page }) => {
  await page.goto('/');
  const orbit = page.getByRole('navigation', { name: 'SutraBridge service map' });
  const node = orbit.getByRole('link', { name: 'Finance', exact: true });
  await node.hover();
  await expect.poll(() => page.locator('.orbit-map').evaluate((element) => element.style.getPropertyValue('--pointer-x'))).not.toBe('');
  await node.click();
  await expect(page).toHaveURL(/#service-finance$/);
  const workflow = page.locator('#workflow-lab');
  await expect(workflow.locator('details[open]')).toHaveCount(1);
  await workflow.getByText('Reports take too long to prepare').click();
  await expect(workflow.locator('details[open]')).toHaveCount(1);
  await expect(workflow.locator('details[open]')).toContainText('Use your existing ERP exports');
  const demos = page.locator('#workflow-demo');
  await demos.getByText('Which projects are over budget?').click();
  await expect(demos.getByText(/Compare budget and actual spend/)).toBeVisible();
});

test('industry selection, mouse, keyboard and direct sector URLs', async ({ page }) => {
  await page.goto('/#sector-hospitality');
  await expect(page.getByRole('tab', { name: 'Hospitality' })).toHaveAttribute('aria-selected', 'true');
  const edu = page.getByRole('tab', { name: 'Education' });
  await edu.hover();
  await expect(page.getByRole('tabpanel', { name: 'Education' })).toBeVisible();
  await edu.focus();
  await page.keyboard.press('Home');
  const realEstate = page.getByRole('tab', { name: 'Real estate' });
  await expect(realEstate).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Real estate' })).toContainText('Payroll tracking');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Healthcare admin' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Healthcare admin' })).toBeVisible();
});

test.describe('phone layout', () => {
  const { defaultBrowserType: _browser, ...phone } = devices['iPhone 13'];
  test.use(phone);
  test('menu toggles, Escape returns focus, anchors close it, no horizontal overflow', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Open navigation' });
    await toggle.tap();
    await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await toggle.tap();
    await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Industries' }).tap();
    await expect(page).toHaveURL(/#industries$/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await page.getByRole('tab', { name: 'Hospitality' }).tap();
    await expect(page.getByRole('tabpanel', { name: 'Hospitality' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});

test('reduced motion disables pointer movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('tab', { name: 'Real estate' })).toBeVisible();
  await page.locator('.orbit-map').hover();
  expect(await page.locator('.orbit-map').evaluate((element) => element.style.getPropertyValue('--pointer-x'))).toBe('');
  expect(await page.locator('.site-aura').evaluate((element) => element.style.getPropertyValue('--site-x'))).toBe('');
});

test('pre-rendered content and native anchor/disclosure without JavaScript', async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await ctx.newPage();
    const response = await page.goto('/');
    expect(await response.text()).toContain('data-rendered-year');
    await expect(page.getByRole('heading', { name: 'Our mission' })).toBeVisible();
    await page.getByRole('link', { name: 'Hospitality', exact: true }).click();
    await expect(page).toHaveURL(/#sector-hospitality$/);
    const workflow = page.locator('#workflow-lab');
    await workflow.getByText('Reports take too long to prepare').click();
    await expect(workflow.locator('details[open]')).toContainText('Use your existing ERP exports');
  } finally { await ctx.close(); }
});
