import { test, expect } from '@playwright/test';

test.describe('Smoke-тесты engknow.ru', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://engknow.ru/');
  });

  test('1. Проверка наличия заголовка на главной странице', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Инженер знает' })).toBeVisible();
  });

  test('2. Работа навигации и формы поиска в блоге', async ({ page }) => {
    await page.getByRole('link', { name: '📝 Блог Q3' }).click();
    await expect(page).toHaveURL(/blog/i);

    const searchInput = page.getByRole('textbox', { name: 'Поиск статей' });
    await searchInput.fill('pmc');
    await searchInput.press('Enter');

    await expect(page.getByRole('link', { name: 'PMC-диагностика на Fanuc' })).toBeVisible();
  });

  test('3. Переход на страницу статьи и проверка контента', async ({ page }) => {
    await page.getByRole('link', { name: '📝 Блог Q3' }).click();
    await page.getByRole('link', { name: 'PMC-диагностика на Fanuc' }).click();

    await expect(page.getByRole('heading', { name: 'PMC-диагностика на Fanuc' })).toBeVisible();
  });
});