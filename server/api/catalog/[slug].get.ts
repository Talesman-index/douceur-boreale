import { getCatalogRepository } from '../../services/catalog/repository'
import type { BrandId } from '../../../shared/types/commerce'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const slug = getRouterParam(event, 'slug')
  const query = getQuery(event)
  const brandId = (query.brandId as BrandId) || undefined

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Paramètre slug manquant' })
  }

  const repo = getCatalogRepository(Boolean(config.public.demoMode))

  if (brandId) {
    const product = await repo.getProductBySlug(brandId, slug)
    if (!product) {
      throw createError({ statusCode: 404, statusMessage: 'Produit introuvable dans cette boutique' })
    }
    return { demoMode: Boolean(config.public.demoMode), product }
  }

  const allProducts = await repo.getProducts()
  const product = allProducts.find((p) => p.slug === slug)
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Produit introuvable' })
  }
  return { demoMode: Boolean(config.public.demoMode), product }
})
