export type BrandId = 'douceur-boreale' | 'saveurs-lumiere'

export interface Brand {
  id: BrandId
  slug: string
  name: string
  tagline: string
  subtitle: string
  status: 'draft_mvp' | 'active'
  currency: 'CAD'
  locale: 'fr-CA'
  theme: {
    bg: string
    surface: string
    primary: string
    accent: string
    text: string
  }
}

export interface Category {
  id: string
  brandId: BrandId
  parentId?: string | null
  slug: string
  title: string
  description: string
  order: number
  heroImage?: string
  itemCount?: number
  isConceptCategory: boolean
}

export interface ProductImage {
  id: string
  code: string
  webpUrl: string
  fallbackJpgUrl: string
  alt: string
  width: number
  height: number
  nativeSourceWidth: number
  nativeSourceHeight: number
  isNativeHiRes: boolean
  isIllustrativeDemo: boolean
  colorKey?: string
  safeSleepCompliant?: boolean
  remark?: string
}

export interface Price {
  amount: number | null // null = 'Prix à confirmer'
  currency: 'CAD'
  isDemoBenchmark: boolean
  formattedLabel: string
  benchmarkNote?: string
}

export type InventoryStatus = 'demo_available' | 'pending_supplier' | 'out_of_stock'

export interface ProductVariant {
  id: string
  productId: string
  sku: string
  title: string
  options: {
    taille?: 'Simple' | 'Double' | 'Queen' | 'King' | 'Lit de bébé'
    couleur?: string
    colorHex?: string
    configuration?: 'Ensemble de draps' | 'Ensemble avec housse de couette' | 'Drap-housse seul'
    format?: string
  }
  price: Price
  inventoryStatus: InventoryStatus
  stockQuantity: number | null
  imageCode?: string
  dimensionsLabel?: string
}

export interface BeddingMetadata {
  fibreDesignation: string
  compositionVerified: boolean
  compositionNote: string
  seasonPositioning: string
  careInstructions: string[]
  piecesIncludedByConfig: Record<string, string[]>
  isBabyProduct: boolean
  safeSleepNotice?: string
}

export interface GroceryMetadata {
  family: string
  ingredientsLabel: string
  allergensLabel: string
  netWeightLabel: string
  originVerified: boolean
  originLabel: string
  storageCondition: 'Sec / Température ambiante' | 'À conserver au frais après ouverture' | 'À confirmer'
  bilingualLabellingNote: string
}

export interface Product {
  id: string
  brandId: BrandId
  categoryId: string
  categorySlug: string
  slug: string
  name: string
  shortDescription: string
  description: string
  isDemoConcept: boolean
  publicationStatus: 'DEMO_CONCEPT' | 'PENDING_VALIDATION'
  images: ProductImage[]
  variants: ProductVariant[]
  beddingMeta?: BeddingMetadata
  groceryMeta?: GroceryMetadata
  highlights: string[]
}

export interface CartItem {
  id: string
  brandId: BrandId
  productId: string
  productSlug: string
  productName: string
  variantId: string
  variantSku: string
  variantTitle: string
  quantity: number
  imageUrl: string
  imageAlt: string
  unitPrice: Price
  isDemoItem: boolean
}

export interface Cart {
  items: CartItem[]
  currency: 'CAD'
  isDemoMode: boolean
}

export interface CheckoutSession {
  sessionId: string
  isDemoSimulation: boolean
  status: 'DEMO_SIMULATION_ONLY' | 'REDIRECT_READY'
  message: string
  brandBreakdown: {
    brandId: BrandId
    brandName: string
    itemCount: number
    estimatedDemoTotal: number
    hasUnpricedItems: boolean
  }[]
  createdAt: string
}

export interface ContentBlock {
  id: string
  brandId?: BrandId
  title: string
  subtitle?: string
  body: string
  validationStatus: 'VALIDATED_CONCEPT' | 'TODO_VALIDATION_CLIENT'
}
