<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
    <div class="space-y-3 border-b border-[#080c82]/10 pb-6 text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <svg class="w-3.5 h-3.5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <span>Conformité Loi 25 · Québec</span>
      </span>
      <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#051A47]">
        Politique de confidentialité
      </h1>
      <p class="text-sm sm:text-base text-[#6588A8]">
        Protection de vos renseignements personnels et transparence totale chez Douceur Boréale.
      </p>
    </div>

    <div class="space-y-6 text-sm sm:text-base text-[#051A47] leading-relaxed">
      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          1. Collecte minimale &amp; finalité
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Douceur Boréale ne recueille que les renseignements personnels strictement nécessaires au traitement de vos commandes de literie (nom, adresse de livraison, adresse courriel et numéro de téléphone pour le suivi de colis).
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          2. Aucune donnée bancaire stockée
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Nous n'avons jamais accès à vos numéros de carte de crédit. Tous les paiements sont traités de manière sécurisée par des passerelles certifiées PCI-DSS de niveau 1 conformes aux normes bancaires les plus strictes.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          3. Vos droits &amp; Loi 25 au Québec
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Conformément à la Loi 25 sur la protection des renseignements personnels au Québec, vous bénéficiez d'un droit d'accès, de rectification et de suppression de vos données personnelles à tout moment en contactant notre responsable de la confidentialité.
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
  title: 'Politique de confidentialité — Douceur Boréale',
  description: 'Protection des renseignements personnels et respect de la Loi 25 au Québec par Douceur Boréale.'
})
</script>
