import { getCatalogRepository } from '../../services/catalog/repository'
import type { BrandId } from '../../../shared/types/commerce'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = getQuery(event)
  const repo = getCatalogRepository(Boolean(config.public.demoMode))

  const brandId = (query.brandId as BrandId) || undefined
  const categorySlug = (query.category as string) || undefined
  const search = (query.q as string) || undefined
  const taille = (query.taille as string) || undefined
  const couleur = (query.couleur as string) || undefined
  const configuration = (query.configuration as string) || undefined

  const [brands, products] = await Promise.all([
    repo.getBrands(),
    repo.getProducts({
      brandId,
      categorySlug,
      search,
      taille,
      couleur,
      configuration
    })
  ])

  const categories = brandId
    ? await repo.getCategoriesByBrand(brandId)
    : [
        ...(await repo.getCategoriesByBrand('douceur-boreale')),
        ...(await repo.getCategoriesByBrand('saveurs-lumiere'))
      ]

  return {
    demoMode: Boolean(config.public.demoMode),
    brands,
    categories,
    products
  }
})
