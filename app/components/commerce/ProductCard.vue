<template>
  <article
    class="group relative flex flex-col rounded-3xl overflow-hidden border transition-all duration-300"
    :class="cardContainerClasses"
  >
    <!-- Image Link -->
    <NuxtLink
      :to="productUrl"
      class="relative block aspect-square overflow-hidden bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset m-3 rounded-2xl"
      :class="focusRingClass"
    >
      <picture v-if="primaryImage" class="w-full h-full block">
        <source :srcset="primaryImage.webpUrl" type="image/webp" />
        <img
          :src="primaryImage.fallbackJpgUrl"
          :alt="primaryImage.alt"
          :width="primaryImage.width"
          :height="primaryImage.height"
          loading="lazy"
          class="w-full h-full object-cover card-zoom-img transition-transform duration-500 group-hover:scale-105"
        />
      </picture>

      <!-- Badge Signature DB -->
      <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
        <span
          class="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm"
          :class="illustrationBadgeClasses"
        >
          {{ product.brandId === 'douceur-boreale' ? 'Satin Bambou' : 'Épicerie Fine' }}
        </span>
        <span
          v-if="product.beddingMeta?.isBabyProduct"
          class="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-900/85 text-white backdrop-blur-md"
        >
          Lit dégagé · Santé Canada
        </span>
      </div>

      <!-- Monogramme DB pour Douceur Boréale -->
      <div
        v-if="product.brandId === 'douceur-boreale'"
        class="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#051A47] text-[10px] font-black border border-[#B0DEFF]/40 shadow-xs"
      >
        DB
      </div>

      <!-- Pastilles de couleurs si literie -->
      <div
        v-if="uniqueColors.length > 1"
        class="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md shadow-xs border border-black/5"
      >
        <span
          v-for="color in uniqueColors"
          :key="color.name"
          class="w-3.5 h-3.5 rounded-full border border-black/20"
          :style="{ backgroundColor: color.hex }"
          :title="color.name"
        />
        <span class="text-[10px] font-bold text-[#051A47] pl-1">
          {{ uniqueColors.length }} teintes
        </span>
      </div>
    </NuxtLink>

    <!-- Body -->
    <div class="flex-1 p-5 pt-2 flex flex-col justify-between gap-4">
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2 text-xs opacity-75">
          <span class="font-medium text-[#6588A8]">{{ categoryLabel }}</span>
          <div v-if="product.brandId === 'douceur-boreale'" class="flex items-center text-amber-500 text-xs">
            <span>★★★★★</span>
          </div>
          <span v-else class="font-mono text-[11px]">{{ product.id }}</span>
        </div>

        <h3 :class="titleClasses">
          <NuxtLink :to="productUrl" class="hover:underline underline-offset-4">
            {{ product.name }}
          </NuxtLink>
        </h3>

        <p class="text-xs sm:text-sm text-[#6588A8] line-clamp-2 leading-relaxed">
          {{ product.shortDescription }}
        </p>
      </div>

      <!-- Footer Prix & Action -->
      <div class="pt-3 border-t border-[#F0F4F8] flex items-end justify-between gap-2">
        <div class="min-w-0">
          <span class="block text-[10px] uppercase tracking-wider text-[#6588A8] leading-none mb-1">
            {{ hasMultiplePriceTiers ? 'Dès' : 'Prix' }}
          </span>
          <span class="text-sm sm:text-base font-extrabold tabular-nums whitespace-nowrap block leading-tight" :class="priceTextClasses">
            {{ displayPriceLabel }}
          </span>
        </div>

        <NuxtLink
          :to="productUrl"
          class="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 btn-press transition-all shadow-xs"
          :class="ctaClasses"
        >
          {{ product.brandId === 'douceur-boreale' ? 'Détails' : 'Voir la fiche' }}
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Product } from '../../../shared/types/commerce'

const props = defineProps<{
  product: Product
  categoryLabel?: string
}>()

const primaryImage = computed(() => props.product.images[0] || null)

const productUrl = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return `/douceur-boreale/produit/${props.product.slug}`
  }
  return `/saveurs-lumiere/produit/${props.product.slug}`
})

const uniqueColors = computed(() => {
  const seen = new Map<string, string>()
  for (const v of props.product.variants) {
    if (v.options.couleur && v.options.colorHex && !seen.has(v.options.couleur)) {
      seen.set(v.options.couleur, v.options.colorHex)
    }
  }
  return Array.from(seen.entries()).map(([name, hex]) => ({ name, hex }))
})

const pricedVariants = computed(() =>
  props.product.variants.filter((v) => v.price.amount !== null)
)

const hasMultiplePriceTiers = computed(() => {
  const amounts = new Set(pricedVariants.value.map((v) => v.price.amount))
  return amounts.size > 1
})

const displayPriceLabel = computed(() => {
  if (pricedVariants.value.length === 0) {
    return 'Prix à confirmer'
  }
  const minVariant = [...pricedVariants.value].sort(
    (a, b) => (a.price.amount || 0) - (b.price.amount || 0)
  )[0]
  return minVariant ? minVariant.price.formattedLabel : 'Prix à confirmer'
})

const cardContainerClasses = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return 'bg-white border-[#B0DEFF]/30 text-[#051A47] hover:border-[#B0DEFF] shadow-xs hover:shadow-xl'
  }
  return 'bg-white/90 border-[#163329]/15 text-[#163329] hover:border-[#115A37]/45'
})

const illustrationBadgeClasses = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return 'bg-[#051A47] text-white'
  }
  return 'bg-[#163329]/85 text-[#FFF6E8]'
})

const titleClasses = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return 'font-sans font-bold text-lg leading-snug text-[#051A47] group-hover:text-[#12369C] transition-colors'
  }
  return 'font-display text-base sm:text-lg font-bold leading-snug text-[#163329]'
})

const priceTextClasses = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return 'text-[#051A47]'
  }
  return 'text-[#115A37]'
})

const ctaClasses = computed(() => {
  if (props.product.brandId === 'douceur-boreale') {
    return 'bg-[#051A47] text-white hover:bg-[#12369C]'
  }
  return 'bg-[#115A37] text-[#FFF6E8] hover:bg-[#163329]'
})

const focusRingClass = computed(() =>
  props.product.brandId === 'douceur-boreale'
    ? 'focus-visible:ring-[#12369C]'
    : 'focus-visible:ring-[#115A37]'
)
</script>
