<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
    <!-- Fil d'Ariane & En-tête -->
    <div class="space-y-4 border-b border-[#163329]/15 pb-8">
      <nav aria-label="Fil d’Ariane" class="text-xs text-[#163329]/70 flex items-center gap-2">
        <NuxtLink to="/" class="hover:underline">Portail</NuxtLink>
        <span>/</span>
        <NuxtLink to="/saveurs-lumiere" class="hover:underline" translate="no">Saveurs Lumière</NuxtLink>
        <span>/</span>
        <span class="font-bold text-[#163329]">Catalogue Épicerie &amp; Vivriers</span>
      </nav>

      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2 max-w-2xl">
          <h1 class="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#163329]">
            Rayons Saveurs Lumière
          </h1>
          <p class="text-sm sm:text-base text-[#163329]/80">
            Explorez nos 6 familles de produits vivriers et d’épicerie africaine. Les visuels affichés sont des concepts illustratifs en attente du catalogue fournisseur final.
          </p>
        </div>
        <span class="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#115A37] text-[#FFF6E8] self-start md:self-auto">
          {{ filteredProducts.length }} piste(s) produit(s)
        </span>
      </div>
    </div>

    <!-- Barre de Filtres & Rayons -->
    <section
      aria-label="Filtres de l’épicerie"
      class="p-5 rounded-2xl bg-[#F3E4CB]/75 border border-[#163329]/15 space-y-4"
    >
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Recherche -->
        <div>
          <label for="sl-search" class="block text-xs font-bold text-[#163329] mb-1.5">
            Rechercher un ingrédient
          </label>
          <input
            id="sl-search"
            v-model="searchQuery"
            type="search"
            name="q"
            autocomplete="off"
            placeholder="Gari, huile de palme, bissap, egusi…"
            class="w-full px-3.5 py-2 rounded-xl border border-[#163329]/25 bg-[#FFF6E8] text-sm text-[#163329] focus:outline-none focus:ring-2 focus:ring-[#115A37]"
          />
        </div>

        <!-- Famille / Rayon -->
        <div>
          <label for="sl-category" class="block text-xs font-bold text-[#163329] mb-1.5">
            Rayon / Famille d’aliments
          </label>
          <div class="relative">
            <select
              id="sl-category"
              v-model="selectedCategory"
              name="category"
              class="w-full appearance-none pl-3.5 pr-10 py-2 rounded-xl border border-[#163329]/25 bg-[#FFF6E8] text-sm text-[#163329] focus:outline-none focus:ring-2 focus:ring-[#115A37] cursor-pointer"
            >
              <option value="toutes">Tous les rayons (6 catégories)</option>
              <option v-for="cat in categories" :key="cat.slug" :value="cat.slug">
                {{ cat.title }}
              </option>
            </select>
            <svg
              class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#163329]/70"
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

        <!-- Mode de conservation -->
        <div>
          <label for="sl-storage" class="block text-xs font-bold text-[#163329] mb-1.5">
            Conservation &amp; Transport
          </label>
          <div class="relative">
            <select
              id="sl-storage"
              v-model="selectedStorage"
              name="storage"
              class="w-full appearance-none pl-3.5 pr-10 py-2 rounded-xl border border-[#163329]/25 bg-[#FFF6E8] text-sm text-[#163329] focus:outline-none focus:ring-2 focus:ring-[#115A37] cursor-pointer"
            >
              <option value="toutes">Tous modes de conservation</option>
              <option value="Sec / Température ambiante">Épicerie sèche (Température ambiante)</option>
              <option value="À confirmer">Produits séchés / Conditions spécifiques</option>
            </select>
            <svg
              class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#163329]/70"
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
      </div>

      <!-- Boutons rapides par catégorie -->
      <div class="flex flex-wrap gap-2 pt-1">
        <button
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors btn-press"
          :class="selectedCategory === 'toutes' ? 'bg-[#115A37] text-[#FFF6E8]' : 'bg-[#FFF6E8] text-[#163329] border border-[#163329]/20'"
          @click="selectedCategory = 'toutes'"
        >
          Tous les rayons
        </button>
        <button
          v-for="cat in categories"
          :key="cat.slug"
          type="button"
          class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors btn-press"
          :class="selectedCategory === cat.slug ? 'bg-[#115A37] text-[#FFF6E8]' : 'bg-[#FFF6E8] text-[#163329] border border-[#163329]/20'"
          @click="selectedCategory = cat.slug"
        >
          {{ cat.title }}
        </button>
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
      class="py-16 px-6 rounded-2xl bg-white/80 border border-[#163329]/15 text-center space-y-4"
    >
      <p class="font-display font-bold text-2xl text-[#163329]">
        Aucun produit trouvé dans ce rayon.
      </p>
      <button
        type="button"
        class="px-5 py-2.5 rounded-full bg-[#115A37] text-[#FFF6E8] text-xs font-bold btn-press"
        @click="resetFilters"
      >
        Afficher tous les rayons
      </button>
    </div>

    <!-- Galerie Conceptuelle des 22 Visuels Saveurs Lumière -->
    <section class="pt-12 border-t border-[#163329]/15 space-y-6">
      <div class="space-y-2 max-w-3xl">
        <span class="px-3 py-1 rounded-full text-xs font-bold bg-[#F4A21B] text-[#163329]">
          Registre Visuel MVP · Pack Saveurs Lumière (22 visuels)
        </span>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#163329]">
          Planche de démonstration des visuels générés par rayon
        </h2>
        <p class="text-xs sm:text-sm text-[#163329]/75 leading-relaxed">
          Les visuels comportant un emballage générique portent la mention « Packaging conceptuel à remplacer » dans le registre et seront remplacés par les photographies officielles des produits réellement importés.
        </p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <div
          v-for="img in saveursGallery"
          :key="img.code"
          class="p-2.5 rounded-xl bg-white border border-[#163329]/12 space-y-2"
        >
          <div class="aspect-square rounded-lg overflow-hidden bg-[#F3E4CB] relative">
            <img
              :src="img.webp"
              :alt="img.label"
              width="300"
              height="300"
              loading="lazy"
              class="w-full h-full object-cover"
            />
          </div>
          <div>
            <span class="block font-mono text-[10px] text-[#115A37] font-bold">{{ img.code }}</span>
            <span class="block text-xs font-medium text-[#163329] truncate">{{ img.label }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Category, Product } from '../../../shared/types/commerce'

