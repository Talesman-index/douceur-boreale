<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
    <!-- En-tête -->
    <div class="space-y-4 text-center max-w-3xl mx-auto">
      <span class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <span>✦</span>
        <span>Maison de Literie · Montréal, Québec</span>
      </span>
      <h1 class="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#051A47]">
        Dormir sur un nuage, <span class="italic font-normal">365 nuits par an.</span>
      </h1>
      <p class="text-base sm:text-lg text-[#6588A8] leading-relaxed font-normal">
        Douceur Boréale est née à Montréal d’une quête simple : imaginer des draps d'une douceur absolue qui régulent naturellement la température corporelle, pour survivre aux canicules d’été comme aux nuits glaciales de janvier québécois.
      </p>
    </div>

    <!-- Image d’ambiance atelier & lit nuage -->
    <div class="relative w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-lg border border-[#B0DEFF]/40 bg-[#0A193B]">
      <img
        src="/images/douceur-boreale/bento_03_lit_douceur.webp"
        alt="Lit habillé de draps en satin de bambou Douceur Boréale flottant sur un nuage"
        class="w-full h-full object-cover"
        width="1400"
        height="600"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-[#051A47]/80 via-transparent to-transparent flex items-end p-6 sm:p-10">
        <p class="text-white text-lg sm:text-xl font-medium tracking-tight">
          « Le confort thermique et la pureté végétale au cœur de chaque nuit. »
        </p>
      </div>
    </div>

    <!-- Nos 3 Piliers de Création -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <span class="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#12369C] flex items-center justify-center font-bold text-sm">
          01
        </span>
        <h2 class="text-xl font-bold text-[#051A47]">
          Le Satin de Bambou Pur
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Nous utilisons exclusivement 100% de viscose issue de cellulose de bambou certifiée OEKO-TEX® Standard 100. Tissé en 300 fils pour une caresse soyeuse qui ne glisse pas et s’adoucit lavage après lavage.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <span class="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#12369C] flex items-center justify-center font-bold text-sm">
          02
        </span>
        <h2 class="text-xl font-bold text-[#051A47]">
          Thermorégulation Active
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          La fibre micro-perforée évacue l’humidité 3 fois plus vite que le coton standard. Finis les réveils en sueur ou les frissons nocturnes : votre corps reste à son équilibre idéal.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <span class="w-10 h-10 rounded-2xl bg-[#EAF5FF] text-[#12369C] flex items-center justify-center font-bold text-sm">
          03
        </span>
        <h2 class="text-xl font-bold text-[#051A47]">
          Expédié de Montréal
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Chaque parure est préparée avec soin et pliée à la main dans une boîte en carton recyclé sans aucun plastique, avec notre étiquette coussin signature zz. Livraison offerte dès 100 $.
        </p>
      </div>
    </div>

    <!-- Engagement & Invitation au Catalogue -->
    <div class="p-8 sm:p-12 rounded-3xl bg-[#0b0e4c] text-[#fff5ed] flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
      <div class="space-y-3 max-w-xl">
        <span class="text-xs font-bold uppercase tracking-widest text-[#B0DEFF]">
          L'Expérience Douceur Boréale
        </span>
        <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Prêt à transformer vos nuits ?
        </h2>
        <p class="text-sm text-[#fff5ed]/80 leading-relaxed">
          Explorez nos nuances boréales (Ivoire, Sauge, Bleu Nuit, Sable) disponibles dans toutes les tailles de lit.
        </p>
      </div>
      <NuxtLink
        to="/douceur-boreale/catalogue"
        class="px-8 py-4 rounded-full bg-[#fff5ed] text-[#0b0e4c] hover:bg-[#dfe9ff] text-sm font-bold uppercase tracking-wider transition-colors shadow-md btn-press shrink-0"
      >
        Découvrir la collection →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Notre Histoire — Douceur Boréale',
  description: 'L’Atelier Douceur Boréale à Montréal : literie en satin de bambou pur 300 fils certifiée OEKO-TEX® pour un confort 4 saisons au Québec.'
})
</script>
