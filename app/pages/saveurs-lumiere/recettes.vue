<template>
  <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
    <div class="space-y-4 border-b border-[#163329]/15 pb-8">
      <span class="px-3.5 py-1 rounded-full text-xs font-bold bg-[#F4A21B] text-[#163329]">
        Inspirations Culinaires &amp; Transmission
      </span>
      <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-[#163329]">
        Idées d’associations autour du panier Saveurs Lumière
      </h1>
      <p class="text-base text-[#163329]/80 max-w-3xl leading-relaxed">
        Ces fiches d’inspiration relient les catégories de l’épicerie aux préparations familiales courantes. Conformément à notre charte d’authenticité, les recettes détaillées et leurs attributions régionales seront publiées après validation éditoriale par la fondatrice.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <article
        v-for="item in inspirations"
        :key="item.title"
        class="flex flex-col rounded-3xl overflow-hidden bg-white border border-[#163329]/15"
      >
        <div class="aspect-[4/3] overflow-hidden bg-[#F3E4CB] relative">
          <img
            :src="item.image"
            :alt="item.title"
            width="600"
            height="450"
            loading="lazy"
            class="w-full h-full object-cover"
          />
          <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#163329]/85 text-[#FFF6E8]">
            Inspiration culinaire (Concept)
          </span>
        </div>

        <div class="p-6 flex-1 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <h2 class="font-display font-bold text-xl text-[#163329]">
              {{ item.title }}
            </h2>
            <p class="text-sm text-[#163329]/80 leading-relaxed">
              {{ item.description }}
            </p>
          </div>

          <div class="pt-3 border-t border-[#163329]/10 space-y-2">
            <span class="block text-xs font-bold text-[#115A37]">
              Ingrédients du rayon associés :
            </span>
            <div class="flex flex-wrap gap-1.5">
              <NuxtLink
                v-for="link in item.links"
                :key="link.to"
                :to="link.to"
                class="px-2.5 py-1 rounded-lg bg-[#F3E4CB] text-[#163329] text-xs font-semibold hover:bg-[#F4A21B]"
              >
                {{ link.label }} →
              </NuxtLink>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'saveurs'
})

useSeoMeta({
  title: 'Inspirations Culinaires — Saveurs Lumière',
  description:
    'Associations d’ingrédients et inspirations culinaires autour du gari, de l’huile de palme rouge, des graines d’egusi, du bissap et de la banane plantain.'
})

const inspirations = [
  {
    title: 'Autour de la Sauce Egusi & du Manioc',
    description:
      'Associez les graines de courge moulues (egusi) mijotées avec une touche d’huile de palme rouge, des crevettes séchées ou du poisson fumé, servies avec une semoule de manioc (eba/gari).',
    image: '/images/saveurs-lumiere/Farines_cereales/SL-001_gari_et_racine_de_manioc.webp',
    links: [
      { label: 'Graines Egusi', to: '/saveurs-lumiere/produit/graines-de-courge-egusi-pistaches-africaines' },
      { label: 'Gari & Manioc', to: '/saveurs-lumiere/produit/gari-semoule-et-farine-de-manioc' },
      { label: 'Huile de palme', to: '/saveurs-lumiere/produit/huile-de-palme-rouge-traditionnelle' }
    ]
  },
  {
    title: 'Bananes Plantain Dorées & Piments du Terroir',
    description:
      'Les bananes plantain mûres coupées en rondelles et dorées s’accompagnent d’une sauce pimentée préparée à partir de piments rouges séchés et d’épices aromatiques.',
    image: '/images/saveurs-lumiere/Produits_vivriers/SL-021_bananes_plantain_et_rondelles.webp',
    links: [
      { label: 'Bananes plantain', to: '/saveurs-lumiere/produit/bananes-plantain-et-vivriers-frais' },
      { label: 'Piments & Épices', to: '/saveurs-lumiere/produit/piments-rouges-seches-et-epices-du-terroir' }
    ]
  },
  {
    title: 'Infusion Rafraîchissante de Fleurs de Bissap',
    description:
      'Les calices d’hibiscus séchés infusés lentement donnent une boisson rubis acidulée, idéale pour accompagner les repas de fête ou le quotidien familial.',
    image: '/images/saveurs-lumiere/Epices_et_aromates/SL-030_bissap_et_boisson_rouge.webp',
    links: [
      { label: 'Fleurs de Bissap', to: '/saveurs-lumiere/produit/fleurs-de-bissap-hibiscus-sechees' }
    ]
  }
]
</script>
