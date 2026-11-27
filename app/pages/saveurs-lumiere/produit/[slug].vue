<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
    <!-- Fil d'Ariane -->
    <nav aria-label="Fil d’Ariane" class="text-xs text-[#163329]/70 flex flex-wrap items-center gap-2 mb-8">
      <NuxtLink to="/" class="hover:underline">Portail</NuxtLink>
      <span>/</span>
      <NuxtLink to="/saveurs-lumiere" class="hover:underline" translate="no">Saveurs Lumière</NuxtLink>
      <span>/</span>
      <NuxtLink to="/saveurs-lumiere/catalogue" class="hover:underline">Rayons</NuxtLink>
      <span>/</span>
      <span class="font-bold text-[#163329]">{{ product?.name || 'Produit' }}</span>
    </nav>

    <div v-if="product" class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
      <!-- =================================================================
           COLONNE GAUCHE : VISUELS & MINIATURES
           ================================================================= -->
      <div class="lg:col-span-6 space-y-4">
        <div class="relative aspect-square rounded-3xl overflow-hidden bg-[#F3E4CB] border-2 border-[#163329]/15">
          <picture v-if="activeImage">
            <source :srcset="activeImage.webpUrl" type="image/webp" />
            <img
              :src="activeImage.fallbackJpgUrl"
              :alt="activeImage.alt"
              :width="activeImage.width"
              :height="activeImage.height"
              class="w-full h-full object-cover"
            />
          </picture>

          <div class="absolute top-4 left-4 flex flex-wrap gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#163329]/90 text-[#FFF6E8]">
              Visuel d’illustration · {{ activeImage?.code }}
            </span>
            <span
              v-if="activeImage?.remark"
              class="px-3 py-1 rounded-full text-xs font-bold bg-[#CB5B2C] text-white"
            >
              {{ activeImage.remark }}
            </span>
          </div>
        </div>

        <!-- Miniatures -->
        <div v-if="product.images.length > 1" class="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
          <button
            v-for="(img, idx) in product.images"
            :key="img.id"
            type="button"
            class="relative aspect-square rounded-xl overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#115A37]"
            :class="selectedImageIndex === idx ? 'border-[#115A37] scale-102' : 'border-transparent opacity-70 hover:opacity-100'"
            :aria-label="`Afficher ${img.alt}`"
            @click="selectedImageIndex = idx"
          >
            <img
              :src="img.webpUrl"
              :alt="img.alt"
              width="160"
              height="160"
              class="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>

      <!-- =================================================================
           COLONNE DROITE : FORMATS, PANIER & ÉTIQUETAGE ALIMENTAIRE
           ================================================================= -->
      <div class="lg:col-span-6 space-y-6">
        <div class="space-y-2 border-b border-[#163329]/15 pb-5">
          <div class="flex items-center justify-between gap-2 text-xs font-bold text-[#115A37]">
            <span>{{ product.groceryMeta?.family || 'Épicerie Africaine' }} · {{ currentVariant?.sku }}</span>
            <span class="px-2.5 py-0.5 rounded-full bg-[#F3E4CB] text-[#163329]">
              Piste Catalogue DÉMO
            </span>
          </div>

          <h1 class="font-display font-extrabold text-3xl sm:text-4xl text-[#163329]">
            {{ product.name }}
          </h1>

          <div class="pt-2 flex items-baseline gap-3">
            <span class="text-2xl sm:text-3xl font-extrabold text-[#115A37] tabular-nums">
              {{ currentVariant?.price.formattedLabel || 'Prix à confirmer' }}
            </span>
          </div>
          <p v-if="currentVariant?.price.benchmarkNote" class="text-xs text-[#163329]/70 italic">
            {{ currentVariant.price.benchmarkNote }}
          </p>
        </div>

        <p class="text-sm sm:text-base text-[#163329]/85 leading-relaxed">
          {{ product.description }}
        </p>

        <!-- SÉLECTEUR DE FORMAT / CONDITIONNEMENT -->
        <div v-if="product.variants.length > 0" class="space-y-2.5">
          <span class="block text-xs font-bold text-[#163329]">
            Conditionnement / Format :
          </span>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              v-for="(v, idx) in product.variants"
              :key="v.id"
              type="button"
              class="p-3.5 rounded-xl border text-left text-xs transition-all btn-press"
              :class="
                selectedVariantIndex === idx
                  ? 'border-[#115A37] bg-[#115A37] text-[#FFF6E8] font-bold'
                  : 'border-[#163329]/20 bg-white text-[#163329] hover:border-[#115A37]'
              "
              @click="selectVariant(idx)"
            >
              <span class="block font-bold">{{ v.title }}</span>
              <span class="block text-[11px] opacity-85 mt-0.5 tabular-nums">
                {{ v.price.formattedLabel }}
              </span>
            </button>
          </div>
        </div>

        <!-- Ajout au Panier -->
        <div class="p-5 rounded-2xl bg-white border border-[#163329]/15 space-y-4">
          <div class="flex items-center gap-3">
            <div class="inline-flex items-center border border-[#163329]/25 rounded-xl bg-[#FFF6E8]">
              <button
                type="button"
                class="w-10 h-11 flex items-center justify-center font-bold hover:bg-[#F3E4CB] rounded-l-xl"
                aria-label="Diminuer la quantité"
                @click="quantity = Math.max(1, quantity - 1)"
              >
                −
              </button>
              <span class="px-4 text-sm font-bold tabular-nums">{{ quantity }}</span>
              <button
                type="button"
                class="w-10 h-11 flex items-center justify-center font-bold hover:bg-[#F3E4CB] rounded-r-xl"
                aria-label="Augmenter la quantité"
                @click="quantity = Math.min(20, quantity + 1)"
              >
                +
              </button>
            </div>

            <button
              type="button"
              :disabled="!currentVariant || currentVariant.inventoryStatus === 'out_of_stock'"
              class="flex-1 py-3.5 px-6 rounded-xl bg-[#115A37] text-[#FFF6E8] text-sm font-bold hover:bg-[#163329] disabled:opacity-45 btn-press"
              @click="handleAddToCart"
            >
              Ajouter au panier (DÉMO)
            </button>
          </div>

          <p
            v-if="addedFeedback"
            class="text-xs font-bold text-emerald-900 bg-emerald-100 px-3 py-2 rounded-lg"
            aria-live="polite"
          >
            ✓ Ajouté au panier : {{ currentVariant?.title }}
          </p>
        </div>

        <!-- MÉTADONNÉES ALIMENTAIRES & CONFORMITÉ ACIA / MAPAQ -->
        <div v-if="product.groceryMeta" class="space-y-3 pt-2">
          <div class="p-4 rounded-2xl bg-[#F3E4CB] border border-[#163329]/15 space-y-3">
            <h2 class="text-xs font-bold uppercase tracking-wider text-[#115A37]">
              Informations réglementaires &amp; traçabilité (ACIA / Québec)
            </h2>

            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-[#FFF6E8]">
                <dt class="font-bold text-[#163329]">Ingrédients</dt>
                <dd class="text-[#163329]/80 mt-0.5">{{ product.groceryMeta.ingredientsLabel }}</dd>
              </div>
              <div class="p-3 rounded-xl bg-[#FFF6E8]">
                <dt class="font-bold text-[#CB5B2C]">Allergènes</dt>
                <dd class="text-[#163329]/80 mt-0.5">{{ product.groceryMeta.allergensLabel }}</dd>
              </div>
              <div class="p-3 rounded-xl bg-[#FFF6E8]">
                <dt class="font-bold text-[#163329]">Origine &amp; Fournisseur</dt>
                <dd class="text-[#163329]/80 mt-0.5">{{ product.groceryMeta.originLabel }}</dd>
              </div>
              <div class="p-3 rounded-xl bg-[#FFF6E8]">
                <dt class="font-bold text-[#163329]">Conservation</dt>
                <dd class="text-[#163329]/80 mt-0.5">{{ product.groceryMeta.storageCondition }}</dd>
              </div>
            </dl>

            <p class="text-[11px] text-[#163329]/75 leading-relaxed">
              {{ product.groceryMeta.bilingualLabellingNote }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../../../../shared/types/commerce'

definePageMeta({
  layout: 'saveurs'
})

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data, error } = await useFetch(() => `/api/catalog/${slug.value}`, {
  query: { brandId: 'saveurs-lumiere' }
})

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Produit Saveurs Lumière introuvable' })
}

