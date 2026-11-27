import { describe, it, expect } from 'vitest'
import { MockCatalogAdapter, MockCommerceAdapter } from '../../server/services/catalog/repository'

describe('Les Trois Lumières Boréales — Catalog & Commerce Repository', () => {
  it('returns the two distinct brands (Douceur Boréale & Saveurs Lumière)', async () => {
    const repo = new MockCatalogAdapter(true)
    const brands = await repo.getBrands()
    expect(brands).toHaveLength(2)
    expect(brands.map((b) => b.id)).toEqual(['douceur-boreale', 'saveurs-lumiere'])
  })

  it('returns the 6 required grocery categories for Saveurs Lumière', async () => {
    const repo = new MockCatalogAdapter(true)
    const categories = await repo.getCategoriesByBrand('saveurs-lumiere')
    expect(categories).toHaveLength(6)
    expect(categories.map((c) => c.title)).toEqual([
      'Farines & céréales',
      'Huiles & condiments',
      'Épices & aromates',
      'Graines & légumineuses',
      'Produits séchés',
      'Produits vivriers'
    ])
  })

  it('structures Douceur Boréale signature bedding with Simple, Double, Queen, King and duvet options', async () => {
    const repo = new MockCatalogAdapter(true)
    const product = await repo.getProductBySlug(
      'douceur-boreale',
      'ensemble-literie-bambou-quatre-saisons'
    )
    expect(product).not.toBeNull()
    expect(product?.id).toMatch(/^DEMO_/)

    const sizes = new Set(product?.variants.map((v) => v.options.taille))
    expect(Array.from(sizes)).toEqual(['Simple', 'Double', 'Queen', 'King'])

    const configs = new Set(product?.variants.map((v) => v.options.configuration))
    expect(Array.from(configs)).toEqual([
      'Ensemble de draps',
      'Ensemble avec housse de couette'
    ])
  })

  it('keeps baby crib bedding in a dedicated category with Health Canada safe-sleep compliant images only', async () => {
    const repo = new MockCatalogAdapter(true)
    const babyProduct = await repo.getProductBySlug(
      'douceur-boreale',
      'drap-housse-ajustable-lit-bebe'
    )
    expect(babyProduct).not.toBeNull()
    expect(babyProduct?.categorySlug).toBe('literie-bebe')
    expect(babyProduct?.beddingMeta?.isBabyProduct).toBe(true)
    // Ensure only safe-sleep compliant images (DB-024 and DB-006) are in the baby product gallery
    expect(babyProduct?.images.map((i) => i.code)).toEqual(['DB-024', 'DB-006'])
    expect(babyProduct?.images.every((i) => i.safeSleepCompliant)).toBe(true)
  })

  it('refuses publication of DEMO_ products when demoMode is false (production guard)', async () => {
    const prodRepo = new MockCatalogAdapter(false)
    const published = await prodRepo.getProducts()
    expect(published).toHaveLength(0)
  })

  it('resolves checkout session prices strictly on the server and separates brands', async () => {
    const commerce = new MockCommerceAdapter()
    const session = await commerce.resolveAndCreateCheckoutSession([
      {
        variantId: 'DEMO_VAR_DB_SIG_QUEEN_ivoire-coton_draps',
        quantity: 1
      },
      {
        variantId: 'DEMO_VAR_SL_GARI_1KG',
        quantity: 2
      }
    ])

    expect(session.isDemoSimulation).toBe(true)
    expect(session.status).toBe('DEMO_SIMULATION_ONLY')
    expect(session.brandBreakdown).toHaveLength(2)

    const dbBreakdown = session.brandBreakdown.find((b) => b.brandId === 'douceur-boreale')
    const slBreakdown = session.brandBreakdown.find((b) => b.brandId === 'saveurs-lumiere')

    expect(dbBreakdown?.estimatedDemoTotal).toBe(149)
    expect(slBreakdown?.estimatedDemoTotal).toBe(13)
  })
})
