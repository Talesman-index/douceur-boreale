<template>
  <!-- ===================================================================
       FOOTER DOUCEUR BORÉALE : NUIT BORÉALE — SIMPLE, POÉTIQUE & CRÉATIF
       Écho nocturne au hero céleste : étoiles fines, horizon de nuages en dérive
       et grande signature Baskerville posée dans la brume du soir.
       =================================================================== -->
  <footer
    v-if="brandContext === 'douceur-boreale'"
    class="db-footer"
    role="contentinfo"
  >
    <!-- Étoiles fines dans la voûte nocturne -->
    <div class="db-footer-stars" aria-hidden="true" />

    <!-- Nuages doux sur l'horizon inférieur -->
    <div class="db-footer-cloud db-footer-cloud--left" aria-hidden="true" />
    <div class="db-footer-cloud db-footer-cloud--right" aria-hidden="true" />

    <div class="db-footer-inner">
      <!-- 1. INVITATION POÉTIQUE DU SOIR -->
      <div class="db-footer-poem">
        <p class="db-footer-time">{{ liveTimeString }}</p>
        <h2 class="db-footer-headline">
          Fermez les yeux, <em>la nuit s’occupe du reste.</em>
        </h2>
        <div class="db-footer-cta-row">
          <NuxtLink to="/douceur-boreale/catalogue" class="db-footer-pill">
            Voir la collection <span aria-hidden="true">↗</span>
          </NuxtLink>
          <a href="#main-content" class="db-footer-top-link">
            Remonter dans les nuages ↑
          </a>
        </div>
      </div>

      <!-- 2. NAVIGATION ÉPURÉE EN 3 COLONNES SANS CARTES -->
      <div class="db-footer-grid">
        <div class="db-footer-about">
          <NuxtLink to="/douceur-boreale" class="inline-block">
            <CommonBrandLogo brand="douceur-boreale" theme="dark" />
          </NuxtLink>
          <p class="mt-3">
            Linge de lit en viscose de bambou 300 fils au toucher soyeux, pensé à Montréal pour accompagner chaque saison québécoise.
          </p>
        </div>

        <nav aria-label="Explorer Douceur Boréale" class="db-footer-nav-col">
          <h3>La maison</h3>
          <ul>
            <li><NuxtLink to="/douceur-boreale/catalogue">Draps &amp; Parures</NuxtLink></li>
            <li><NuxtLink to="/douceur-boreale#science-bambou">Satin de bambou</NuxtLink></li>
            <li><NuxtLink to="/douceur-boreale/notre-approche">Savoir-faire</NuxtLink></li>
            <li><NuxtLink to="/faq">Questions fréquentes</NuxtLink></li>
          </ul>
        </nav>

        <nav aria-label="Service et politiques" class="db-footer-nav-col">
          <h3>Accompagnement</h3>
          <ul>
            <li><NuxtLink to="/politiques/livraison">Livraison au Québec &amp; Canada</NuxtLink></li>
            <li><NuxtLink to="/politiques/retours">Retours &amp; échanges</NuxtLink></li>
            <li><NuxtLink to="/politiques/confidentialite">Confidentialité</NuxtLink></li>
            <li><NuxtLink to="/contact">Écrire à l’atelier</NuxtLink></li>
          </ul>
        </nav>
      </div>

      <!-- 3. COLOPHON DISCRET -->
      <div class="db-footer-meta">
        <span>© {{ currentYear }} Douceur Boréale · Maison de literie québécoise</span>
        <span>Certifié OEKO-TEX® Standard 100 · CAD ($) · Québec, Canada</span>
      </div>
    </div>

    <!-- 4. GRANDE SIGNATURE TYPOGRAPHIQUE POSÉE DANS LES NUAGES -->
    <div class="db-footer-wordmark-veil" aria-hidden="true" translate="no">
      Douceur <em>Boréale</em>
    </div>
  </footer>

  <!-- ===================================================================
       FOOTER CLASSIQUE LUXE (POUR SAVEURS LUMIÈRE ET MAISON MÈRE)
       =================================================================== -->
  <footer
    v-else
    class="relative overflow-hidden transition-colors border-t"
    :class="footerBackgroundClass"
    role="contentinfo"
  >
    <div
      class="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] rounded-full blur-3xl opacity-20"
      :class="auroraGlowClass"
      aria-hidden="true"
    />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        <div class="lg:col-span-5 space-y-4">
          <CommonBrandLogo :brand="brandContext" theme="dark" />
          <p class="text-xs sm:text-sm text-white/70 max-w-sm leading-relaxed">
            Maison Les Trois Lumières Boréales. Épicerie fine africaine et univers de terroir d'exception.
          </p>
        </div>
        <div class="lg:col-span-3 space-y-3">
          <h4 class="text-xs uppercase tracking-widest text-white/50 font-bold">Navigation</h4>
          <ul class="space-y-2 text-xs text-white/80">
            <li><NuxtLink to="/saveurs-lumiere" class="hover:text-white">Saveurs Lumière</NuxtLink></li>
            <li><NuxtLink to="/saveurs-lumiere/recettes" class="hover:text-white">Nos Recettes</NuxtLink></li>
            <li><NuxtLink to="/a-propos" class="hover:text-white">À Propos</NuxtLink></li>
          </ul>
        </div>
        <div class="lg:col-span-4 space-y-3">
          <h4 class="text-xs uppercase tracking-widest text-white/50 font-bold">Contact &amp; Atelier</h4>
          <p class="text-xs text-white/70">Atelier de Montréal, Québec, Canada</p>
          <NuxtLink to="/contact" class="inline-block px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/20">
            Nous contacter →
          </NuxtLink>
        </div>
      </div>
    </div>

    <div class="border-t border-white/10 bg-black/25 text-white/60 text-[11px] py-6">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {{ currentYear }} Les Trois Lumières Boréales inc. — Tous droits réservés.</p>
        <div class="flex items-center gap-4">
          <NuxtLink to="/politiques/confidentialite" class="hover:text-white">Confidentialité</NuxtLink>
          <NuxtLink to="/politiques/retours" class="hover:text-white">Conditions</NuxtLink>
          <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white/80 text-[10px]">
            <span>CAD ($)</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    brandContext?: 'maison' | 'douceur-boreale' | 'saveurs-lumiere'
  }>(),
  {
    brandContext: 'douceur-boreale'
  }
)