const product = computed<Product | null>(() => data.value?.product || null)

const selectedImageIndex = ref(0)
const selectedVariantIndex = ref(0)
const quantity = ref(1)
const addedFeedback = ref(false)

const activeImage = computed(() => {
  if (!product.value) return null
  return product.value.images[selectedImageIndex.value] || product.value.images[0] || null
})

const currentVariant = computed(() => {
  if (!product.value) return null
  return product.value.variants[selectedVariantIndex.value] || product.value.variants[0] || null
})

function selectVariant(idx: number) {
  selectedVariantIndex.value = idx
  const v = product.value?.variants[idx]
  if (v?.imageCode && product.value) {
    const imgIdx = product.value.images.findIndex((img) => img.code === v.imageCode)
    if (imgIdx !== -1) selectedImageIndex.value = imgIdx
  }
}

const { addItem, openDrawer } = useCart()

function handleAddToCart() {
  if (!product.value || !currentVariant.value) return
  const ok = addItem(product.value, currentVariant.value, quantity.value)
  if (ok) {
    addedFeedback.value = true
    openDrawer()
    setTimeout(() => {
      addedFeedback.value = false
    }, 3000)
  }
}

useSeoMeta({
  title: () => `${product.value?.name || 'Produit'} — Saveurs Lumière`,
  description: () => product.value?.shortDescription || 'Épicerie africaine Saveurs Lumière.'
})
</script>