definePageMeta({
  layout: 'saveurs'
})

useSeoMeta({
  title: 'Catalogue Épicerie Africaine & Vivriers — Saveurs Lumière',
  description:
    'Parcourez les 6 rayons Saveurs Lumière : Farines & céréales, Huiles & condiments, Épices & aromates, Graines & légumineuses, Produits séchés et Produits vivriers.'
})

const route = useRoute()
const router = useRouter()

const searchQuery = ref((route.query.q as string) || '')
const selectedCategory = ref((route.query.category as string) || 'toutes')
const selectedStorage = ref((route.query.storage as string) || 'toutes')

watch([searchQuery, selectedCategory, selectedStorage], () => {
  const query: Record<string, string> = {}
  if (searchQuery.value) query.q = searchQuery.value
  if (selectedCategory.value !== 'toutes') query.category = selectedCategory.value
  if (selectedStorage.value !== 'toutes') query.storage = selectedStorage.value
  router.replace({ query })
})

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'saveurs-lumiere' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const allProducts = computed<Product[]>(() => data.value?.products || [])

const filteredProducts = computed(() => {
  return allProducts.value.filter((p) => {
    if (selectedCategory.value !== 'toutes' && p.categorySlug !== selectedCategory.value) {
      return false
    }
    if (selectedStorage.value !== 'toutes' && p.groceryMeta?.storageCondition !== selectedStorage.value) {
      return false
    }
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase()
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }
    return true
  })
})

function getCategoryTitle(slug: string) {
  return categories.value.find((c) => c.slug === slug)?.title || 'Saveurs Lumière'
}

function resetFilters() {
  searchQuery.value = ''
  selectedCategory.value = 'toutes'
  selectedStorage.value = 'toutes'
}

const saveursGallery = [
  { code: 'SL-001', label: 'Gari et racine de manioc', webp: '/images/saveurs-lumiere/Farines_cereales/SL-001_gari_et_racine_de_manioc.webp' },
  { code: 'SL-013', label: 'Gari en bol et manioc', webp: '/images/saveurs-lumiere/Farines_cereales/SL-013_gari_en_bol_et_manioc.webp' },
  { code: 'SL-024', label: 'Farine de manioc blanche', webp: '/images/saveurs-lumiere/Farines_cereales/SL-024_farine_de_manioc_blanche.webp' },
  { code: 'SL-016', label: 'Huile de palme rouge', webp: '/images/saveurs-lumiere/Huiles_condiments/SL-016_huile_de_palme_en_bouteille.webp' },
  { code: 'SL-018', label: 'Piments rouges séchés', webp: '/images/saveurs-lumiere/Epices_et_aromates/SL-018_piments_rouges_seches.webp' },
  { code: 'SL-019', label: 'Assortiment épices en bols', webp: '/images/saveurs-lumiere/Epices_et_aromates/SL-019_assortiment_epices_en_bols.webp' },
  { code: 'SL-027', label: 'Piments & épices terroir', webp: '/images/saveurs-lumiere/Epices_et_aromates/SL-027_piments_et_epices_traditionnelles.webp' },
  { code: 'SL-030', label: 'Bissap & boisson rouge', webp: '/images/saveurs-lumiere/Epices_et_aromates/SL-030_bissap_et_boisson_rouge.webp' },
  { code: 'SL-031', label: 'Haricots cornille & rouges', webp: '/images/saveurs-lumiere/Legumineuses_graines/SL-031_haricots_cornille_et_rouges.webp' },
  { code: 'SL-025', label: 'Graines egusi', webp: '/images/saveurs-lumiere/Legumineuses_graines/SL-025_graines_egusi.webp' },
  { code: 'SL-017', label: 'Poissons fumés en panier', webp: '/images/saveurs-lumiere/Produits_seches/SL-017_poissons_fumes_en_panier.webp' },
  { code: 'SL-021', label: 'Bananes plantain fraîches', webp: '/images/saveurs-lumiere/Produits_vivriers/SL-021_bananes_plantain_et_rondelles.webp' }
]
</script>
