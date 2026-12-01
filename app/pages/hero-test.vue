<template>
  <div class="min-h-screen bg-[#fff5ed] text-[#080c82] antialiased selection:bg-[#bbc0e3] selection:text-[#080c82]">
    <!-- ===================================================================
         HERO 1 : « DES MATINS DOUX, DÈS LE RÉVEIL. »
         Split éditorial lumineux 45/55 — photo réveil lumineux en draps blancs
         =================================================================== -->
    <section
      v-if="activeVariant === 1"
      id="hero-variant-1"
      class="hero-editorial hero-split relative overflow-hidden bg-[#fff5ed]"
      aria-labelledby="hero-v1-title"
    >
      <div class="max-w-[1440px] mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <!-- Colonne Texte (Gauche) -->
        <div class="lg:col-span-5 flex flex-col justify-center px-6 sm:px-10 lg:pl-14 lg:pr-10 py-12 lg:py-16 relative z-10">
          <div class="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#080c82]/[0.06] border border-[#080c82]/12 text-[11px] font-bold uppercase tracking-[0.16em] text-[#080c82] mb-6">
            <span class="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
            <span>Satin de bambou 300 fils · Montréal</span>
          </div>

          <h1
            id="hero-v1-title"
            class="font-sans text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold text-[#080c82] leading-[1.04] tracking-[-0.035em]"
          >
            Des matins doux,
            <span class="block italic font-extrabold text-[#2a38a8] mt-1">dès le réveil.</span>
          </h1>

          <p class="mt-6 text-base sm:text-lg text-[#39386b] leading-relaxed max-w-md font-normal">
            Glissez-vous dans une fraîcheur soyeuse qui respire avec vous toute la nuit — et transformez chaque lever en un vrai moment de légèreté.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <NuxtLink
              to="/catalogue"
              class="btn-press inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#080c82] text-[#fff5ed] text-sm font-bold tracking-[0.01em] hover:bg-[#161c9e] shadow-[0_12px_28px_rgba(8,12,130,0.22)] transition-colors"
            >
              <span>Découvrir les parures</span>
              <span aria-hidden="true">↗</span>
            </NuxtLink>
            <NuxtLink
              to="/notre-approche"
              class="btn-press inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white/80 text-[#080c82] border border-[#080c82]/20 text-sm font-bold hover:bg-white hover:border-[#080c82]/40 transition-colors"
            >
              <span>Notre savoir-faire</span>
            </NuxtLink>
          </div>

          <div class="mt-10 pt-6 border-t border-[#080c82]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#39386b]/90">
            <span>✓ 100 % viscose de bambou</span>
            <span>✓ Certifié OEKO-TEX®</span>
            <span>✓ Livraison offerte dès 120 $</span>
          </div>
        </div>

        <!-- Colonne Image (Droite) -->
        <div class="lg:col-span-7 relative min-h-[380px] lg:min-h-full p-4 sm:p-6 lg:p-8 flex items-center">
          <div class="relative w-full h-full rounded-[2rem] overflow-hidden shadow-[0_24px_60px_rgba(8,12,130,0.12)] border border-[#080c82]/8">
            <img
              src="/images/douceur-boreale/hero-editorial-reveil.webp"
              alt="Femme détendue s’étirant au réveil dans des draps en satin de bambou blanc ivoire Douceur Boréale"
              class="w-full h-full object-cover object-[52%_38%]"
              width="1024"
              height="682"
              fetchpriority="high"
            />
            <!-- Légère patine lumineuse bas-gauche pour l’étiquette flottante -->
            <div class="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080c82]/35 via-[#080c82]/10 to-transparent pointer-events-none" />
            <div class="absolute bottom-5 left-5 right-5 sm:right-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#fff5ed]/92 backdrop-blur-md border border-white/60 shadow-lg">
              <span class="w-2.5 h-2.5 rounded-full bg-[#080c82] shrink-0" />
              <div class="text-left">
                <p class="text-xs font-extrabold text-[#080c82] leading-tight">Parure Nuage · Blanc Ivoire</p>
                <p class="text-[11px] text-[#39386b] leading-tight">Frais l’été, enveloppant l’hiver</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         HERO 2 : « L’ÉTREINTE D’UN VRAI SOMMEIL. »
         Plein cadre lumineux exploitant l’espace négatif blanc à droite
         =================================================================== -->
    <section
      v-else-if="activeVariant === 2"
      id="hero-variant-2"
      class="hero-editorial relative overflow-hidden bg-[#f7f7f5]"
      aria-labelledby="hero-v2-title"
    >
      <!-- Photo plein cadre (cadrage optimisé pour dégager l’espace blanc à droite) -->
      <img
        src="/images/douceur-boreale/hero-editorial-oreiller.webp"
        alt="Femme endormie souriant paisiblement en enlaçant son oreiller blanc en satin de bambou"
        class="absolute inset-y-0 left-0 w-full lg:w-[76%] h-full object-cover object-[28%_35%] lg:object-[25%_38%]"
        width="1024"
        height="682"
        fetchpriority="high"
      />

      <!-- Voile doux sur la moitié droite pour fusionner harmonieusement le drap blanc vers l’ivoire -->
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: linear-gradient(90deg, rgba(255,245,237,0) 0%, rgba(255,245,237,0) 48%, rgba(255,245,237,0.88) 62%, rgba(255,245,237,1) 74%, rgba(255,245,237,1) 100%);"
        aria-hidden="true"
      />
      <!-- Voile mobile bas pour lecture impeccable sur petits écrans -->
      <div
        class="absolute inset-0 lg:hidden pointer-events-none"
        style="background: linear-gradient(180deg, rgba(255,245,237,0.05) 0%, rgba(255,245,237,0.75) 55%, rgba(255,245,237,0.96) 100%);"
        aria-hidden="true"
      />

      <!-- Contenu positionné sur l’espace libre à droite, sans chevaucher le sujet -->
      <div class="relative z-10 max-w-7xl mx-auto w-full h-full px-6 sm:px-10 lg:px-14 flex items-end lg:items-center justify-end pb-14 lg:pb-0">
        <div class="w-full lg:w-[41%] text-left">
          <p class="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#080c82]/75 mb-4">
            Douceur Boréale · Linge de lit en bambou
          </p>

          <h1
            id="hero-v2-title"
            class="font-sans text-4xl sm:text-5xl xl:text-[3.85rem] font-extrabold text-[#080c82] leading-[1.03] tracking-[-0.035em]"
          >
            L’étreinte d’un
            <span class="block italic font-extrabold mt-1">vrai sommeil.</span>
          </h1>

          <p class="mt-5 text-base sm:text-lg text-[#2c2f63] leading-relaxed max-w-md">
            Plus doux que le coton, naturellement thermorégulateur. Un cocon en satin de bambou 300 fils pensé pour apaiser les peaux sensibles, quatre saisons par année.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <NuxtLink
              to="/catalogue"
              class="btn-press inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#080c82] text-[#fff5ed] text-sm font-bold tracking-[0.01em] hover:bg-[#161c9e] shadow-[0_14px_32px_rgba(8,12,130,0.22)] transition-colors"
            >
              <span>Magasiner la literie</span>
              <span aria-hidden="true">↗</span>
            </NuxtLink>
            <NuxtLink
              to="/notre-approche"
              class="btn-press inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white/85 text-[#080c82] border border-[#080c82]/20 text-sm font-bold hover:bg-white transition-colors"
            >
              <span>Pourquoi le bambou ?</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         HERO 3 : « ON N’A PLUS ENVIE DE QUITTER SON LIT. »
         Plein cadre cinématique sur draps gris ardoise soyeux — texte ivoire à gauche
         =================================================================== -->
    <section
      v-else
      id="hero-variant-3"
      class="hero-editorial relative overflow-hidden bg-[#181f47]"
      aria-labelledby="hero-v3-title"
    >
      <!-- Photo plein cadre -->
      <img
        src="/images/douceur-boreale/hero-editorial-satin.webp"
        alt="Femme souriante enveloppée dans des draps en satin de bambou gris perle Douceur Boréale"
        class="absolute inset-0 w-full h-full object-cover object-[76%_42%] lg:object-[72%_45%]"
        width="2560"
        height="1707"
        fetchpriority="high"
      />

      <!-- Voile atmosphérique bleu nuit sur la gauche (laisse le visage 100 % lumineux à droite) -->
      <div
        class="absolute inset-0 pointer-events-none"
        style="background: linear-gradient(95deg, rgba(8,12,82,0.82) 0%, rgba(16,22,74,0.58) 42%, rgba(16,22,74,0.12) 66%, rgba(16,22,74,0) 82%);"
        aria-hidden="true"
      />
      <!-- Voile mobile -->
      <div
        class="absolute inset-0 lg:hidden pointer-events-none"
        style="background: linear-gradient(180deg, rgba(8,12,82,0.2) 0%, rgba(8,12,82,0.78) 65%, rgba(8,12,82,0.92) 100%);"
        aria-hidden="true"
      />

      <!-- Contenu positionné sur le drapé gris à gauche (sans surtitre, titre agrandi) -->
      <div class="relative z-10 max-w-7xl mx-auto w-full h-full px-6 sm:px-10 lg:px-14 flex items-end lg:items-center pb-14 lg:pb-0">
        <div class="w-full lg:w-[54%] text-left text-[#fff5ed]">
          <h1
            id="hero-v3-title"
            class="font-sans text-[2.75rem] sm:text-6xl xl:text-[4.65rem] font-extrabold text-[#fff5ed] leading-[1.01] tracking-[-0.038em] drop-shadow-[0_4px_24px_rgba(8,12,82,0.35)]"
          >
            On n’a plus envie de
            <span class="block italic font-extrabold text-[#c7e6ff] mt-1.5">quitter son lit.</span>
          </h1>

          <p class="mt-6 text-base sm:text-lg xl:text-[1.15rem] text-[#fff5ed]/90 leading-relaxed max-w-lg font-normal">
            Un tombé fluide, une fraîcheur immédiate au toucher et une douceur qui s’embellit lavage après lavage. Le confort 4 saisons signé Montréal.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <NuxtLink
              to="/catalogue"
              class="btn-press inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#fff5ed] text-[#080c82] text-sm font-bold tracking-[0.01em] hover:bg-white shadow-[0_14px_34px_rgba(8,12,82,0.3)] transition-colors"
            >
              <span>Découvrir la collection</span>
              <span aria-hidden="true">↗</span>
            </NuxtLink>
            <NuxtLink
              to="/catalogue"
              class="btn-press inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white/10 backdrop-blur-md text-[#fff5ed] border border-white/30 text-sm font-bold hover:bg-white/20 transition-colors"
            >
              <span>Voir les 6 teintes</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         BARRE DE SÉLECTION INTERACTIVE (masquée en mode ?clean=1)
         =================================================================== -->
    <div
      v-if="!isCleanPreview"
      class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 p-1.5 rounded-full bg-[#080c82]/95 backdrop-blur-xl text-[#fff5ed] shadow-[0_16px_40px_rgba(8,12,130,0.35)] border border-white/15"
      role="tablist"
      aria-label="Sélectionner une proposition de Hero"
    >
      <button
        v-for="item in variants"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="activeVariant === item.id"
        class="px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer"
        :class="activeVariant === item.id
          ? 'bg-[#fff5ed] text-[#080c82] shadow-sm'
          : 'text-[#fff5ed]/80 hover:text-white hover:bg-white/10'"
        @click="activeVariant = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useHead({
  title: 'Test Hero Éditorial — Douceur Boréale'
})

const route = useRoute()

const variants = [
  { id: 1, label: 'Option 1 · Réveil (Split)' },
  { id: 2, label: 'Option 2 · Oreiller (Clair)' },
  { id: 3, label: 'Option 3 · Satin Gris (Cinématique)' }
]

const initialVariant = Number(route.query.variant)
const activeVariant = ref<number>(
  initialVariant === 1 || initialVariant === 2 || initialVariant === 3 ? initialVariant : 1
)

const isCleanPreview = computed(() => route.query.clean === '1')

watch(
  () => route.query.variant,
  (val) => {
    const num = Number(val)
    if (num === 1 || num === 2 || num === 3) {
      activeVariant.value = num
    }
  }
)
</script>

<style scoped>
.hero-editorial {
  height: calc(100dvh - var(--app-header-height, 108px));
  min-height: 600px;
  max-height: 820px;
}

@media (max-width: 1023px) {
  .hero-editorial {
    height: auto;
    min-height: calc(100dvh - var(--app-header-height, 96px));
    max-height: none;
  }
}
</style>
