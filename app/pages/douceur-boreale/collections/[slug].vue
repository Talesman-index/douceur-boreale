<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
    <!-- Fil d'Ariane -->
    <nav aria-label="Fil d’Ariane" class="text-xs text-[#293440]/70 flex items-center gap-2">
      <NuxtLink to="/douceur-boreale" class="hover:underline" translate="no">Douceur Boréale</NuxtLink>
      <span>/</span>
      <NuxtLink to="/douceur-boreale/catalogue" class="hover:underline">Catalogue</NuxtLink>
      <span>/</span>
      <span class="font-semibold text-[#293440]">{{ currentCategory?.title || slug }}</span>
    </nav>

    <!-- En-tête Collection -->
    <div v-if="currentCategory" class="p-8 sm:p-10 rounded-3xl bg-[#E9EFF2] border border-[#293440]/10 space-y-4">
      <span class="px-3 py-1 rounded-full text-xs font-medium bg-[#F7F4EF] text-[#32475A]">
        Collection Douceur Boréale
      </span>
      <h1 class="font-serif text-4xl sm:text-5xl text-[#293440]">
        {{ currentCategory.title }}
      </h1>
      <p class="text-base text-[#293440]/80 max-w-2xl leading-relaxed">
        {{ currentCategory.description }}
      </p>

      <!-- Encadré spécifique sécurité sommeil si Literie Bébé -->
      <div
        v-if="slug === 'literie-bebe'"
        class="p-4 rounded-2xl bg-emerald-950/90 text-emerald-50 text-xs sm:text-sm leading-relaxed max-w-3xl"
      >
        <strong class="font-semibold block mb-1">
          Conformité Sécurité du Sommeil (Santé Canada)
        </strong>
        Les draps-housses pour lit de bébé doivent être utilisés sur un matelas ferme et bien ajusté, sans oreiller, couette, couverture, tour de lit ni peluche dans le berceau.
      </div>
    </div>

    <!-- Produits de la collection -->
    <div v-if="collectionProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <CommerceProductCard
        v-for="prod in collectionProducts"
        :key="prod.id"
        :product="prod"
        :category-label="currentCategory?.title"
      />
    </div>

    <div v-else class="py-12 text-center space-y-4">
      <p class="font-serif text-2xl">Aucun produit dans cette collection.</p>
      <NuxtLink
        to="/douceur-boreale/catalogue"
        class="inline-block px-5 py-2.5 rounded-full bg-[#32475A] text-[#F7F4EF] text-xs font-semibold"
      >
        Retour au catalogue complet
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category, Product } from '../../../../shared/types/commerce'

definePageMeta({
  layout: 'douceur'
})

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'douceur-boreale' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const products = computed<Product[]>(() => data.value?.products || [])

const currentCategory = computed(() =>
  categories.value.find((c) => c.slug === slug.value)
)

const collectionProducts = computed(() =>
  products.value.filter((p) => p.categorySlug === slug.value)
)

useSeoMeta({
  title: () => `${currentCategory.value?.title || 'Collection'} — Douceur Boréale`,
  description: () => currentCategory.value?.description || 'Collection de literie Douceur Boréale.'
})
</script>
