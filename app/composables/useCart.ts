import type { BrandId, CartItem, Product, ProductVariant } from '../../shared/types/commerce'

const STORAGE_KEY = 'ltlb_cart_v1'

export function useCart() {
  const items = useState<CartItem[]>('ltlb-cart-items', () => [])
  const isDrawerOpen = useState<boolean>('ltlb-cart-drawer-open', () => false)
  const isHydrated = useState<boolean>('ltlb-cart-hydrated', () => false)

  function hydrateFromStorage() {
    if (import.meta.client && !isHydrated.value) {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Array.isArray(parsed)) {
            items.value = parsed
          }
        }
      } catch {
        // Ignore storage errors
      }
      isHydrated.value = true
    }
  }

  function persistToStorage() {
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
      } catch {
        // Ignore storage errors
      }
    }
  }

  function addItem(product: Product, variant: ProductVariant, quantity = 1) {
    hydrateFromStorage()
    if (variant.inventoryStatus === 'out_of_stock') {
      return false
    }

    const qty = Math.max(1, Math.min(99, quantity))
    const existing = items.value.find((i) => i.variantId === variant.id)

    const matchedImage =
      product.images.find((img) => img.code === variant.imageCode) || product.images[0]

    if (existing) {
      existing.quantity = Math.min(99, existing.quantity + qty)
    } else {
      items.value.push({
        id: `${product.id}_${variant.id}`,
        brandId: product.brandId,
        productId: product.id,
        productSlug: product.slug,
        productName: product.name,
        variantId: variant.id,
        variantSku: variant.sku,
        variantTitle: variant.title,
        quantity: qty,
        imageUrl: matchedImage ? matchedImage.webpUrl : '',
        imageAlt: matchedImage ? matchedImage.alt : product.name,
        unitPrice: variant.price,
        isDemoItem: product.isDemoConcept
      })
    }

    persistToStorage()
    return true
  }

  function updateQuantity(variantId: string, quantity: number) {
    hydrateFromStorage()
    if (quantity <= 0) {
      removeItem(variantId)
      return
    }
    const target = items.value.find((i) => i.variantId === variantId)
    if (target) {
      target.quantity = Math.min(99, quantity)
      persistToStorage()
    }
  }

  function removeItem(variantId: string) {
    hydrateFromStorage()
    items.value = items.value.filter((i) => i.variantId !== variantId)
    persistToStorage()
  }

  function clearCart() {
    items.value = []
    persistToStorage()
  }

  function openDrawer() {
    hydrateFromStorage()
    isDrawerOpen.value = true
  }

  function closeDrawer() {
    isDrawerOpen.value = false
  }

  const totalCount = computed(() =>
    items.value.reduce((acc, item) => acc + item.quantity, 0)
  )

  const itemsByBrand = computed(() => {
    const groups: Record<BrandId, CartItem[]> = {
      'douceur-boreale': [],
      'saveurs-lumiere': []
    }
    for (const item of items.value) {
      groups[item.brandId].push(item)
    }
    return groups
  })

  const hasMultipleBrands = computed(
    () =>
      itemsByBrand.value['douceur-boreale'].length > 0 &&
      itemsByBrand.value['saveurs-lumiere'].length > 0
  )

  const demoNumericSubtotal = computed(() =>
    items.value.reduce((acc, item) => {
      if (item.unitPrice.amount !== null) {
        return acc + item.unitPrice.amount * item.quantity
      }
      return acc
    }, 0)
  )

  const hasUnpricedItems = computed(() =>
    items.value.some((item) => item.unitPrice.amount === null)
  )

  return {
    items,
    isDrawerOpen,
    totalCount,
    itemsByBrand,
    hasMultipleBrands,
    demoNumericSubtotal,
    hasUnpricedItems,
    hydrateFromStorage,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    openDrawer,
    closeDrawer
  }
}

export function formatCadPrice(amount: number | null, isDemo = true): string {
  if (amount === null || amount === undefined) {
    return 'Prix à confirmer'
  }
  const formatted = new Intl.NumberFormat('fr-CA', {
    style: 'currency',
    currency: 'CAD'
  }).format(amount)
  return isDemo ? `${formatted} (DÉMO)` : formatted
}
