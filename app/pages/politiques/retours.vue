<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
    <div class="space-y-3 border-b border-[#080c82]/10 pb-6 text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <svg class="w-3.5 h-3.5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
          <path d="M8 16H3v5" />
        </svg>
        <span>Satisfaction &amp; Sérénité</span>
      </span>
      <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#051A47]">
        Politique de retours &amp; échanges
      </h1>
      <p class="text-sm sm:text-base text-[#6588A8]">
        Une démarche claire et bienveillante pour vos échanges de taille ou de nuance.
      </p>
    </div>

    <div class="space-y-6 text-sm sm:text-base text-[#051A47] leading-relaxed">
      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          1. Échange de taille ou de nuance
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Vous vous êtes trompé de dimension (Simple, Double, Queen ou King) ou préférez changer de couleur ? Vous disposez de 30 jours suivant la réception pour demander un échange. L'article doit être dans son état d'origine, non lavé et dans son emballage d'origine.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          2. Comment initier un retour ?
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Contactez simplement notre atelier via notre formulaire de contact ou par courriel en mentionnant votre numéro de commande. Notre équipe vous fournira un bon d’expédition prépayé pour faciliter le renvoi.
        </p>
      </div>

      <div class="p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
        <h2 class="text-xl font-bold text-[#051A47]">
          3. Remboursements
        </h2>
        <p class="text-sm text-[#6588A8] leading-relaxed">
          Dès réception et inspection de votre article à notre atelier de Montréal, le remboursement est crédité sur le moyen de paiement utilisé sous 3 à 5 jours ouvrables, conformément à la Loi sur la protection du consommateur du Québec.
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
  title: 'Politique de retours & échanges — Douceur Boréale',
  description: 'Conditions d’échanges de taille et de retours pour la literie en satin de bambou Douceur Boréale.'
})
</script>
