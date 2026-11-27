<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
    <!-- Fil d'Ariane -->
    <nav aria-label="Fil d’Ariane" class="text-xs text-[#163329]/70 flex items-center gap-2">
      <NuxtLink to="/" class="hover:underline">Portail</NuxtLink>
      <span>/</span>
      <NuxtLink to="/saveurs-lumiere" class="hover:underline" translate="no">Saveurs Lumière</NuxtLink>
      <span>/</span>
      <NuxtLink to="/saveurs-lumiere/catalogue" class="hover:underline">Rayons</NuxtLink>
      <span>/</span>
      <span class="font-bold text-[#163329]">{{ currentCategory?.title || slug }}</span>
    </nav>

    <!-- En-tête Rayon -->
    <div v-if="currentCategory" class="p-8 sm:p-10 rounded-3xl bg-[#115A37] text-[#FFF6E8] space-y-4">
      <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#F4A21B] text-[#163329]">
        Rayon Saveurs Lumière
      </span>
      <h1 class="font-display font-extrabold text-3xl sm:text-5xl">
        {{ currentCategory.title }}
      </h1>
      <p class="text-base text-[#FFF6E8]/90 max-w-2xl leading-relaxed">
        {{ currentCategory.description }}
      </p>
    </div>

    <!-- Produits du rayon -->
    <div v-if="categoryProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <CommerceProductCard
        v-for="prod in categoryProducts"
        :key="prod.id"
        :product="prod"
        :category-label="currentCategory?.title"
      />
    </div>

    <div v-else class="py-12 text-center space-y-4">
      <p class="font-display font-bold text-2xl">Aucun produit dans ce rayon.</p>
      <NuxtLink
        to="/saveurs-lumiere/catalogue"
        class="inline-block px-5 py-2.5 rounded-full bg-[#115A37] text-[#FFF6E8] text-xs font-bold"
      >
        Retour à tous les rayons
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category, Product } from '../../../../shared/types/commerce'

definePageMeta({
  layout: 'saveurs'
})

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'saveurs-lumiere' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const products = computed<Product[]>(() => data.value?.products || [])

const currentCategory = computed(() =>
  categories.value.find((c) => c.slug === slug.value)
)

const categoryProducts = computed(() =>
  products.value.filter((p) => p.categorySlug === slug.value)
)

useSeoMeta({
  title: () => `${currentCategory.value?.title || 'Rayon'} — Saveurs Lumière`,
  description: () => currentCategory.value?.description || 'Rayon épicerie Saveurs Lumière.'
})
</script>
