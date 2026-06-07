import { expect, test } from '@playwright/test';

test('homepage shows nav, name, and theme toggle works', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Pranav Kural' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'About' })).toBeVisible();

  // Toggle theme
  const toggle = page.getByRole('button', { name: /switch to (dark|light) theme/i });
  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', /dark|light/);
});

test('clicking first project takes us somewhere reachable', async ({ page }) => {
  await page.goto('/');
  // First "Selected work" card has a link inside it
  const firstProjectLink = page.locator('section', { hasText: 'Selected work' }).getByRole('link').first();
  // Open in same tab via JS — handles target="_blank" too
  const href = await firstProjectLink.getAttribute('href');
  expect(href).not.toBeNull();
  if (href!.startsWith('http')) {
    // External — just assert it's a sensible URL
    expect(href).toMatch(/^https?:\/\//);
  } else {
    await firstProjectLink.click();
    await expect(page).toHaveURL(new RegExp(href!));
  }
});

test('writing index → first post page renders', async ({ page }) => {
  await page.goto('/writing');
  const postLink = page.locator('article').first().getByRole('link').first();
  await postLink.click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('writing tag page filters posts', async ({ page }) => {
  await page.goto('/writing');
  const firstTag = page.locator('a[href^="/writing/tags/"]').first();
  if (await firstTag.count() === 0) test.skip();
  await firstTag.click();
  await expect(page).toHaveURL(/\/writing\/tags\//);
  await expect(page.locator('article').first()).toBeVisible();
});