const currentYear = new Date().getFullYear()
const liveTimeString = ref('Montréal, Québec')

onMounted(() => {
  const updateClock = () => {
    try {
      const now = new Date()
      const timeStr = new Intl.DateTimeFormat('fr-CA', {
        timeZone: 'America/Toronto',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now)
      liveTimeString.value = `Montréal · ${timeStr}`
    } catch {
      liveTimeString.value = 'Montréal, Québec'
    }
  }
  updateClock()
  const timer = setInterval(updateClock, 30000)
  onUnmounted(() => clearInterval(timer))
})

const footerBackgroundClass = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') {
    return 'bg-[#12241D] text-[#FFF6E8] border-[#1A3329]'
  }
  return 'bg-[#1A2621] text-[#F6F3ED] border-[#25362E]'
})

const auroraGlowClass = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') {
    return 'bg-gradient-to-r from-amber-500/20 via-orange-400/20 to-emerald-500/20'
  }
  return 'bg-gradient-to-r from-teal-500/20 via-emerald-400/20 to-amber-500/20'
})
</script>

<style scoped>
.db-footer {
  --ink: #080c82;
  --ivory: #fff5ed;
  --cloud-image: url("/images/douceur-boreale/hero_cloud_sprite.webp");
  isolation: isolate;
  position: relative;
  overflow: hidden;
  color: var(--ivory);
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  background:
    radial-gradient(ellipse at 50% 112%, rgba(114, 125, 198, 0.42), transparent 68%),
    linear-gradient(180deg, #0b0e4c 0%, #171f57 58%, #343f7d 100%);
  padding: clamp(4rem, 7vw, 6.25rem) clamp(1.25rem, 5.4vw, 6rem) 0;
}

.db-footer :focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.db-footer-stars {
  position: absolute;
  z-index: -3;
  inset: 0 0 30%;
  pointer-events: none;
  background:
    radial-gradient(circle at 12% 22%, #fff9 0 1px, transparent 2px),
    radial-gradient(circle at 28% 48%, #fff7 0 1px, transparent 2px),
    radial-gradient(circle at 46% 18%, #fff8 0 1px, transparent 2px),
    radial-gradient(circle at 67% 36%, #fff6 0 1px, transparent 2px),
    radial-gradient(circle at 82% 20%, #fff9 0 1px, transparent 2px),
    radial-gradient(circle at 91% 52%, #fff7 0 1px, transparent 2px);
}

.db-footer-cloud {
  position: absolute;
  z-index: 2;
  aspect-ratio: 2.45;
  background: var(--cloud-image) center / contain no-repeat;
  pointer-events: none;
  opacity: 0.34;
  filter: blur(1px);
  animation: footerDrift 24s ease-in-out infinite alternate;
}

.db-footer-cloud--left {
  width: clamp(22rem, 48%, 46rem);
  left: -12%;
  bottom: -14%;
}

.db-footer-cloud--right {
  width: clamp(22rem, 50%, 48rem);
  right: -14%;
  bottom: -16%;
  --flip: -1;
  animation-duration: 28s;
  animation-delay: -9s;
}

@keyframes footerDrift {
  from { transform: translate(-3%, 1%) scaleX(var(--flip, 1)); }
  to { transform: translate(7%, -4%) scaleX(var(--flip, 1)); }
}

@media (prefers-reduced-motion: reduce) {
  .db-footer-cloud {
    animation: none;
  }
}

.db-footer-inner {
  position: relative;
  z-index: 3;
  max-width: 76rem;
  margin: 0 auto;
}

.db-footer-poem {
  text-align: center;
  padding-bottom: clamp(3rem, 5vw, 4.5rem);
  border-bottom: 1px solid rgba(255, 245, 237, 0.14);
}

.db-footer-time {
  margin: 0 0 0.9rem;
  font-size: 0.85rem;
  color: rgba(255, 245, 237, 0.72);
  letter-spacing: 0.02em;
}

.db-footer-headline {
  margin: 0 auto;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: clamp(2.25rem, 4.4vw, 4.25rem);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.db-footer-headline em {
  display: block;
  font-style: italic;
  font-weight: 700;
}

.db-footer-cta-row {
  margin-top: 1.65rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
}

.db-footer-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.6rem 1.25rem;
  border: 1px solid var(--ivory);
  border-radius: 100vw;
  background: var(--ivory);
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;
}

.db-footer-pill:hover {
  background: transparent;
  color: var(--ivory);
}

.db-footer-top-link {
  color: rgba(255, 245, 237, 0.8);
  font-size: 0.875rem;
  text-decoration: none;
}

.db-footer-top-link:hover {
  color: var(--ivory);
  text-decoration: underline;
  text-underline-offset: 0.22em;
}

.db-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: clamp(2rem, 4vw, 4rem);
  padding: clamp(2.5rem, 4.5vw, 3.75rem) 0;
}

.db-footer-brand {
  display: inline-block;
  color: var(--ivory);
  text-decoration: none;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: 1.6rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.035em;
}

.db-footer-brand span {
  font-style: italic;
  font-size: 0.88em;
}

.db-footer-about p {
  margin: 0.85rem 0 0;
  max-width: 24rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 245, 237, 0.74);
}

.db-footer-nav-col h3 {
  margin: 0 0 0.85rem;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 245, 237, 0.68);
}

.db-footer-nav-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.db-footer-nav-col a {
  color: rgba(255, 245, 237, 0.9);
  text-decoration: none;
  font-size: 0.9rem;
}

.db-footer-nav-col a:hover {
  color: var(--ivory);
  text-decoration: underline;
  text-underline-offset: 0.22em;
}

.db-footer-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
  padding-top: 1.35rem;
  border-top: 1px solid rgba(255, 245, 237, 0.12);
  font-size: 0.78rem;
  color: rgba(255, 245, 237, 0.6);
}

.db-footer-meta a {
  color: rgba(255, 245, 237, 0.82);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.db-footer-wordmark-veil {
  position: relative;
  z-index: 1;
  margin-top: clamp(1.75rem, 3.2vw, 2.75rem);
  margin-bottom: -0.08em;
  text-align: center;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: clamp(3.4rem, 12.6vw, 11.8rem);
  font-weight: 900;
  line-height: 0.86;
  letter-spacing: -0.04em;
  color: rgba(255, 245, 237, 0.16);
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
}

.db-footer-wordmark-veil em {
  font-style: italic;
}

@media (max-width: 760px) {
  .db-footer-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .db-footer-meta {
    flex-direction: column;
    align-items: flex-start;
  }

  .db-footer-cloud--left {
    width: 85%;
    left: -25%;
    bottom: -6%;
  }

  .db-footer-cloud--right {
    width: 85%;
    right: -25%;
    bottom: -8%;
  }
}
</style>
