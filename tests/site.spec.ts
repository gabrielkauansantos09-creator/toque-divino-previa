import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Toque Divino', () => {
  test('abre a home com hero e cardápio na primeira categoria', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toContainText('toque divino');
    await expect(page.getByRole('tab', { name: 'Pães e salgados' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel', { name: 'Pães e salgados' })).toContainText(
      'Pão de queijo',
    );
  });

  test('troca de categoria do cardápio pelo teclado', async ({ page }) => {
    await page.goto('/#cardapio');

    const primeira = page.getByRole('tab', { name: 'Pães e salgados' });
    await primeira.scrollIntoViewIfNeeded();
    await primeira.focus();
    await page.keyboard.press('ArrowRight');

    await expect(page.getByRole('tab', { name: 'Doces e brownies' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.getByRole('tabpanel', { name: 'Doces e brownies' })).toContainText('Brownie');
  });

  test('monta pedido de bolo e gera link wa.me com os dados', async ({ page }) => {
    await page.goto('/#bolos');

    const form = page.locator('[data-form-bolo]');
    await form.locator('#pessoas').selectOption({ label: '15 a 25 pessoas' });
    await form.locator('#sabor').fill('chocolate');
    await form.locator('#data').fill('2027-01-10');
    await form.locator('input[name="entrega"][value="Entrega"]').check();
    await form.locator('#obs').fill('Sem lactose');

    const href = await page.locator('[data-enviar-bolo]').getAttribute('href');
    expect(href).toBeTruthy();
    expect(href).toContain('https://wa.me/');

    const texto = decodeURIComponent(new URL(href as string).searchParams.get('text') ?? '');
    expect(texto).toContain('Pessoas: 15 a 25 pessoas');
    expect(texto).toContain('Sabor: chocolate');
    expect(texto).toContain('Data da festa: 10/01/2027');
    expect(texto).toContain('Entrega: Entrega');
    expect(texto).toContain('Observações: Sem lactose');
  });

  test('mobile 390px: menu abre, fecha com Esc e a página passa no axe', async ({ page }) => {
    test.setTimeout(120_000);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const botao = page.locator('[data-menu]');
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-nav]')).toHaveAttribute('data-aberto', '');
    await expect(page.locator('#nav-principal a[href="#cardapio"]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');

    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 500) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });

  test('não tem violações de acessibilidade (axe WCAG 2.x A/AA)', async ({ page }) => {
    await page.goto('/');

    // Percorre a página para disparar os reveals e analisa o estado final da interface.
    // Sem isso o axe mede o contraste no meio do fade-in (opacidade parcial), que é transitório.
    const altura = await page.evaluate(() => document.body.scrollHeight);
    for (let topo = 0; topo < altura; topo += 500) {
      await page.evaluate((y) => window.scrollTo(0, y), topo);
      await page.waitForTimeout(60);
    }
    await page.waitForTimeout(700);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    const resultado = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(resultado.violations).toEqual([]);
  });
});
