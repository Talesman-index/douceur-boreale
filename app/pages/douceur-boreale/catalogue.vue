<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
    <!-- Fil d'Ariane & En-tête -->
    <div class="space-y-4 border-b border-[#B0DEFF]/30 pb-8">
      <nav aria-label="Fil d’Ariane" class="text-xs text-[#6588A8] flex items-center gap-2">
        <NuxtLink to="/douceur-boreale" class="hover:text-[#051A47] transition-colors">Accueil</NuxtLink>
        <span>/</span>
        <span class="font-semibold text-[#051A47]">Draps en Bambou</span>
      </nav>

      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2 max-w-2xl">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5FF] text-[#051A47] text-xs font-bold uppercase tracking-widest">
            <span>✦</span>
            <span>100% Draps en Viscose de Bambou Certifiée</span>
          </div>
          <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#051A47] tracking-tight">
            Nos Draps en Satin de Bambou
          </h1>
          <p class="text-sm sm:text-base text-[#6588A8]">
            Tissage soyeux 300 fils et thermorégulation active 4 saisons. Sélectionnez votre taille de lit (Simple, Double, Queen, King) et votre nuance boréale.
          </p>
        </div>
        <span class="px-4 py-2 rounded-full text-xs font-bold bg-[#EAF5FF] text-[#12369C] self-start md:self-auto border border-[#B0DEFF]/50 shadow-2xs">
          {{ filteredProducts.length }} parure(s) de draps disponible(s)
        </span>
      </div>
    </div>

    <!-- Barre de Filtres Studio Matte (100% Draps en Bambou) -->
    <section
      aria-label="Filtres du catalogue de draps en bambou"
      class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <!-- Recherche -->
      <div>
        <label for="db-search" class="block text-xs font-bold text-[#051A47] mb-1.5 uppercase tracking-wider">
          Recherche de draps
        </label>
        <input
          id="db-search"
          v-model="searchQuery"
          type="search"
          name="q"
          autocomplete="off"
          placeholder="Blanc craie, bleu nuit, vert sauge…"
          class="w-full px-4 py-2.5 rounded-full border border-[#B0DEFF]/60 bg-[#F0F7FF] text-xs font-medium text-[#051A47] placeholder-[#6588A8] focus:outline-none focus:ring-2 focus:ring-[#12369C] focus:bg-white transition-all"
        />
      </div>

      <!-- Taille -->
      <div>
        <label for="db-size" class="block text-xs font-bold text-[#051A47] mb-1.5 uppercase tracking-wider">
          Taille de draps
        </label>
        <div class="relative">
          <select
            id="db-size"
            v-model="selectedSize"
            name="taille"
            class="w-full appearance-none pl-4 pr-10 py-2.5 rounded-full border border-[#B0DEFF]/60 bg-[#F0F7FF] text-xs font-medium text-[#051A47] focus:outline-none focus:ring-2 focus:ring-[#12369C] focus:bg-white transition-all cursor-pointer"
          >
            <option value="toutes">Toutes les tailles (Simple à King)</option>
            <option value="Simple">Simple</option>
            <option value="Double">Double</option>
            <option value="Queen">Queen (Populaire)</option>
            <option value="King">King</option>
          </select>
          <svg
            class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#051A47]/70"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path d="M5.5 7.5L10 12l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>

      <!-- Couleur -->
      <div>
        <label for="db-color" class="block text-xs font-bold text-[#051A47] mb-1.5 uppercase tracking-wider">
          Nuance Boréale
        </label>
        <div class="relative">
          <select
            id="db-color"
            v-model="selectedColor"
            name="couleur"
            class="w-full appearance-none pl-4 pr-10 py-2.5 rounded-full border border-[#B0DEFF]/60 bg-[#F0F7FF] text-xs font-medium text-[#051A47] focus:outline-none focus:ring-2 focus:ring-[#12369C] focus:bg-white transition-all cursor-pointer"
          >
            <option value="toutes">Toutes les nuances</option>
            <option value="Craie">Blanc Craie</option>
            <option value="Bleu Nuit">Bleu Nuit</option>
            <option value="Sauge">Vert Sauge</option>
            <option value="Fleur Ambre">Botanique Ambre</option>
            <option value="Ivoire Coton">Ivoire Coton</option>
            <option value="Sable Boréal">Sable Boréal</option>
            <option value="Gris Perle">Gris Perle</option>
          </select>
          <svg
            class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#051A47]/70"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <path d="M5.5 7.5L10 12l4.5-4.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </section>

    <!-- Grille Produits -->
    <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <CommerceProductCard
        v-for="prod in filteredProducts"
        :key="prod.id"
        :product="prod"
        :category-label="getCategoryTitle(prod.categorySlug)"
      />
    </div>

    <!-- État Vide -->
    <div
      v-else
      class="py-16 px-6 rounded-3xl bg-white border border-[#B0DEFF]/40 text-center space-y-4 shadow-xs"
    >
      <p class="font-sans font-bold text-2xl text-[#051A47]">
        Aucun ensemble ne correspond à ces critères.
      </p>
      <p class="text-sm text-[#6588A8] max-w-md mx-auto">
        Réinitialisez les filtres de taille, de couleur ou d’option de couette pour afficher toute la collection de draps Douceur Boréale.
      </p>
      <button
        type="button"
        class="px-6 py-3 rounded-full bg-[#051A47] hover:bg-[#12369C] text-white text-xs font-bold uppercase tracking-wider btn-press transition-colors shadow-md"
        @click="resetFilters"
      >
        Réinitialiser les filtres
      </button>
    </div>

    <!-- Bannière de réassurance boréale -->
    <section class="pt-8 border-t border-[#B0DEFF]/30">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/30 text-center space-y-3">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-[#EAF5FF] text-emerald-600 flex items-center justify-center shadow-xs">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2.5.5 4-1 9.5A7 7 0 0 1 11 20z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6" />
            </svg>
          </div>
          <h3 class="font-bold text-base text-[#051A47]">100% Satin de Bambou</h3>
          <p class="text-xs text-[#6588A8]">Tissage satin 300 fils soyeux, hypoallergénique et d'une douceur aérienne incomparable.</p>
        </div>
        <div class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/30 text-center space-y-3">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-[#EAF5FF] text-[#080c82] flex items-center justify-center shadow-xs">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
              <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
              <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
            </svg>
          </div>
          <h3 class="font-bold text-base text-[#051A47]">Thermorégulation 4 Saisons</h3>
          <p class="text-xs text-[#6588A8]">Sensation de fraîcheur en été, douceur tempérée et chaude au cœur de l'hiver.</p>
        </div>
        <div class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/30 text-center space-y-3">
          <div class="w-12 h-12 mx-auto rounded-2xl bg-[#EAF5FF] text-[#080c82] flex items-center justify-center shadow-xs">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
          </div>
          <h3 class="font-bold text-base text-[#051A47]">Expédition Express Gratuite</h3>
          <p class="text-xs text-[#6588A8]">Livraison offerte dès 100 $ partout au Québec et au Canada depuis notre atelier.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Category, Product } from '../../../shared/types/commerce'

definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Catalogue Literie Bambou — Douceur Boréale',
  description:
    'Parcourez le catalogue Douceur Boréale : ensembles de draps Simple, Double, Queen et King, housses de couette et draps-housses pour lit de bébé.'
})

const route = useRoute()
const router = useRouter()

const searchQuery = ref((route.query.q as string) || '')
const selectedCategory = ref((route.query.category as string) || 'toutes')
const selectedSize = ref((route.query.taille as string) || 'toutes')
const selectedColor = ref((route.query.couleur as string) || 'toutes')
const selectedConfig = ref((route.query.configuration as string) || 'toutes')

// Synchroniser l'URL avec l'état des filtres (Web Design Guidelines)
watch([searchQuery, selectedCategory, selectedSize, selectedColor, selectedConfig], () => {
  const query: Record<string, string> = {}
  if (searchQuery.value) query.q = searchQuery.value
  if (selectedCategory.value !== 'toutes') query.category = selectedCategory.value
  if (selectedSize.value !== 'toutes') query.taille = selectedSize.value
  if (selectedColor.value !== 'toutes') query.couleur = selectedColor.value
  if (selectedConfig.value !== 'toutes') query.configuration = selectedConfig.value
  router.replace({ query })
})

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'douceur-boreale' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const allProducts = computed<Product[]>(() => data.value?.products || [])

const filteredProducts = computed(() => {
  return allProducts.value.filter((p) => {
    if (p.beddingMeta?.isBabyProduct) return false
    if (p.categorySlug !== 'draps-et-ensembles') return false
    if (selectedCategory.value !== 'toutes' && p.categorySlug !== selectedCategory.value) {
      return false
    }
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase()
      const matchText =
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      if (!matchText) return false
    }
    if (selectedSize.value !== 'toutes') {
      if (!p.variants.some((v) => v.options.taille === selectedSize.value)) return false
    }
    if (selectedColor.value !== 'toutes') {
      if (!p.variants.some((v) => v.options.couleur === selectedColor.value)) return false
    }
    if (selectedConfig.value !== 'toutes') {
      if (!p.variants.some((v) => v.options.configuration === selectedConfig.value)) return false
    }
    return true
  })
})

function getCategoryTitle(slug: string) {
  return categories.value.find((c) => c.slug === slug)?.title || 'Douceur Boréale'
}

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'toutes'
  selectedSize.value = 'toutes'
  selectedColor.value = 'toutes'
  selectedConfig.value = 'toutes'
}

const galleryThumbnails = [
  { code: 'DB-025 (HR)', label: 'Draps ivoire sur lit', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp' },
  { code: 'DB-023 (HR)', label: 'Draps vert sauge chambre', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.webp' },
  { code: 'DB-022 (HR)', label: 'Draps bleu nuit studio', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.webp' },
  { code: 'DB-024 (HR)', label: 'Drap-housse bébé ivoire', webp: '/images/douceur-boreale/Literie_bebe/DB-024_drap_housse_bebe_ivoire_chambre.webp' },
  { code: 'DB-001', label: 'Ensemble ivoire plié', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-001_ensemble_de_draps_ivoire_plies.webp' },
  { code: 'DB-002', label: 'Draps vert sauge sur lit', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-002_draps_vert_sauge_sur_lit.webp' },
  { code: 'DB-003', label: 'Draps sable sur lit', webp: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.webp' },
  { code: 'DB-004', label: 'Housse de couette ivoire', webp: '/images/douceur-boreale/Couettes_et_housses/DB-004_literie_ivoire_avec_housse_de_couette.webp' },
  { code: 'DB-005', label: 'Détail drap-housse gris', webp: '/images/douceur-boreale/Details_textiles/DB-005_detail_drap_housse_gris_clair.webp' },
  { code: 'DB-006', label: 'Drap-housse bébé beige', webp: '/images/douceur-boreale/Literie_bebe/DB-006_drap_housse_bebe_beige.webp' },
  { code: 'DB-013', label: 'Couette blanche roulée', webp: '/images/douceur-boreale/Couettes_et_housses/DB-013_couette_blanche_roulee.webp' },
  { code: 'DB-015', label: 'Macro tissu vert sauge', webp: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp' }
]
</script>
