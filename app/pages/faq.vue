<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
    <!-- En-tête -->
    <div class="space-y-3 border-b border-[#080c82]/10 pb-8 text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <span>✦</span>
        <span>Aide &amp; Conseils d’Experts</span>
      </span>
      <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#051A47]">
        Foire aux questions Douceur Boréale
      </h1>
      <p class="text-sm sm:text-base text-[#6588A8] leading-relaxed">
        Tout ce que vous devez savoir sur la science de nos draps en satin de bambou, nos dimensions et leur entretien.
      </p>
    </div>

    <div class="space-y-8">
      <section v-for="group in faqGroups" :key="group.title" class="space-y-4">
        <h2 class="text-lg font-bold text-[#051A47] border-b border-[#B0DEFF]/30 pb-2">
          {{ group.title }}
        </h2>
        <div class="space-y-3">
          <details
            v-for="item in group.items"
            :key="item.q"
            class="group rounded-2xl bg-white border border-[#B0DEFF]/40 p-5 shadow-xs transition-all hover:border-[#12369C]"
          >
            <summary class="font-bold text-sm sm:text-base text-[#051A47] cursor-pointer list-none flex items-center justify-between gap-4">
              <span>{{ item.q }}</span>
              <span class="text-xl leading-none text-[#12369C] transition-transform group-open:rotate-45">+</span>
            </summary>
            <p class="mt-3 text-xs sm:text-sm text-[#6588A8] leading-relaxed">
              {{ item.a }}
            </p>
          </details>
        </div>
      </section>
    </div>

    <!-- Bannière contact si question non répondue -->
    <div class="p-8 rounded-3xl bg-[#EEF3FF] border border-[#B0DEFF]/40 text-center space-y-3">
      <h3 class="text-lg font-bold text-[#051A47]">Vous avez une question spécifique ?</h3>
      <p class="text-xs sm:text-sm text-[#6588A8]">Notre équipe d'experts du sommeil à Montréal se fera un plaisir de vous conseiller.</p>
      <NuxtLink
        to="/contact"
        class="inline-block px-6 py-2.5 rounded-full bg-[#051A47] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#12369C] transition-colors shadow-xs btn-press"
      >
        Écrire à notre atelier →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Foire Aux Questions (FAQ) — Douceur Boréale',
  description: 'Toutes les réponses sur nos draps en satin de bambou 300 fils, le lavage à 30°C, les bonnets 16 po et la livraison au Québec.'
})

const faqGroups = [
  {
    title: '1. La Fibre de Bambou & Le Confort',
    items: [
      {
        q: 'Pourquoi choisir le satin de bambou plutôt que le coton ou le lin ?',
        a: 'Le satin de bambou 300 fils offre une thermorégulation active naturelle : il évacue l’humidité 3 fois plus vite que le coton et procure une sensation soyeuse immédiate, sans la rugosité initiale du lin ni le froissement permanent.'
      },
      {
        q: 'Est-ce adapté aux personnes qui ont chaud la nuit ?',
        a: 'Absolument. La structure micro-perforée de la viscose de bambou évacue l’excès de chaleur corporelle pour maintenir un environnement tempéré et frais, idéal contre les sueurs nocturnes.'
      },
      {
        q: 'Vos draps sont-ils certifiés sans produits chimiques ?',
        a: 'Oui, tous nos textiles sont certifiés OEKO-TEX® Standard 100, garantissant l’absence totale de substances nocives pour la peau, les cheveux et les personnes allergiques.'
      }
    ]
  },
  {
    title: '2. Tailles, Matelas & Compatibilité',
    items: [
      {
        q: 'Vos draps conviennent-ils aux matelas très épais ?',
        a: 'Oui. Nos draps-housses intègrent un bonnet très profond de 16 pouces (40 cm) équipé d’un élastique renforcé à 360°, maintenant le drap fermement en place même sur matelas avec surmatelas.'
      },
      {
        q: 'Quelles sont les tailles disponibles ?',
        a: 'Nos ensembles sont confectionnés pour les lits Simple (Twin), Double (Full), Queen, King ainsi que pour les lits de bébé (Crib standard).'
      }
    ]
  },
  {
    title: '3. Entretien & Durabilité',
    items: [
      {
        q: 'Comment laver mes draps en satin de bambou ?',
        a: 'Lavez-les simplement en machine à l’eau froide (30 °C max) au cycle délicat avec une lessive douce. Évitez l’eau de Javel et les adoucissants chimiques qui alourdissent la fibre.'
      },
      {
        q: 'Faut-il repasser les draps ?',
        a: 'Zéro repassage requis ! Si vous étendez vos draps dès la fin du cycle de lavage ou les séchez à basse température, la fluidité naturelle du satin de bambou se défroisse d’elle-même.'
      }
    ]
  },
  {
    title: '4. Expédition & Retours au Québec',
    items: [
      {
        q: 'D’où sont expédiées les commandes ?',
        a: 'Toutes nos commandes sont préparées et expédiées depuis notre atelier à Montréal avec un emballage en carton recyclé zéro plastique.'
      },
      {
        q: 'La livraison est-elle gratuite ?',
        a: 'Oui, la livraison standard avec suivi est offerte partout au Québec et au Canada dès 100 $ d’achat.'
      }
    ]
  }
]
</script>
