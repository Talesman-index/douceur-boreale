<template>
  <div class="db-approach-page bg-[#EEF3FF] text-[#080c82] min-h-screen antialiased selection:bg-[#bbc0e3] selection:text-[#080c82]">
    <!-- ===================================================================
         1. CARTE HERO SPLIT (NAVY + PHOTO LIFESTYLE + BADGE ZZ)
         =================================================================== -->
    <section class="bg-[#EEF3FF] px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-[2rem] overflow-hidden bg-[#0b0e4c] text-[#fff5ed] shadow-[0_30px_60px_-30px_rgba(11,14,76,0.55)]">
        <div class="p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
          <div class="space-y-5">
            <p class="flex flex-wrap items-center gap-2 text-xs text-[#fff5ed]/80">
              <span class="font-semibold text-[#fff5ed]">Savoir-faire</span>
              <span class="inline-flex gap-0.5" aria-hidden="true">
                <span v-for="s in 5" :key="s" class="w-4 h-4 rounded-[3px] bg-[#7fd4a8] text-[#0b0e4c] text-[10px] leading-4 text-center">★</span>
              </span>
              <span>Certifié OEKO-TEX® · Montréal</span>
            </p>

            <h1 class="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.03]">
              Un tissage pensé pour durer.<br />Et s’adoucir.
            </h1>

            <p class="text-base sm:text-lg text-[#fff5ed]/85 max-w-md leading-relaxed">
              De la fibre de bambou pure au satin 300 fils, chaque détail de nos parures est calibré pour offrir une glisse soyeuse, une fraîcheur 4 saisons et des nuits sans compromis.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-4">
            <NuxtLink
              to="/catalogue"
              class="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#fff5ed] text-[#0b0e4c] text-sm font-bold hover:bg-[#dfe9ff] transition-colors btn-press"
            >
              Trouver ma parure <span aria-hidden="true">→</span>
            </NuxtLink>
            <span class="text-sm text-[#b9c3ff]">Livraison offerte dès 120 $</span>
          </div>
        </div>

        <div class="relative min-h-[320px] md:min-h-[460px]">
          <img
            src="/images/douceur-boreale/hero-editorial-satin.webp"
            alt="Femme souriante enveloppée dans des draps en satin de bambou soyeux Douceur Boréale"
            width="2560"
            height="1707"
            fetchpriority="high"
            class="absolute inset-0 w-full h-full object-cover object-[72%_45%]"
          />
          <span class="db-zz-tag absolute bottom-5 right-5" aria-hidden="true">zz</span>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         2. L'ANATOMIE DE NOS DRAPS EN 4 CARTES VISUELLES
         =================================================================== -->
    <section class="bg-[#EEF3FF] px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24" aria-labelledby="savoir-faire-anatomie-title">
      <div class="max-w-6xl mx-auto space-y-8">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-2">
            <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Notre savoir-faire</span>
            <h2 id="savoir-faire-anatomie-title" class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82]">
              De la fibre jusqu’à votre chambre
            </h2>
          </div>
          <NuxtLink to="/catalogue" class="text-sm font-bold text-[#080c82] underline underline-offset-4">
            Voir toute la collection →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <!-- Carte 1 : Macro tissage 300 fils -->
          <article class="db-craft-card relative overflow-hidden">
            <img
              src="/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp"
              alt="Gros plan sur le tissage satin de bambou 300 fils vert sauge"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-b from-[#0b0e4c]/65 via-transparent to-[#0b0e4c]/30" />
            <div class="relative z-10 p-6 h-full flex flex-col justify-between">
              <h3 class="text-white text-[1.35rem] font-extrabold leading-[1.15] tracking-tight">
                Tissage satin 300 fils anti-friction
              </h3>
              <span class="db-story-chip self-start">Glisse soyeuse</span>
            </div>
          </article>

          <!-- Carte 2 : Bleu ciel illustré OEKO-TEX -->
          <article class="db-craft-card db-craft-card--sky flex flex-col overflow-hidden">
            <h3 class="pt-7 px-6 text-center text-[1.6rem] font-extrabold leading-[1.05] tracking-tight text-[#0b0e4c]">
              100 % viscose de bambou
            </h3>
            <img
              src="/images/douceur-boreale/generated/line_hug_pillow.jpg"
              alt="Illustration de personne enlaçant son oreiller doucement"
              loading="lazy"
              class="flex-1 min-h-0 w-full object-contain mix-blend-multiply px-6 py-2"
            />
            <div class="bg-[#0b0e4c] text-[#fff5ed] text-center text-xs font-bold py-4 px-4 tracking-wide">
              Certifié OEKO-TEX® Standard 100
            </div>
          </article>

          <!-- Carte 3 : Coupe québécoise bonnet profond -->
          <article class="db-craft-card relative overflow-hidden">
            <img
              src="/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp"
              alt="Parure de draps blanc ivoire parfaitement tendue sur un lit"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover"
            />
            <figure
              class="absolute inset-x-3 bottom-3 rounded-2xl backdrop-blur-md text-[#fff5ed] p-4 space-y-1.5 shadow-lg"
              style="background-color: rgba(11, 14, 76, 0.92);"
            >
              <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7fd4a8]">Coupe québécoise</p>
              <p class="text-[13px] leading-snug text-[#fff5ed]/95">
                Bonnet profond de 16 po avec élastique 360° renforcé qui reste bien en place toute la nuit.
              </p>
            </figure>
          </article>

          <!-- Carte 4 : Peau & cheveux au réveil -->
          <article class="db-craft-card relative overflow-hidden">
            <img
              src="/images/douceur-boreale/hero-editorial-reveil.webp"
              alt="Femme reposée s’étirant au réveil dans des draps en satin de bambou blanc"
              loading="lazy"
              class="absolute inset-0 w-full h-full object-cover object-center"
            />
            <figure
              class="absolute inset-x-3 bottom-3 rounded-2xl backdrop-blur-md text-[#fff5ed] p-4 space-y-1.5 shadow-lg"
              style="background-color: rgba(11, 14, 76, 0.92);"
            >
              <p class="text-[11px] font-bold uppercase tracking-[0.16em] text-[#b9c3ff]">Peau &amp; cheveux</p>
              <p class="text-[13px] leading-snug text-[#fff5ed]/95">
                Surface lisse sans friction : moins de frisottis, zéro pli d’oreiller au réveil et douceur pour peaux sensibles.
              </p>
            </figure>
          </article>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         3. LE COMPARATIF HONNÊTE (CRÈME + ILLUSTRATION CHAT + TABLEAU)
         =================================================================== -->
    <section class="bg-[#fff5ed] px-4 sm:px-6 lg:px-8 py-16 sm:py-24" aria-labelledby="savoir-faire-comparatif-title">
      <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-5 space-y-4">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Le comparatif honnête</span>
          <h2 id="savoir-faire-comparatif-title" class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82] leading-[1.05]">
            Pourquoi passer au bambou&nbsp;?
          </h2>
          <p class="text-[#39386b] leading-relaxed">
            Le coton retient la chaleur et finit par durcir, la microfibre étouffe la peau. Notre satin de bambou 300 fils réunit la douceur, la respirabilité et la durabilité dans un seul tissage.
          </p>
          <img
            src="/images/douceur-boreale/generated/line_sleeping_cat.png"
            alt="Illustration personne et chat endormis paisiblement sous la lune"
            class="w-72 sm:w-80 lg:w-[22rem] -ml-4 sm:-ml-6 mix-blend-multiply"
          />
        </div>

        <div class="lg:col-span-7 rounded-3xl bg-white border border-[#080c82]/10 shadow-[0_20px_50px_-30px_rgba(8,12,130,0.35)] overflow-hidden">
          <table class="w-full text-sm">
            <caption class="sr-only">Comparatif entre le satin de bambou Douceur Boréale, le coton classique et la microfibre</caption>
            <thead>
              <tr class="text-left">
                <th scope="col" class="p-4 font-semibold text-[#39386b]"></th>
                <th scope="col" class="p-4 text-center bg-[#080c82] text-[#fff5ed] font-bold">Douceur Boréale</th>
                <th scope="col" class="p-4 text-center font-semibold text-[#39386b]">Coton</th>
                <th scope="col" class="p-4 text-center font-semibold text-[#39386b]">Microfibre</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.label" class="border-t border-[#080c82]/8">
                <th scope="row" class="p-4 text-left font-medium text-[#080c82]">{{ row.label }}</th>
                <td class="p-4 text-center bg-[#080c82]/[0.04]">
                  <span class="db-check is-yes" aria-label="Oui">✓</span>
                </td>
                <td class="p-4 text-center">
                  <span
                    class="db-check"
                    :class="row.cotton ? 'is-yes-soft' : 'is-no'"
                    :aria-label="row.cotton ? 'Oui' : 'Non'"
                  >
                    {{ row.cotton ? '✓' : '–' }}
                  </span>
                </td>
                <td class="p-4 text-center">
                  <span
                    class="db-check"
                    :class="row.micro ? 'is-yes-soft' : 'is-no'"
                    :aria-label="row.micro ? 'Oui' : 'Non'"
                  >
                    {{ row.micro ? '✓' : '–' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         4. PENSÉ POUR LA VRAIE VIE (3 CARTES LINE-ART + CARTE COLIS ZZ)
         =================================================================== -->
    <section class="bg-[#EEF3FF] px-4 sm:px-6 lg:px-8 py-16 sm:py-24" aria-labelledby="savoir-faire-vrai-vie-title">
      <div class="max-w-6xl mx-auto space-y-10">
        <div class="text-center space-y-3 max-w-2xl mx-auto">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Conception &amp; entretien</span>
          <h2 id="savoir-faire-vrai-vie-title" class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82]">
            Simple à laver, fait pour durer
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article
            v-for="pillar in craftPillars"
            :key="pillar.title"
            class="rounded-3xl bg-white p-6 flex flex-col gap-4 border border-[#080c82]/8"
          >
            <div class="aspect-[4/3] rounded-2xl bg-[#f3f7ff] flex items-center justify-center overflow-hidden">
              <img
                :src="pillar.image"
                :alt="pillar.alt"
                class="h-full w-full object-contain mix-blend-multiply p-3"
              />
            </div>
            <h3 class="text-xl font-extrabold text-[#080c82]">{{ pillar.title }}</h3>
            <p class="text-sm text-[#39386b] leading-relaxed">{{ pillar.text }}</p>
          </article>
        </div>

        <!-- Carte Split Emballage & Atelier Montréal -->
        <div class="grid grid-cols-1 md:grid-cols-2 rounded-[2rem] overflow-hidden bg-white border border-[#080c82]/8">
          <div class="relative min-h-[280px]">
            <img
              src="/images/douceur-boreale/generated/box_zz.svg"
              alt="Illustration d’un colis en carton recyclé avec l’autocollant zz de Douceur Boréale"
              class="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div class="p-8 sm:p-12 flex flex-col justify-center gap-4">
            <span class="db-zz-tag self-start" aria-hidden="true">zz</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#080c82]">
              Expédié de Montréal, emballé sans plastique
            </h3>
            <p class="text-[#39386b] leading-relaxed">
              Zéro plastique à usage unique : chaque parure arrive pliée à la main dans sa pochette en satin de bambou réutilisable et sa boîte en carton recyclé.
            </p>
            <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm font-semibold text-[#080c82]">
              <li class="rounded-2xl bg-[#EEF3FF] px-4 py-3">Pochette tissu réutilisable</li>
              <li class="rounded-2xl bg-[#EEF3FF] px-4 py-3">Suivi Postes Canada</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         5. BANDEAU FINAL CONVERSION (NAVY SUR CRÈME)
         =================================================================== -->
    <section class="bg-[#fff5ed] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="max-w-6xl mx-auto rounded-[2rem] bg-[#080c82] text-[#fff5ed] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
        <div class="db-cta-glow" aria-hidden="true" />
        <div class="space-y-3 relative max-w-xl">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#b9c3ff]">Votre prochaine nuit</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.05]">
            Prêt à dormir sur un nuage&nbsp;?
          </h2>
          <p class="text-[#fff5ed]/80 leading-relaxed">
            Choisissez votre taille (Simple, Double, Queen ou King) et votre nuance parmi nos 6 teintes boréales. Essai 30 nuits et livraison offerte dès 120 $.
          </p>
        </div>

        <div class="relative flex flex-wrap items-center gap-3 shrink-0">
          <NuxtLink
            to="/catalogue"
            class="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-[#fff5ed] text-[#080c82] text-sm font-bold hover:bg-[#dfe9ff] transition-colors btn-press"
          >
            Magasiner la collection <span aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink
            to="/faq"
            class="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-white/10 text-[#fff5ed] border border-white/25 text-sm font-semibold hover:bg-white/20 transition-colors btn-press"
          >
            Questions fréquentes
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Notre Savoir-Faire & Approche Textile — Douceur Boréale',
  description:
    'Découvrez le savoir-faire Douceur Boréale : satin de bambou 300 fils certifié OEKO-TEX®, thermorégulation 4 saisons, lavage à 30 °C sans repassage et expédition sans plastique depuis Montréal.'
})

const comparisonRows = [
  { label: 'Toucher soyeux dès la 1re nuit', cotton: false, micro: true },
  { label: 'Respirant, frais en été (3× plus que le coton)', cotton: true, micro: false },
  { label: 'Doux pour les peaux sensibles & cheveux', cotton: true, micro: false },
  { label: 'S’adoucit au lavage, ne bouloche pas', cotton: false, micro: false },
  { label: 'Zéro repassage · tombé fluide naturel', cotton: false, micro: true },
  { label: 'Fibre d’origine végétale OEKO-TEX®', cotton: true, micro: false }
]

const craftPillars = [
  {
    title: 'Frais l’été, cosy l’hiver',
    text: 'La fibre micro-aérée du bambou évacue l’humidité 3× plus vite que le coton et suit votre température, des canicules de juillet aux nuits de janvier.',
    image: '/images/douceur-boreale/generated/line_thermo.png',
    alt: 'Illustration de thermorégulation été comme hiver'
  },
  {
    title: 'Lavable à 30 °C, zéro fer',
    text: 'Cycle délicat à l’eau froide ou tiède, lessive douce et séchage à l’air libre. Le satin de bambou s’assouplit lavage après lavage sans jamais boulocher.',
    image: '/images/douceur-boreale/generated/line_washing.png',
    alt: 'Illustration d’entretien facile à la machine'
  },
  {
    title: 'Taillé pour nos matelas',
    text: 'Dimensions Simple, Double, Queen et King calibrées au Québec avec un bonnet généreux de 16 pouces et un élastique 360° qui reste toujours bien tendu.',
    image: '/images/douceur-boreale/generated/line_delivery.png',
    alt: 'Illustration de confection soignée et livraison à la porte'
  }
]
</script>

<style scoped>
.db-approach-page {
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
}

.db-craft-card {
  position: relative;
  aspect-ratio: 9 / 13;
  border-radius: 1.5rem;
  background-color: #0b0e4c;
  box-shadow: 0 18px 40px -26px rgba(11, 14, 76, 0.45);
}

.db-craft-card--sky {
  background-color: #bfe0ff;
  color: #0b0e4c;
}

.db-story-chip {
  padding: 0.35rem 0.85rem;
  border-radius: 100vw;
  background: rgba(255, 245, 237, 0.94);
  color: #0b0e4c;
  font-size: 0.75rem;
  font-weight: 700;
}

.db-zz-tag {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 4.25rem;
  height: 3rem;
  border-radius: 0.9rem;
  background: #0b0e4c;
  color: #fff5ed;
  font-weight: 800;
  font-size: 1.6rem;
  letter-spacing: -0.06em;
  line-height: 1;
  transform: rotate(-6deg);
  box-shadow: 0 10px 24px -12px rgba(11, 14, 76, 0.6);
}

.db-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 100vw;
  font-weight: 800;
}

.db-check.is-yes {
  background: #080c82;
  color: #fff5ed;
}

.db-check.is-yes-soft {
  background: #e3e8ff;
  color: #39386b;
}

.db-check.is-no {
  color: #a9a8c8;
}

.db-cta-glow {
  position: absolute;
  right: -10rem;
  top: -10rem;
  width: 28rem;
  height: 28rem;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(187, 192, 227, 0.35), transparent 70%);
  pointer-events: none;
}
</style>
