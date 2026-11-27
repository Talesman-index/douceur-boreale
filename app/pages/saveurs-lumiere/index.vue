<template>
  <div class="space-y-20 sm:space-y-28 pb-24">
    <!-- ===================================================================
         1. HÉRO AFFICHE SOLAIRE « TASTE THE CULTURE / CARTE D'AFRIQUE » (Design #4)
         =================================================================== -->
    <section
      class="relative overflow-hidden text-[#115A37] border-b-4 border-[#115A37]"
      :style="sunburstPosterStyle"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 space-y-10">
        <!-- Haut Gauche : Emblème de marque Saveurs Lumière style "Oúnjẹ Ìbílẹ̀ Mart" -->
        <div class="flex items-center justify-between gap-4">
          <div class="inline-flex items-center gap-3">
            <span class="w-11 h-11 rounded-2xl bg-[#115A37] text-[#F4A21B] flex items-center justify-center shadow-md">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </span>
            <div>
              <span class="block font-display font-extrabold text-xl sm:text-2xl text-[#115A37] leading-none border-b-2 border-[#115A37] pb-1" translate="no">
                Saveurs Lumière
              </span>
              <span class="block text-xs font-extrabold uppercase tracking-widest text-[#115A37] mt-1 text-right">
                Épicerie · Québec
              </span>
            </div>
          </div>

          <span class="px-4 py-1.5 rounded-full text-xs font-bold bg-[#115A37] text-[#FFF6E8] shadow-sm">
            Les Trois Lumières Boréales
          </span>
        </div>

        <!-- Titre Massif Vert Forêt + Sous-texte aligné à droite exactement comme "Taste the Culture!" -->
        <div class="max-w-4xl mx-auto space-y-4">
          <h1 class="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-[1.03] tracking-tight text-[#115A37] text-center">
            Les saveurs de chez nous, près de vous !
          </h1>

          <p class="text-base sm:text-xl font-medium text-[#163329] max-w-xl ml-auto text-center sm:text-right leading-relaxed">
            La cuisine africaine est bien plus qu’un repas : c’est une culture, un héritage et le goût de chez soi. Retrouvez vos produits vivriers avec <strong translate="no">Saveurs Lumière</strong> au Québec et gardez la tradition bien vivante.
          </p>
        </div>

        <!-- Centre du Poster : Carte de l'Afrique composée d'épices, vivriers et plat mijoté -->
        <div class="relative max-w-3xl mx-auto">
          <div class="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#115A37]/20 bg-[#E09119]">
            <img
              src="/images/saveurs-lumiere/afrique_epices_carte.jpg"
              alt="Carte de l'Afrique formée d'épices, gari, légumineuses, piments rouges et bol de plat traditionnel — Visuel d'illustration"
              width="1200"
              height="850"
              fetchpriority="high"
              class="w-full h-auto object-cover"
            />
            <span class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold bg-[#115A37]/90 text-[#FFF6E8]">
              Composition culinaire · Visuel d’illustration
            </span>
          </div>
        </div>

        <!-- Bas du Poster : Pilule Verte Foncée Centrée style "@ounjeibilemart" + Actions -->
        <div class="pt-4 flex flex-col items-center gap-6">
          <div class="inline-flex flex-wrap items-center justify-center gap-3 px-7 py-3.5 rounded-2xl bg-[#115A37] text-[#FFF6E8] shadow-xl">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-full bg-white text-[#115A37] flex items-center justify-center text-xs font-extrabold">
                QC
              </span>
              <span class="w-7 h-7 rounded-full bg-white text-[#115A37] flex items-center justify-center text-xs font-extrabold">
                6
              </span>
              <span class="w-7 h-7 rounded-full bg-[#F4A21B] text-[#163329] flex items-center justify-center text-xs font-extrabold">
                ★
              </span>
            </div>
            <span class="font-display font-bold text-base sm:text-lg tracking-wide" translate="no">
              @saveurslumiere · 6 Rayons Vivriers
            </span>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-4">
            <NuxtLink
              to="/saveurs-lumiere/catalogue"
              class="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#115A37] text-[#FFF6E8] text-sm font-bold hover:bg-[#163329] btn-press shadow-lg"
            >
              <span>Découvrir les 6 rayons de l’épicerie</span>
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </NuxtLink>

            <NuxtLink
              to="/saveurs-lumiere/recettes"
              class="px-7 py-4 rounded-full bg-white/90 text-[#115A37] border-2 border-[#115A37] text-sm font-bold hover:bg-white btn-press"
            >
              Inspirations culinaires
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         2. NAVIGATION RAPIDE PAR LES 6 CATÉGORIES D'ÉPICERIE
         =================================================================== -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2 max-w-2xl">
          <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-[#163329]">
            Nos 6 rayons vivriers &amp; épicerie
          </h2>
          <p class="text-sm sm:text-base text-[#163329]/80">
            Structure de rayons prête à accueillir les références officielles des fournisseurs sélectionnés au Québec.
          </p>
        </div>
        <NuxtLink
          to="/saveurs-lumiere/catalogue"
          class="text-sm font-bold text-[#115A37] hover:underline underline-offset-4 shrink-0"
        >
          Parcourir tout le catalogue →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/saveurs-lumiere/categories/${cat.slug}`"
          class="group flex items-center gap-4 p-4 rounded-2xl bg-white border-2 border-[#163329]/12 hover:border-[#115A37] transition-all shadow-xs"
        >
          <div class="w-20 h-20 rounded-xl overflow-hidden bg-[#F3E4CB] shrink-0">
            <img
              v-if="cat.heroImage"
              :src="cat.heroImage"
              :alt="cat.title"
              width="160"
              height="160"
              loading="lazy"
              class="w-full h-full object-cover card-zoom-img"
            />
          </div>
          <div class="min-w-0 flex-1 space-y-1">
            <h3 class="font-display font-bold text-base sm:text-lg text-[#163329] group-hover:text-[#115A37] truncate">
              {{ cat.title }}
            </h3>
            <p class="text-xs text-[#163329]/75 line-clamp-2 leading-relaxed">
              {{ cat.description }}
            </p>
            <span class="inline-block text-[11px] font-bold text-[#CB5B2C]">
              Explorer le rayon →
            </span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- ===================================================================
         3. PRODUITS PHARES DE DÉMONSTRATION
         =================================================================== -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div class="space-y-2 max-w-2xl">
        <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-[#163329]">
          Les essentiels du garde-manger
        </h2>
        <p class="text-sm sm:text-base text-[#163329]/80">
          Aperçu des fiches produits avec mentions d’allergènes, conditions de conservation et transparence sur l’origine.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <CommerceProductCard
          v-for="prod in featuredProducts"
          :key="prod.id"
          :product="prod"
          :category-label="getCategoryTitle(prod.categorySlug)"
        />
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
  title: 'Saveurs Lumière — Épicerie Africaine & Produits Vivriers au Québec',
  description:
    'Saveurs Lumière : les saveurs de chez nous, près de vous. Farines de manioc, gari, huile de palme rouge, épices, bissap, graines d’egusi, poissons fumés et bananes plantain.'
})

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'saveurs-lumiere' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const products = computed<Product[]>(() => data.value?.products || [])
const featuredProducts = computed<Product[]>(() => products.value.slice(0, 6))

function getCategoryTitle(slug: string) {
  return categories.value.find((c) => c.slug === slug)?.title || 'Saveurs Lumière'
}

// Fond rayonnant jaune-orange solaire fidèle au poster #4
const sunburstPosterStyle = {
  background: `
    radial-gradient(circle at 50% 45%, rgba(255, 217, 90, 0.94) 0%, rgba(244, 162, 27, 0.96) 55%, #E38409 100%),
    repeating-conic-gradient(from 0deg at 50% 45%, #F8B127 0deg 9deg, #F4A21B 9deg 18deg)
  `,
  backgroundBlendMode: 'overlay'
}
</script>
