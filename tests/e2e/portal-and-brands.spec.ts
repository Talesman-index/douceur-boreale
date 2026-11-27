import { test, expect } from '@playwright/test'

test.describe('Les Trois Lumières Boréales — E2E MVP Verification', () => {
  test('Root directly displays Douceur Boréale homepage and legacy route redirects', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('Dormir sur un nuage')

    // Visiting legacy /douceur-boreale cleanly redirects to root
    await page.goto('/douceur-boreale')
    await page.waitForURL(/^https?:\/\/[^\/]+\/?$/)
    await expect(page.locator('h1')).toContainText('Dormir sur un nuage')
  })

  test('Douceur Boréale product page allows selecting size, color, duvet option and adding to cart', async ({ page }) => {
    await page.goto('/douceur-boreale/produit/ensemble-literie-bambou-quatre-saisons')
    await expect(page.locator('h1')).toContainText('L’Ensemble Signature Quatre Saisons')

    // Wait for hydration and select King size
    const kingBtn = page.getByRole('button', { name: 'King', exact: true })
    await expect(async () => {
      await kingBtn.click()
      await expect(kingBtn).toHaveClass(/bg-\[#051A47\]/)
    }).toPass({ timeout: 10000 })

    // Select Vert Sauge color
    const vertSaugeBtn = page.getByRole('button', { name: 'Vert Sauge', exact: true })
    await vertSaugeBtn.click()
    await expect(vertSaugeBtn).toHaveClass(/bg-\[#051A47\]/)

    // Select Ensemble avec housse de couette
    const duvetBtn = page.getByRole('button', { name: /Ensemble avec housse de couette/i })
    await duvetBtn.click()
    await expect(duvetBtn).toHaveClass(/bg-\[#F0F7FF\]/)

    await expect(page.locator('.tabular-nums').first()).toContainText('259,00')

    // Add to cart
    await page.getByRole('button', { name: /Ajouter au Panier/i }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByRole('dialog')).toContainText('King · Vert Sauge · Ensemble avec housse de couette')
  })

  test('Saveurs Lumière catalogue displays the 6 required grocery categories and product details', async ({ page }) => {
    await page.goto('/saveurs-lumiere/catalogue')
    await expect(page.locator('h1')).toContainText('Rayons Saveurs Lumière')

    await expect(page.getByRole('button', { name: 'Farines & céréales' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Huiles & condiments' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Épices & aromates' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Graines & légumineuses' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Produits séchés' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Produits vivriers' })).toBeVisible()
  })

  test('Douceur Boréale top announcement bar can be closed', async ({ page }) => {
    await page.goto('/douceur-boreale')
    const topBar = page.locator('.db-top-bar')
    await expect(topBar).toBeVisible()
    const closeBtn = page.getByRole('button', { name: "Fermer le bandeau d'information" })
    await closeBtn.click()
    await expect(topBar).not.toBeVisible()
  })
})
