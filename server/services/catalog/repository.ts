import type { Brand, BrandId, Category, Product, CheckoutSession } from '../../../shared/types/commerce'
import { BRANDS_DATA, CATEGORIES_DATA, PRODUCTS_DATA } from './fixtures'

export interface CatalogFilterOptions {
  brandId?: BrandId
  categorySlug?: string
  search?: string
  taille?: string
  couleur?: string
  configuration?: string
}

export interface CatalogRepository {
  getBrands(): Promise<Brand[]>
  getBrandById(brandId: BrandId): Promise<Brand | null>
  getCategoriesByBrand(brandId: BrandId): Promise<Category[]>
  getProducts(filters?: CatalogFilterOptions): Promise<Product[]>
  getProductBySlug(brandId: BrandId, slug: string): Promise<Product | null>
}

export class MockCatalogAdapter implements CatalogRepository {
  private isDemoMode: boolean

  constructor(isDemoMode = true) {
    this.isDemoMode = isDemoMode
  }

  async getBrands(): Promise<Brand[]> {
    return Object.values(BRANDS_DATA)
  }

  async getBrandById(brandId: BrandId): Promise<Brand | null> {
    return BRANDS_DATA[brandId] || null
  }

  async getCategoriesByBrand(brandId: BrandId): Promise<Category[]> {
    return CATEGORIES_DATA.filter((c) => c.brandId === brandId).sort((a, b) => a.order - b.order)
  }

  async getProducts(filters: CatalogFilterOptions = {}): Promise<Product[]> {
    // Règle 6.4 du prompt : En production (demoMode === false), refuser la publication des produits demo
    let list = PRODUCTS_DATA.filter((p) => (this.isDemoMode ? true : !p.isDemoConcept))

    if (filters.brandId) {
      list = list.filter((p) => p.brandId === filters.brandId)
    }

    if (filters.categorySlug && filters.categorySlug !== 'toutes') {
      list = list.filter((p) => p.categorySlug === filters.categorySlug)
    }

    if (filters.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    if (filters.taille && filters.taille !== 'toutes') {
      list = list.filter((p) => p.variants.some((v) => v.options.taille === filters.taille))
    }

    if (filters.couleur && filters.couleur !== 'toutes') {
      list = list.filter((p) => p.variants.some((v) => v.options.couleur === filters.couleur))
    }

    if (filters.configuration && filters.configuration !== 'toutes') {
      list = list.filter((p) => p.variants.some((v) => v.options.configuration === filters.configuration))
    }

    return list
  }

  async getProductBySlug(brandId: BrandId, slug: string): Promise<Product | null> {
    const list = await this.getProducts({ brandId })
    return list.find((p) => p.slug === slug) || null
  }
}

export interface CheckoutLineInput {
  variantId: string
  quantity: number
}

export interface CommerceRepository {
  resolveAndCreateCheckoutSession(lines: CheckoutLineInput[]): Promise<CheckoutSession>
}

export class MockCommerceAdapter implements CommerceRepository {
  async resolveAndCreateCheckoutSession(lines: CheckoutLineInput[]): Promise<CheckoutSession> {
    const brandMap: Record<
      BrandId,
      {
        brandId: BrandId
        brandName: string
        itemCount: number
        estimatedDemoTotal: number
        hasUnpricedItems: boolean
      }
    > = {
      'douceur-boreale': {
        brandId: 'douceur-boreale',
        brandName: 'Douceur Boréale',
        itemCount: 0,
        estimatedDemoTotal: 0,
        hasUnpricedItems: false
      },
      'saveurs-lumiere': {
        brandId: 'saveurs-lumiere',
        brandName: 'Saveurs Lumière',
        itemCount: 0,
        estimatedDemoTotal: 0,
        hasUnpricedItems: false
      }
    }

    for (const line of lines) {
      const qty = Math.max(1, Math.min(99, Number(line.quantity) || 1))
      for (const product of PRODUCTS_DATA) {
        const variant = product.variants.find((v) => v.id === line.variantId)
        if (variant) {
          const entry = brandMap[product.brandId]
          entry.itemCount += qty
          if (variant.price.amount !== null) {
            entry.estimatedDemoTotal += variant.price.amount * qty
          } else {
            entry.hasUnpricedItems = true
          }
          break
        }
      }
    }

    const activeBreakdowns = Object.values(brandMap).filter((b) => b.itemCount > 0)

    return {
      sessionId: `DEMO_SESSION_${Date.now()}`,
      isDemoSimulation: true,
      status: 'DEMO_SIMULATION_ONLY',
      message:
        'Mode Démonstration MVP : Aucune transaction bancaire n’est exécutée et aucune commande réelle n’est enregistrée. Les prix ont été résolus côté serveur à partir du catalogue de démonstration.',
      brandBreakdown: activeBreakdowns,
      createdAt: new Date().toISOString()
    }
  }
}

export function getCatalogRepository(isDemoMode = true): CatalogRepository {
  return new MockCatalogAdapter(isDemoMode)
}

export function getCommerceRepository(): CommerceRepository {
  return new MockCommerceAdapter()
}
