<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
    <div class="space-y-3 border-b border-[#080c82]/10 pb-6 text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <svg class="w-3.5 h-3.5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
        <span>Expédition Soignée · Montréal</span>
      </span>
      <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#051A47]">
        Politique de livraison
      </h1>
      <p class="text-sm sm:text-base text-[#6588A8]">
        Toutes les informations sur nos emballages zéro plastique, nos transporteurs et nos délais au Québec et au Canada.
      </p>
    </div>

    <div class="space-y-6 text-sm sm:text-base text-[#051A47] leading-relaxed">
      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47] flex items-center gap-2">
          <span>01</span>
          <span>Livraison offerte dès 100 $ CAD</span>
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Pour toute commande d’un montant égal ou supérieur à 100 $ CAD avant taxes, la livraison standard avec numéro de suivi est intégralement offerte partout au Québec et au Canada. Pour les commandes inférieures, un tarif forfaitaire fixe de 15,00 $ CAD s’applique.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47] flex items-center gap-2">
          <span>02</span>
          <span>Délais de préparation &amp; d'acheminement</span>
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Vos parures sont préparées à notre atelier de Montréal sous 24 à 48 heures ouvrables. L'acheminement s'effectue par Postes Canada (ou transporteur équivalent) sous 2 à 5 jours ouvrables pour le Québec et l'Ontario, et 4 à 8 jours pour le reste des provinces canadiennes.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47] flex items-center gap-2">
          <span>03</span>
          <span>Emballage écoresponsable zéro plastique</span>
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Fidèles à nos valeurs de pureté végétale, nos draps sont emballés dans du papier de soie protecteur et expédiés dans une boîte en carton recyclé fermée par un ruban adhésif kraft sans solvant, ornée de notre autocollant coussin signature zz.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Politique de livraison — Douceur Boréale',
  description: 'Modalités de livraison et expédition au Québec et au Canada pour la literie en satin de bambou Douceur Boréale.'
})
</script>
