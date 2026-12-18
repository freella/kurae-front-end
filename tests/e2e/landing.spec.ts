import { test, expect } from '@playwright/test'

test.describe('Landing Page Lead Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173')
  })

  test('deve exibir erros de validação ao tentar enviar formulário vazio', async ({ page }) => {
    const submitBtn = page.locator('#contato button[type="submit"]')
    await submitBtn.click()

    await expect(page.locator('text=O nome é obrigatório.')).toBeVisible()
    await expect(page.locator('text=O email é obrigatório.')).toBeVisible()
  })

  test('deve enviar o lead com sucesso quando os dados estão corretos', async ({ page }) => {
    await page.fill('input#name', 'Testador Antigravity')
    await page.fill('input#email', 'testador@antigravity.dev')

    await page.click('#contato button[type="submit"]')

    await expect(page.locator('text=Mensagem recebida!')).toBeVisible()
    await expect(page.locator('input#name')).toHaveValue('')
    await expect(page.locator('input#email')).toHaveValue('')
  })

  test('deve exibir menu mobile responsivo em viewport pequeno', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    const menuButton = page.locator('button[aria-controls="mobile-nav"]')
    await expect(menuButton).toBeVisible()
    await menuButton.click()
    await expect(page.locator('#mobile-nav')).toBeVisible()
  })
})
