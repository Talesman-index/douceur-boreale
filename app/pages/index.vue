<template>
  <div class="min-h-screen bg-[#fff5ed] text-[#080c82] antialiased selection:bg-[#bbc0e3] selection:text-[#080c82]">
    <!-- Barre de progression du défilement (Scroll Progress Bar) -->
    <div
      class="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-gradient-to-r from-[#38BDF8] via-[#5969BA] to-[#080C82] transition-transform duration-75 origin-left"
      :style="{ transform: `scaleX(${scrollProgress})` }"
    />

    <!-- ===================================================================
         1. HERO SECTION DOUBLE : SLIDE 1 (NUAGES) + SLIDE 2 (ÉDITORIAL SATIN)
         =================================================================== -->
    <section
      class="db-hero-wrapper relative overflow-hidden"
      :data-paused="heroPaused ? '' : undefined"
      aria-label="Présentation Douceur Boréale"
      @mouseenter="heroSliderPaused = true"
      @mouseleave="heroSliderPaused = false"
      @focusin="heroSliderPaused = true"
      @focusout="heroSliderPaused = false"
    >
      <!-- SLIDE 1 : DORMIR SUR UN NUAGE -->
      <div
        class="db-hero db-hero-slide"
        :class="activeHeroSlide === 0 ? 'is-active' : 'is-inactive'"
        :aria-hidden="activeHeroSlide !== 0 ? 'true' : undefined"
      >
        <div class="sky sky--dusk animated" aria-hidden="true" />
        <div class="sky sky--night animated" aria-hidden="true">
          <div class="stars" />
        </div>

        <div class="cloud cloud--upper-left animated" :style="cloudLeftStyle" aria-hidden="true" />
        <div class="cloud cloud--upper-right animated" :style="cloudRightStyle" aria-hidden="true" />
        <div class="cloud cloud--small animated" aria-hidden="true" />
        <div class="cloud cloud--base-left animated" :style="cloudLeftStyle" aria-hidden="true" />
        <div class="cloud cloud--base-right animated" :style="cloudRightStyle" aria-hidden="true" />

        <figure class="bed-scene" :style="bedSceneStyle">
          <img
            src="/images/douceur-boreale/hero_bed_bamboo.webp"
            alt="Lit en bois clair, draps en bambou soyeux vert sauge et ivoire et bambous"
            width="1024"
            height="508"
            fetchpriority="high"
          />
        </figure>

        <div class="cloud cloud--front animated" aria-hidden="true" />
        <div class="haze" aria-hidden="true" />

        <div class="hero-copy" :style="heroCopyStyle">
          <h1 id="douceur-hero-title">
            Dormir sur <em>un nuage.</em>
          </h1>
          <p>Du linge de lit en bambou pour des nuits douces en toute saison.</p>
          <NuxtLink
            to="/catalogue"
            class="db-pill hero-cta"
            :tabindex="activeHeroSlide === 0 ? 0 : -1"
          >
            Découvrir la collection <span aria-hidden="true">↗</span>
          </NuxtLink>
        </div>
      </div>

      <!-- SLIDE 2 : HERO ÉDITORIAL SATIN (OPTION 3 — SANS SURTITRE, TITRE AGRANDI) -->
      <div
        class="db-hero-editorial db-hero-slide"
        :class="activeHeroSlide === 1 ? 'is-active' : 'is-inactive'"
        :aria-hidden="activeHeroSlide !== 1 ? 'true' : undefined"
      >
        <img
          src="/images/douceur-boreale/hero-editorial-satin.webp"
          alt="Femme souriante enveloppée dans des draps en satin de bambou gris perle Douceur Boréale"
          class="absolute inset-0 w-full h-full object-cover object-[76%_42%] lg:object-[72%_45%]"
          width="2560"
          height="1707"
        />

        <!-- Voile atmosphérique bleu nuit à gauche (laisse le visage 100 % lumineux à droite) -->
        <div
          class="absolute inset-0 pointer-events-none"
          style="background: linear-gradient(95deg, rgba(8,12,82,0.84) 0%, rgba(16,22,74,0.58) 44%, rgba(16,22,74,0.12) 66%, rgba(16,22,74,0) 82%);"
          aria-hidden="true"
        />
        <div
          class="absolute inset-0 lg:hidden pointer-events-none"
          style="background: linear-gradient(180deg, rgba(8,12,82,0.18) 0%, rgba(8,12,82,0.78) 64%, rgba(8,12,82,0.92) 100%);"
          aria-hidden="true"
        />

        <div class="relative z-10 max-w-7xl mx-auto w-full h-full px-6 sm:px-10 lg:px-16 flex items-end lg:items-center pb-20 lg:pb-0">
          <div class="w-full lg:w-[54%] text-left text-[#fff5ed]">
            <h2 class="db-hero-editorial-title font-sans font-extrabold text-[#fff5ed] leading-[1.01] tracking-[-0.038em] drop-shadow-[0_4px_24px_rgba(8,12,82,0.35)]">
              On n’a plus envie de
              <span class="block italic font-extrabold text-[#c7e6ff] mt-1.5">quitter son lit.</span>
            </h2>

            <p class="mt-6 text-base sm:text-lg xl:text-[1.15rem] text-[#fff5ed]/90 leading-relaxed max-w-lg font-normal">
              Un tombé fluide, une fraîcheur immédiate au toucher et une douceur qui s’embellit lavage après lavage. Le confort 4 saisons signé Montréal.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <NuxtLink
                to="/catalogue"
                class="btn-press inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-full bg-[#fff5ed] text-[#080c82] text-sm font-bold tracking-[0.01em] hover:bg-white shadow-[0_14px_34px_rgba(8,12,82,0.3)] transition-colors"
                :tabindex="activeHeroSlide === 1 ? 0 : -1"
              >
                <span>Découvrir la collection</span>
                <span aria-hidden="true">↗</span>
              </NuxtLink>
              <NuxtLink
                to="/catalogue"
                class="btn-press inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white/12 backdrop-blur-md text-[#fff5ed] border border-white/30 text-sm font-bold hover:bg-white/22 transition-colors"
                :tabindex="activeHeroSlide === 1 ? 0 : -1"
              >
                <span>Voir les 6 teintes</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Flèches discrètes de navigation entre les 2 Héros -->
      <button
        type="button"
        class="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-[#0b0e4c]/45 hover:bg-[#0b0e4c]/75 text-[#fff5ed] border border-white/20 backdrop-blur-md absolute left-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer btn-press"
        aria-label="Afficher l’autre visuel principal"
        @click="toggleHeroSlide"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        class="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-[#0b0e4c]/45 hover:bg-[#0b0e4c]/75 text-[#fff5ed] border border-white/20 backdrop-blur-md absolute right-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer btn-press"
        aria-label="Afficher le visuel principal suivant"
        @click="toggleHeroSlide"
      >
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <!-- Pastilles de sélection des 2 Héros (centrées en bas) -->
      <div
        class="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3 py-2 rounded-full bg-[#0b0e4c]/65 backdrop-blur-md border border-white/20 shadow-lg"
        role="tablist"
        aria-label="Choisir la scène du hero"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeHeroSlide === 0"
          aria-label="Hero 1 : Dormir sur un nuage"
          class="h-2 rounded-full transition-all duration-300 cursor-pointer"
          :class="activeHeroSlide === 0 ? 'w-7 bg-[#fff5ed]' : 'w-2 bg-white/45 hover:bg-white/75'"
          @click="setHeroSlide(0)"
        />
        <button
          type="button"
          role="tab"
          :aria-selected="activeHeroSlide === 1"
          aria-label="Hero 2 : On n’a plus envie de quitter son lit"
          class="h-2 rounded-full transition-all duration-300 cursor-pointer"
          :class="activeHeroSlide === 1 ? 'w-7 bg-[#fff5ed]' : 'w-2 bg-white/45 hover:bg-white/75'"
          @click="setHeroSlide(1)"
        />
      </div>

      <!-- Contrôle Son du Hero : Activer / Désactiver le son -->
      <div class="hero-controls">
        <button
          type="button"
          class="db-pill sound-control"
          :class="{ 'is-active': isPlaying }"
          :aria-label="isPlaying ? 'Désactiver le son' : 'Activer le son'"
          :title="isPlaying ? 'Désactiver le son' : 'Activer le son'"
          @click="toggleMusic"
        >
          <!-- Icône Son Actif (Haut-parleur avec ondes sonores) -->
          <svg v-if="isPlaying" class="w-4 h-4 text-[#38bdf8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
          <!-- Icône Son Désactivé (Haut-parleur muet) -->
          <svg v-else class="w-4 h-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
          <span>{{ isPlaying ? 'Désactiver le son' : 'Activer le son' }}</span>
        </button>
      </div>
    </section>

    <!-- BLOC DE RÉASSURANCE ÉDITORIAL SOUS LE HERO -->
    <div class="scroll-reveal relative z-10 pt-10 sm:pt-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        class="bg-white/90 backdrop-blur-xl border border-[#080c82]/12 rounded-3xl md:rounded-full shadow-[0_14px_38px_rgba(8,12,130,0.06)] px-5 py-4 sm:px-8 sm:py-4 grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-[#080c82]/10"
      >
        <!-- Pilier 1 : Douceur premium -->
        <div class="flex items-center justify-start gap-3.5 pt-1 md:pt-0">
          <span
            class="w-9 h-9 rounded-full bg-[#fff5ed] text-[#080c82] flex items-center justify-center shrink-0 border border-[#080c82]/15"
            aria-hidden="true"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <div class="text-left">
            <p class="text-xs sm:text-[13px] font-bold text-[#080c82] leading-tight">Douceur soyeuse</p>
            <p class="text-[11px] text-[#39386b] leading-snug">Satin de bambou 300 fils au tombé souple</p>
          </div>
        </div>

        <!-- Pilier 2 : Respirant -->
        <div class="flex items-center justify-start gap-3.5 pt-3 md:pt-0 md:pl-6">
          <span
            class="w-9 h-9 rounded-full bg-[#fff5ed] text-[#080c82] flex items-center justify-center shrink-0 border border-[#080c82]/15"
            aria-hidden="true"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <div class="text-left">
            <p class="text-xs sm:text-[13px] font-bold text-[#080c82] leading-tight">Respirant</p>
            <p class="text-[11px] text-[#39386b] leading-snug">Fibres aérées à fraîcheur naturelle</p>
          </div>
        </div>

        <!-- Pilier 3 : Confort toute saison -->
        <div class="flex items-center justify-start gap-3.5 pt-3 md:pt-0 md:pl-6">
          <span
            class="w-9 h-9 rounded-full bg-[#fff5ed] text-[#080c82] flex items-center justify-center shrink-0 border border-[#080c82]/15"
            aria-hidden="true"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <div class="text-left">
            <p class="text-xs sm:text-[13px] font-bold text-[#080c82] leading-tight">Confort toute saison</p>
            <p class="text-[11px] text-[#39386b] leading-snug">Équilibre thermique été comme hiver</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ===================================================================
         2. SECTION PRODUITS : LE STUDIO CHAMBRE BORÉALE (GRAND FORMAT & MISE EN ÉVIDENCE)
         Layout de prestige : Grand Écrin Studio Spotlight + Sélecteur de Collection
         =================================================================== -->
    <section id="nouveautes-bambou" class="scroll-reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="text-center space-y-3 mb-10 sm:mb-14">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF5FF] text-[#080c82] border border-[#B0DEFF]/60 text-xs font-bold uppercase tracking-widest shadow-2xs">
          <span>✦</span>
          <span>Pureté &amp; Thermorégulation Active 4 Saisons</span>
        </div>
        <h2 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#080c82] tracking-tight">
          Nos Draps en Satin de Bambou
        </h2>
        <p class="text-sm sm:text-base text-[#6588A8] max-w-2xl mx-auto font-normal leading-relaxed">
          100% pure viscose de bambou certifiée OEKO-TEX® Standard 100 · Tissage soyeux 300 fils au drapé incomparable pour un sommeil d’exception.
        </p>

        <!-- Sélecteur de Mode d’Affichage (Spotlight Vedette vs Galerie 4 Ensembles) -->
        <div class="inline-flex items-center p-1 rounded-full bg-[#EAF5FF] border border-[#B0DEFF]/60 mt-3 text-xs font-semibold text-[#080c82]">
          <button
            type="button"
            class="px-4 py-1.5 rounded-full transition-all duration-200"
            :class="layoutMode === 'spotlight' ? 'bg-[#080c82] text-[#fff5ed] shadow-sm' : 'hover:bg-white/60'"
            @click="layoutMode = 'spotlight'"
          >
            ✦ Vue Studio Vedette
          </button>
          <button
            type="button"
            class="px-4 py-1.5 rounded-full transition-all duration-200"
            :class="layoutMode === 'grid' ? 'bg-[#080c82] text-[#fff5ed] shadow-sm' : 'hover:bg-white/60'"
            @click="layoutMode = 'grid'"
          >
            ✦ Vue Galerie Spacieuse
          </button>
        </div>
      </div>

      <!-- ===============================================================
           OPTION 1 : VUE STUDIO VEDETTE (Le produit star est le héros absolu)
           Grand Écrin Widescreen 2 colonnes avec visuel immersif + Détails
           =============================================================== -->
      <div v-if="layoutMode === 'spotlight'" class="space-y-8">
        <div class="bg-white rounded-3xl border border-[#B0DEFF]/50 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10 transition-all duration-300">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            <!-- Visuel Grand Format du Lit (7 colonnes sur desktop) -->
            <div class="lg:col-span-7 relative group">
              <NuxtLink
                :to="activeArrival.url"
                class="block relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl overflow-hidden bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82] shadow-inner"
                :aria-label="`Découvrir la parure ${activeArrival.name}`"
              >
                <img
                  :src="activeArrival.image"
                  :alt="activeArrival.name"
                  class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <!-- Badges de distinction flottants -->
                <div class="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                  <span
                    v-if="activeArrival.badge"
                    class="px-3.5 py-1 text-xs font-bold uppercase tracking-wider bg-[#080c82] text-[#fff5ed] rounded-full shadow-md"
                  >
                    ★ {{ activeArrival.badge }}
                  </span>
                  <span class="px-3 py-1 text-xs font-bold bg-white/95 text-[#080c82] rounded-full shadow-sm backdrop-blur-xs border border-[#080c82]/10">
                    Satin 300 fils
                  </span>
                </div>

                <div class="absolute bottom-4 left-4 right-4 hidden sm:flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/90 backdrop-blur-md text-[#080c82] text-xs font-medium border border-white/40 shadow-xs">
                  <span class="flex items-center gap-1.5 font-semibold">
                    <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Viscose de bambou 100% naturelle
                  </span>
                  <span class="text-[#6588A8]">Cliquer pour voir la parure →</span>
                </div>
              </NuxtLink>
            </div>

            <!-- Fiche Éditoriale & Actions Rapides (5 colonnes) -->
            <div class="lg:col-span-5 space-y-6">
              <div class="space-y-2">
                <div class="flex items-center gap-2">
                  <div class="flex text-amber-500 text-sm">
                    ★★★★★
                  </div>
                  <span class="text-xs font-bold text-[#080c82]">4.9/5</span>
                  <span class="text-xs text-[#6588A8]">(Plus de 1 700 avis vérifiés)</span>
                </div>
                <h3 class="font-sans text-2xl sm:text-3xl font-extrabold text-[#080c82] tracking-tight leading-tight">
                  {{ activeArrival.name }}
                </h3>
                <p class="text-sm text-[#6588A8] leading-relaxed">
                  {{ activeArrival.subtitle }}
                </p>
              </div>

              <!-- Sélecteur de Nuances / Couleurs en direct -->
              <div class="space-y-2.5 pt-2 border-t border-[#F0F4F8]">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-[#080c82] uppercase tracking-wider">Nuances de la collection :</span>
                  <span class="text-[#6588A8] font-medium">{{ activeArrival.colors.map(c => c.name).join(' · ') }}</span>
                </div>
                <div class="flex items-center gap-3">
                  <button
                    v-for="color in activeArrival.colors"
                    :key="color.name"
                    type="button"
                    class="w-7 h-7 rounded-full border-2 border-white shadow-md hover:scale-115 transition-transform relative ring-1 ring-black/15"
                    :style="{ backgroundColor: color.hex }"
                    :title="`Couleur ${color.name}`"
                  />
                </div>
              </div>

              <!-- Sélecteur de Taille Express -->
              <div class="space-y-2.5 pt-2 border-t border-[#F0F4F8]">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-[#080c82] uppercase tracking-wider">Format de lit :</span>
                  <span class="text-[#080c82] font-semibold">{{ selectedSize }}</span>
                </div>
                <div class="grid grid-cols-4 gap-2">
                  <button
                    v-for="size in availableSizes"
                    :key="size"
                    type="button"
                    class="py-2 px-2 text-center rounded-xl text-xs font-bold transition-all border"
                    :class="selectedSize === size ? 'bg-[#080c82] text-white border-[#080c82] shadow-xs' : 'bg-[#F0F7FF] text-[#080c82] border-[#B0DEFF]/40 hover:bg-[#EAF5FF]'"
                    @click="selectedSize = size"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>

              <!-- Points forts de la matière -->
              <div class="space-y-2 pt-2 border-t border-[#F0F4F8] text-xs text-[#080c82]/80">
                <div class="flex items-center gap-2">
                  <span class="text-emerald-600 font-bold">✓</span>
                  <span>Plus soyeux que la soie, sans électricité statique</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-emerald-600 font-bold">✓</span>
                  <span>Frais en été, tempéré au cœur de l'hiver québécois</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="text-emerald-600 font-bold">✓</span>
                  <span>Lavable en machine à 30°C · Zéro repassage requis</span>
                </div>
              </div>

              <!-- Prix & Boutons d’achat -->
              <div class="pt-4 border-t border-[#F0F4F8] space-y-3">
                <div class="flex items-baseline justify-between">
                  <div>
                    <span class="text-xs text-[#6588A8] uppercase tracking-wider block">Prix ensemble complet</span>
                    <span class="font-extrabold text-2xl text-[#080c82] tabular-nums">
                      {{ activeArrival.price }} CAD
                    </span>
                  </div>
                  <span class="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Livraison offerte au Québec
                  </span>
                </div>

                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="flex-1 py-3.5 px-6 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-white font-bold text-sm tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 btn-press"
                    @click="quickAddToCart(activeArrival)"
                  >
                    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    <span>Ajouter au Panier</span>
                  </button>
                  <NuxtLink
                    :to="activeArrival.url"
                    class="p-3.5 rounded-full border border-[#080c82]/30 hover:border-[#080c82] text-[#080c82] hover:bg-[#EAF5FF] transition-colors flex items-center justify-center shrink-0"
                    title="Voir la fiche détaillée"
                    aria-label="Voir la fiche complète"
                  >
                    <span aria-hidden="true" class="text-sm font-bold">↗</span>
                  </NuxtLink>
                </div>
              </div>

            </div>
          </div>
        </div>

        <!-- Mini-Galerie Sélecteur : Les 4 Parures de la Collection -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-[#080c82]">
              Explorer nos 4 univers de lit (cliquez pour afficher en studio) :
            </span>
            <NuxtLink to="/catalogue" class="text-xs font-semibold text-[#080c82] hover:underline">
              Tout le catalogue →
            </NuxtLink>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div
              v-for="(item, idx) in parachuteArrivals"
              :key="item.id"
              class="group cursor-pointer rounded-2xl border bg-white p-3.5 transition-all duration-300 relative"
              :class="selectedArrivalIndex === idx ? 'border-2 border-[#080c82] ring-4 ring-[#080c82]/10 shadow-lg scale-[1.02]' : 'border-[#B0DEFF]/40 hover:border-[#080c82]/50 hover:shadow-md'"
              @click="selectArrival(idx)"
            >
              <div class="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F0F7FF] mb-3 relative">
                <img
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  v-if="item.badge"
                  class="absolute top-2 left-2 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-[#080c82] text-white rounded-full shadow-xs"
                >
                  {{ item.badge }}
                </span>
                <span
                  v-if="selectedArrivalIndex === idx"
                  class="absolute bottom-2 right-2 px-2 py-0.5 text-[9px] font-bold uppercase bg-white text-[#080c82] rounded-full shadow-xs border border-[#080c82]/20"
                >
                  En vedette
                </span>
              </div>
              <div class="space-y-1">
                <h4 class="font-sans font-bold text-sm text-[#080c82] leading-snug truncate">
                  {{ item.name }}
                </h4>
                <div class="flex items-center justify-between pt-1">
                  <span class="text-xs font-extrabold text-[#080c82] tabular-nums">
                    {{ item.price }} CAD
                  </span>
                  <button
                    type="button"
                    class="text-[10px] font-bold uppercase tracking-wider text-[#080c82] hover:underline"
                    @click.stop="quickAddToCart(item)"
                  >
                    + Panier
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ===============================================================
           OPTION 2 : VUE GALERIE SPACIEUSE (2 colonnes Grand Format)
           Des images géantes 550px où chaque parure est mise en valeur
           =============================================================== -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        <div
          v-for="item in parachuteArrivals"
          :key="item.id"
          class="group bg-white border border-[#B0DEFF]/40 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#080c82]/40 transition-all duration-300 flex flex-col justify-between"
        >
          <!-- Grande Image Plein Cadre -->
          <NuxtLink
            :to="item.url"
            class="relative aspect-[16/11] w-full bg-[#F0F7FF] block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82]"
            :aria-label="`Voir la parure ${item.name}`"
          >
            <img
              :src="item.image"
              :alt="item.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span
              v-if="item.badge"
              class="absolute top-4 left-4 px-3.5 py-1 text-xs font-bold uppercase tracking-wider bg-[#080c82] text-white rounded-full shadow-md"
            >
              {{ item.badge }}
            </span>
            <div class="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#080c82] text-xs font-bold border border-[#B0DEFF]/60 shadow-xs">
              300 Fils OEKO-TEX®
            </div>
          </NuxtLink>

          <!-- Corps de la carte -->
          <div class="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
            <div class="space-y-2">
              <div class="flex items-center gap-1.5 text-amber-500 text-xs">
                <span>★★★★★</span>
                <span class="text-[#6588A8] text-xs font-medium">(4.9/5 · 1 700+ avis)</span>
              </div>
              <h3 class="font-sans font-extrabold text-xl sm:text-2xl text-[#080c82] tracking-tight">
                <NuxtLink :to="item.url" class="hover:text-[#0b0e4c] transition-colors">
                  {{ item.name }}
                </NuxtLink>
              </h3>
              <p class="text-sm text-[#6588A8] leading-relaxed">
                {{ item.subtitle }}
              </p>
              
              <!-- Nuancier tactile -->
              <div class="flex items-center gap-2 pt-1">
                <span class="text-xs font-bold text-[#080c82]/70 uppercase tracking-wider">Nuances :</span>
                <div class="flex items-center gap-1.5">
                  <span
                    v-for="color in item.colors"
                    :key="color.name"
                    class="w-4 h-4 rounded-full border border-black/15 shadow-2xs"
                    :style="{ backgroundColor: color.hex }"
                    :title="color.name"
                  />
                </div>
              </div>
            </div>

            <!-- Prix & Panier -->
            <div class="pt-4 flex items-center justify-between border-t border-[#F0F4F8] mt-auto">
              <div>
                <span class="text-[10px] uppercase tracking-wider text-[#6588A8] block">À partir de</span>
                <span class="font-extrabold text-xl text-[#080c82] tabular-nums">
                  {{ item.price }} CAD
                </span>
              </div>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="px-5 py-2.5 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm btn-press"
                  @click="quickAddToCart(item)"
                >
                  + Panier Rapide
                </button>
                <NuxtLink
                  :to="item.url"
                  class="p-2.5 rounded-full border border-[#080c82]/30 hover:bg-[#EAF5FF] text-[#080c82] text-xs font-bold transition-colors"
                  aria-label="Voir la fiche"
                >
                  →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         3. LA SCIENCE DU SOMMEIL NUAGE (VERSION CONCISE & ÉPURÉE)
         Design concis : Titre direct, 4 onglets nets, carte compacte sans doublon
         =================================================================== -->
    <section id="science-bambou" class="scroll-reveal bg-[#F0F7FF] py-10 sm:py-14 border-y border-[#B0DEFF]/30">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <!-- En-tête concis -->
        <div class="text-center space-y-2">
          <span class="inline-block px-3 py-0.5 rounded-full bg-white text-[#080c82] border border-[#B0DEFF]/50 text-[10px] font-bold tracking-[0.2em] uppercase">
            La Science du Sommeil Nuage
          </span>
          <h2 class="font-sans text-2xl sm:text-3xl font-extrabold text-[#080c82] tracking-tight">
            Conçu comme un nuage. Prouvé par la science.
          </h2>
        </div>

        <!-- Onglets Piliers Uniques (Zéro doublon) -->
        <div class="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Piliers du sommeil nuage">
          <button
            v-for="(pillar, idx) in sciencePillars"
            :key="pillar.id"
            type="button"
            role="tab"
            :aria-selected="activeScienceIndex === idx"
            class="px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 btn-press cursor-pointer"
            :class="activeScienceIndex === idx ? 'bg-[#080c82] text-white shadow-xs' : 'bg-white text-[#6588A8] hover:text-[#080c82] hover:bg-[#EAF5FF] border border-[#B0DEFF]/40'"
            @click="activeScienceIndex = idx"
          >
            {{ pillar.tabLabel }}
          </button>
        </div>

        <!-- Carte Split Compacte & Raffinée -->
        <div class="rounded-3xl bg-white border border-[#B0DEFF]/50 shadow-sm p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
          <!-- Texte épuré (7 cols) -->
          <div class="md:col-span-7 space-y-3">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF5FF] text-[#080c82] text-[10px] font-bold tracking-wider uppercase">
              ✦ {{ currentPillar.badge }}
            </span>
            <h3 class="text-xl sm:text-2xl font-extrabold text-[#080c82] tracking-tight leading-snug">
              {{ currentPillar.title }}
            </h3>
            <p class="text-xs sm:text-sm text-[#6588A8] leading-relaxed">
              {{ currentPillar.description }}
            </p>

            <ul class="space-y-1.5 pt-1 text-xs text-[#080c82]/90">
              <li v-for="bullet in currentPillar.bullets" :key="bullet" class="flex items-center gap-2 font-medium">
                <span class="text-emerald-600 font-bold">✓</span>
                <span>{{ bullet }}</span>
              </li>
            </ul>

            <div class="pt-2 flex items-center gap-4">
              <NuxtLink
                to="/catalogue"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-[#080c82] hover:underline"
              >
                <span>Découvrir la parure nuage</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
              <span class="text-[11px] text-[#6588A8]">• 100% Satin de bambou pur</span>
            </div>
          </div>

          <!-- Visuel Compact (5 cols) -->
          <div class="md:col-span-5">
            <div class="relative w-full aspect-[16/11] rounded-2xl overflow-hidden bg-[#0A193B] border border-[#B0DEFF]/30 shadow-xs group">
              <img
                :src="currentPillar.image"
                :alt="currentPillar.imageAlt"
                width="500"
                height="340"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span class="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 text-[10px] font-bold bg-[#080c82]/85 backdrop-blur-xs text-white rounded-full">
                {{ currentPillar.imageTag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         4. CARTE PROMESSE (SPLIT NAVY + PHOTO)
         =================================================================== -->
    <section class="bg-[#EEF3FF] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-[2rem] overflow-hidden bg-[#0b0e4c] text-[#fff5ed] shadow-[0_30px_60px_-30px_rgba(11,14,76,0.55)]">
        <div class="p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
          <div class="space-y-5">
            <p class="flex flex-wrap items-center gap-2 text-xs text-[#fff5ed]/80">
              <span class="font-semibold">Excellent</span>
              <span class="inline-flex gap-0.5" aria-hidden="true">
                <span v-for="s in 5" :key="s" class="w-4 h-4 rounded-[3px] bg-[#7fd4a8] text-[#0b0e4c] text-[10px] leading-4 text-center">★</span>
              </span>
              <span>4,8/5 · avis clients vérifiés</span>
            </p>
            <h2 class="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.02]">
              Des draps qui restent doux.<br />Lavage après lavage.
            </h2>
            <p class="text-base sm:text-lg text-[#fff5ed]/85 max-w-md">
              Toujours aussi soyeux, bien après la première nuit. Le satin de bambou s’adoucit au fil des lavages au lieu de boulocher.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <NuxtLink
              to="/catalogue"
              class="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#fff5ed] text-[#0b0e4c] text-sm font-bold hover:bg-[#dfe9ff] transition-colors btn-press"
            >
              Trouver ma parure <span aria-hidden="true">→</span>
            </NuxtLink>
            <span class="text-sm text-[#b9c3ff]">Livraison offerte dès 100 $</span>
          </div>
        </div>
        <div class="relative min-h-[320px] md:min-h-[440px]">
          <img
            src="/images/douceur-boreale/generated/sleeper_bamboo.jpg"
            alt="Personne endormie, serrant son oreiller sur des draps en satin de bambou"
            width="1200"
            height="900"
            loading="lazy"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <span class="db-zz-tag absolute bottom-5 right-5" aria-hidden="true">zz</span>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         5. STORY CARDS — LE SOMMEIL NUAGE EN 5 HISTOIRES (DÉFILEMENT AUTO)
         =================================================================== -->
    <section id="histoires-nuits" class="bg-[#EEF3FF] pb-16 sm:pb-24 overflow-hidden" aria-labelledby="db-stories-title">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-4 mb-8">
        <div class="space-y-2">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Le sommeil nuage</span>
          <h2 id="db-stories-title" class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82]">
            Petites histoires de grandes nuits
          </h2>
        </div>
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#080c82] border border-[#080c82]/15 text-xs font-semibold transition-colors btn-press cursor-pointer"
            :aria-label="tickerPaused ? 'Relancer le défilement automatique' : 'Mettre en pause le défilement automatique'"
            @click="tickerPaused = !tickerPaused"
          >
            <span aria-hidden="true">{{ tickerPaused ? '▶' : '⏸' }}</span>
            <span>{{ tickerPaused ? 'Défiler' : 'Pause' }}</span>
          </button>
          <NuxtLink to="/catalogue" class="text-sm font-bold text-[#080c82] underline underline-offset-4">
            Voir toute la collection →
          </NuxtLink>
        </div>
      </div>

      <!-- Ruban défilant continu (Marquee auto) avec pause au survol -->
      <div
        class="db-story-ticker-wrapper"
        @mouseenter="tickerPaused = true"
        @mouseleave="tickerPaused = false"
        @focusin="tickerPaused = true"
        @focusout="tickerPaused = false"
      >
        <div
          class="db-story-ticker"
          :class="{ 'is-paused': tickerPaused }"
        >
          <!-- 2 pistes dupliquées pour boucle infinie sans accroc -->
          <div
            v-for="trackIndex in 2"
            :key="trackIndex"
            class="db-story-track"
            :aria-hidden="trackIndex > 1 ? 'true' : undefined"
          >
            <!-- 2 répétitions par piste pour garantir la couverture des écrans très larges -->
            <template v-for="loop in 2" :key="loop">
              <article
                v-for="card in storyCards"
                :key="`${trackIndex}-${loop}-${card.id}`"
                class="db-story"
                :class="{ 'db-story--sky flex flex-col': card.type === 'sky' }"
              >
                <!-- 1. Macro produit -->
                <template v-if="card.type === 'macro'">
                  <img
                    :src="card.image"
                    :alt="card.imageAlt"
                    loading="lazy"
                    class="absolute inset-0 w-full h-full object-cover scale-[1.15] origin-top"
                  />
                  <span class="db-story-chip">{{ card.chip }}</span>
                </template>

                <!-- 2. Illustration « Parfait pour tous » -->
                <template v-else-if="card.type === 'sky'">
                  <h3 class="pt-7 px-6 text-center text-[1.85rem] font-extrabold leading-[1.02] tracking-tight">
                    {{ card.title }}
                  </h3>
                  <img
                    :src="card.image"
                    alt=""
                    loading="lazy"
                    class="flex-1 min-h-0 w-full object-contain mix-blend-multiply px-6"
                  />
                  <NuxtLink
                    :to="card.ctaUrl"
                    class="block bg-[#0b0e4c] text-[#fff5ed] text-center text-sm font-semibold py-4 hover:bg-[#12369C] transition-colors"
                  >
                    {{ card.ctaText }}
                  </NuxtLink>
                </template>

                <!-- 3. Marque sous la nuit -->
                <template v-else-if="card.type === 'brand'">
                  <img
                    :src="card.image"
                    :alt="card.imageAlt"
                    loading="lazy"
                    class="absolute inset-0 w-full h-full object-cover"
                  />
                  <p
                    class="absolute top-8 inset-x-0 text-center text-[2rem] font-extrabold tracking-[-0.04em] text-white leading-none whitespace-pre-line"
                    translate="no"
                  >
                    {{ card.title }}
                  </p>
                </template>

                <!-- 4. Question dormeur -->
                <template v-else-if="card.type === 'question'">
                  <img
                    :src="card.image"
                    :alt="card.imageAlt"
                    loading="lazy"
                    class="absolute inset-0 w-full h-full object-cover"
                  />
                  <h3 class="absolute top-7 inset-x-6 text-white text-[1.45rem] font-bold leading-[1.15]">
                    {{ card.title }}
                  </h3>
                </template>

                <!-- 5. Avis client vérifié -->
                <template v-else-if="card.type === 'review'">
                  <img
                    :src="card.image"
                    :alt="card.imageAlt"
                    loading="lazy"
                    class="absolute inset-0 w-full h-full object-cover"
                  />
                  <figure class="absolute inset-x-3 bottom-3 rounded-2xl bg-[#0b0e4c]/92 backdrop-blur-md text-[#fff5ed] p-4 space-y-2">
                    <p class="text-[#ffd27a] text-sm tracking-widest" aria-label="5 étoiles sur 5">★★★★★</p>
                    <blockquote class="text-[13px] leading-snug">
                      {{ card.quote }}
                    </blockquote>
                    <figcaption class="text-[11px] text-[#fff5ed]/70">{{ card.author }}</figcaption>
                  </figure>
                </template>
              </article>
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         6. POURQUOI LE BAMBOU ? (COMPARATIF COMMERCIAL)
         =================================================================== -->
    <section class="bg-[#fff5ed] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-5 space-y-4">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Le comparatif honnête</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82] leading-[1.05]">
            Pourquoi passer au bambou&nbsp;?
          </h2>
          <p class="text-[#39386b] leading-relaxed">
            Le coton est un classique, la microfibre est bon marché. Le satin de bambou réunit ce que vous cherchez vraiment&nbsp;: la douceur, la fraîcheur et la tranquillité d’esprit.
          </p>
          <img src="/images/douceur-boreale/generated/line_sleeping_cat.png" alt="Illustration personne et chat endormis sous la lune" loading="lazy" class="w-72 sm:w-80 lg:w-[22rem] -ml-4 sm:-ml-6 mix-blend-multiply" />
        </div>
        <div class="lg:col-span-7 rounded-3xl bg-white border border-[#080c82]/10 shadow-[0_20px_50px_-30px_rgba(8,12,130,0.35)] overflow-hidden">
          <table class="w-full text-sm">
            <caption class="sr-only">Comparatif satin de bambou, coton et microfibre</caption>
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
                  <span class="db-check" :class="row.cotton ? 'is-yes-soft' : 'is-no'" :aria-label="row.cotton ? 'Oui' : 'Non'">{{ row.cotton ? '✓' : '–' }}</span>
                </td>
                <td class="p-4 text-center">
                  <span class="db-check" :class="row.micro ? 'is-yes-soft' : 'is-no'" :aria-label="row.micro ? 'Oui' : 'Non'">{{ row.micro ? '✓' : '–' }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         7. PENSÉ POUR LA VRAIE VIE (ILLUSTRATIONS LINE-ART + COLIS ZZ)
         =================================================================== -->
    <section class="bg-[#EEF3FF] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="max-w-6xl mx-auto space-y-10">
        <div class="text-center space-y-3 max-w-2xl mx-auto">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#12369C]">Pensé pour la vraie vie</span>
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82]">
            Doux à vivre, simple à aimer
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article v-for="perk in lifePerks" :key="perk.title" class="rounded-3xl bg-white p-6 flex flex-col gap-4 border border-[#080c82]/8">
            <div class="aspect-[4/3] rounded-2xl bg-[#f3f7ff] flex items-center justify-center overflow-hidden">
              <img :src="perk.image" alt="" loading="lazy" class="h-full w-full object-contain mix-blend-multiply p-3" />
            </div>
            <h3 class="text-xl font-extrabold text-[#080c82]">{{ perk.title }}</h3>
            <p class="text-sm text-[#39386b] leading-relaxed">{{ perk.text }}</p>
          </article>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 rounded-[2rem] overflow-hidden bg-white border border-[#080c82]/8">
          <div class="relative min-h-[280px]">
            <img src="/images/douceur-boreale/generated/box_zz.svg" alt="Illustration d’un colis en carton avec l’autocollant zz de Douceur Boréale" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div class="p-8 sm:p-12 flex flex-col justify-center gap-4">
            <span class="db-zz-tag self-start" aria-hidden="true">zz</span>
            <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#080c82]">
              Expédié de Montréal, emballé sans plastique
            </h3>
            <p class="text-[#39386b] leading-relaxed">
              Vos draps arrivent pliés à la main dans une boîte en carton recyclé, prêts à offrir… ou à garder pour vous.
            </p>
            <ul class="grid grid-cols-2 gap-3 pt-2 text-sm font-semibold text-[#080c82]">
              <li class="rounded-2xl bg-[#EEF3FF] px-4 py-3">Livraison offerte dès 100 $</li>
              <li class="rounded-2xl bg-[#EEF3FF] px-4 py-3">Suivi Postes Canada</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         8. COMPOSEZ VOTRE LIT NUAGE (3 ÉTAPES → CONVERSION)
         =================================================================== -->
    <section class="bg-[#fff5ed] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div class="max-w-6xl mx-auto rounded-[2rem] bg-[#080c82] text-[#fff5ed] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
        <div class="db-cta-glow" aria-hidden="true" />
        <div class="lg:col-span-5 space-y-4 relative">
          <h2 class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.05]">
            Composez votre lit nuage en 3 étapes
          </h2>
          <p class="text-[#fff5ed]/80">
            L’Ensemble Signature, dans votre taille et votre nuance. Avec ou sans housse de couette.
          </p>
          <NuxtLink
            to="/produit/ensemble-literie-bambou-quatre-saisons"
            class="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#fff5ed] text-[#080c82] text-sm font-bold hover:bg-[#dfe9ff] transition-colors btn-press"
          >
            Composer mon ensemble · dès 129 $
          </NuxtLink>
        </div>
        <ol class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 relative">
          <li v-for="(step, sIdx) in bedSteps" :key="step.title" class="rounded-3xl bg-white/[0.07] border border-white/15 p-5 space-y-3">
            <span class="w-10 h-10 rounded-full bg-[#fff5ed] text-[#080c82] font-extrabold flex items-center justify-center">{{ sIdx + 1 }}</span>
            <h3 class="font-bold text-lg">{{ step.title }}</h3>
            <p class="text-sm text-[#fff5ed]/75 leading-relaxed">{{ step.text }}</p>
          </li>
        </ol>
      </div>
    </section>

    <!-- ===================================================================
         5. FOIRE AUX QUESTIONS (FAQ ÉPURÉE BAMBOU)
         =================================================================== -->
    <section class="bg-[#F0F7FF] py-16 sm:py-24 border-t border-[#B0DEFF]/30">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div class="text-center space-y-2">
          <span class="text-xs font-bold uppercase tracking-widest text-[#12369C]">
            Transparence &amp; Conseils
          </span>
          <h2 class="font-sans text-3xl sm:text-4xl font-extrabold text-[#051A47]">
            Questions Fréquentes
          </h2>
        </div>

        <div class="space-y-4">
          <div class="bg-white border border-[#B0DEFF]/40 rounded-2xl p-6 shadow-xs space-y-2">
            <h3 class="font-bold text-base text-[#051A47]">
              Pourquoi choisir le satin de bambou plutôt que le coton égyptien ou le lin ?
            </h3>
            <p class="text-xs sm:text-sm text-[#6588A8] leading-relaxed">
              Le satin de bambou 300 fils offre une thermorégulation active supérieure au coton (il évacue l'humidité 3x plus vite) et procure un toucher soyeux immédiat sans la rugosité initiale du lin ni son froissement excessif.
            </p>
          </div>

          <div class="bg-white border border-[#B0DEFF]/40 rounded-2xl p-6 shadow-xs space-y-2">
            <h3 class="font-bold text-base text-[#051A47]">
              Comment entretenir mes draps en satin de bambou ?
            </h3>
            <p class="text-xs sm:text-sm text-[#6588A8] leading-relaxed">
              Lavez-les simplement en machine à l’eau froide (30 °C max) au cycle délicat avec une lessive douce. Le séchage à l’air libre ou à basse température préserve la fluidité et le soyeux naturel de la fibre.
            </p>
          </div>

          <div class="bg-white border border-[#B0DEFF]/40 rounded-2xl p-6 shadow-xs space-y-2">
            <h3 class="font-bold text-base text-[#051A47]">
              Vos draps conviennent-ils aux matelas épais avec surmatelas ?
            </h3>
            <p class="text-xs sm:text-sm text-[#6588A8] leading-relaxed">
              Oui, nos draps-housses intègrent un bonnet profond de 16 pouces (40 cm) et un élastique robuste à 360° qui maintient parfaitement le drap en place toute la nuit.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         6. CARTE ÉDITORIALE CARNET BORÉAL (NEWSLETTER LUXE CENTRÉE)
         =================================================================== -->
    <section class="scroll-reveal bg-[#fff5ed] py-16 sm:py-24 border-t border-[#080c82]/10" aria-labelledby="carnet-boreal-title">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="rounded-[2.5rem] bg-white border border-[#080c82]/12 shadow-[0_24px_60px_-25px_rgba(8,12,130,0.14)] p-8 sm:p-12 lg:p-14 text-center space-y-6 relative overflow-hidden">
          <!-- Aura subtile en arrière-plan -->
          <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EAF5FF]/60 blur-3xl pointer-events-none" aria-hidden="true" />
          <div class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#FFF5ED] blur-3xl pointer-events-none" aria-hidden="true" />

          <div class="relative space-y-3 max-w-2xl mx-auto">
            <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EAF5FF] text-[#080c82] border border-[#B0DEFF]/40 text-xs font-bold tracking-[0.2em] uppercase">
              <span>✦</span>
              <span>Privilège de Bienvenue</span>
            </span>
            <h3 id="carnet-boreal-title" class="carnet-title text-3xl sm:text-4xl lg:text-5xl font-normal text-[#080c82]">
              Rejoindre <em>le Carnet Boréal.</em>
            </h3>
            <p class="text-sm sm:text-base text-[#39386b] leading-relaxed font-normal">
              Nos notes saisonnières sur l’art du sommeil et <strong class="text-[#080c82] font-bold">15 $ CAD offerts</strong> sur votre première parure en pur bambou.
            </p>
          </div>

          <!-- Formulaire Pilule Fusionnée (Input + Bouton intégrés) -->
          <form class="relative max-w-xl mx-auto pt-2" @submit.prevent="handleNewsletter">
            <label for="newsletter-email" class="sr-only">Adresse courriel</label>
            <div class="flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 rounded-3xl sm:rounded-full bg-[#F8FAFC] border border-[#080c82]/20 shadow-xs focus-within:border-[#080c82] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#080c82]/15 transition-all gap-2">
              <div class="flex items-center flex-1 px-3">
                <svg class="w-4 h-4 text-[#080c82]/40 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <input
                  id="newsletter-email"
                  v-model="newsletterEmail"
                  type="email"
                  required
                  placeholder="Entrez votre adresse courriel…"
                  class="w-full bg-transparent px-3 py-2.5 text-sm font-medium text-[#080c82] placeholder-[#6588A8] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                class="px-6 py-3 rounded-full bg-[#080c82] text-white hover:bg-[#12369C] text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all shadow-sm btn-press cursor-pointer shrink-0"
              >
                S’inscrire · 15 $ offerts <span aria-hidden="true">→</span>
              </button>
            </div>
            <p v-if="newsletterSuccess" class="text-xs text-[#115A37] font-bold pt-3" role="status">
              ✓ Bienvenue au Carnet Boréal ! Votre code de 15 $ CAD a été envoyé dans votre boîte courriel.
            </p>
          </form>

          <!-- Réassurances sous le formulaire -->
          <div class="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs text-[#6588A8] font-medium">
            <span class="flex items-center gap-1.5">
              <span class="text-[#080c82] font-bold">✓</span> Code immédiat
            </span>
            <span class="flex items-center gap-1.5">
              <span class="text-[#080c82] font-bold">✓</span> Récits &amp; avant-premières
            </span>
            <span class="flex items-center gap-1.5">
              <span class="text-[#080c82] font-bold">✓</span> Zéro spam · 1 clic pour se désinscrire
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Mini-pilule flottante au scroll : Musique & Remonter -->
    <Transition name="fade-slide">
      <div
        v-if="scrollY > 400"
        class="fixed bottom-6 right-6 z-40 flex items-center gap-1.5 p-1 rounded-full bg-[#080c82]/90 text-white backdrop-blur-md shadow-2xl border border-white/20 transition-all hover:bg-[#080c82]"
      >
        <button
          type="button"
          class="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-white/10 transition-colors cursor-pointer"
          :aria-label="isPlaying ? 'Désactiver le son' : 'Activer le son'"
          :title="isPlaying ? 'Désactiver le son' : 'Activer le son'"
          @click="toggleMusic"
        >
          <!-- Icône Son Actif -->
          <svg v-if="isPlaying" class="w-3.5 h-3.5 text-[#38bdf8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
          </svg>
          <!-- Icône Son Désactivé -->
          <svg v-else class="w-3.5 h-3.5 text-white/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
          <span class="hidden sm:inline text-[11px]">{{ isPlaying ? 'Désactiver le son' : 'Activer le son' }}</span>
        </button>

        <button
          type="button"
          class="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/20 text-white transition-colors text-xs font-bold cursor-pointer"
          aria-label="Remonter en haut de page"
          @click="scrollToTop"
        >
          ↑
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import type { Category, Product } from '../../shared/types/commerce'
import { useCart } from '../composables/useCart'
import { useAmbientMusic } from '../composables/useAmbientMusic'

definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Douceur Boréale — Draps en Bambou de Luxe au Québec',
  description:
    'Literie de luxe au Québec 100% viscose de bambou : parures de draps satinées, draps-housses, housses de couette et taies thermorégulatrices certifiées OEKO-TEX®.'
})

// Musique douce d'ambiance céleste
const { isPlaying, toggleMusic } = useAmbientMusic()

// Suivi de défilement (Scroll Effects)
const scrollY = ref(0)
const scrollProgress = ref(0)

const heroCopyStyle = computed(() => {
  if (scrollY.value <= 0) return {}
  const offset = Math.min(160, scrollY.value * 0.28)
  const opacity = Math.max(0, 1 - scrollY.value / 340)
  return {
    transform: `translateY(-${offset}px)`,
    opacity
  }
})

const bedSceneStyle = computed(() => {
  if (scrollY.value <= 0) return {}
  const offset = Math.min(140, scrollY.value * 0.16)
  const scale = Math.max(0.94, 1 - scrollY.value * 0.00012)
  return {
    transform: `translateX(-50%) translateY(${offset}px) scale(${scale})`
  }
})

const cloudLeftStyle = computed(() => {
  if (scrollY.value <= 0) return {}
  return {
    transform: `translateX(-${scrollY.value * 0.14}px)`
  }
})

const cloudRightStyle = computed(() => {
  if (scrollY.value <= 0) return {}
  return {
    transform: `translateX(${scrollY.value * 0.14}px)`
  }
})

function scrollToTop() {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const { data } = await useFetch('/api/catalog', {
  query: { brandId: 'douceur-boreale' }
})

const categories = computed<Category[]>(() => data.value?.categories || [])
const products = computed<Product[]>(() => data.value?.products || [])

const { addItem, openDrawer } = useCart()

// Nouveautés Studio Matte (4 fiches présentées en mockups 3D studio — 100% Draps en Bambou)
const parachuteArrivals = [
  {
    id: 'db-arrival-1',
    productId: 'DEMO_DB_PARURE_BLANC_CRAIE',
    slug: 'parure-satin-bambou-blanc-craie',
    url: '/produit/parure-satin-bambou-blanc-craie',
    name: 'Parure Satin Bambou Blanc Craie',
    subtitle: '100% viscose issue de cellulose de bambou certifiée OEKO-TEX®, caresse soyeuse et éclat pur.',
    price: '219,00',
    badge: 'Nouveau',
    image: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
    colors: [
      { name: 'Craie', hex: '#FAF9F7' },
      { name: 'Sauge', hex: '#A7B6A7' },
      { name: 'Sable', hex: '#D6C5B2' }
    ]
  },
  {
    id: 'db-arrival-2',
    productId: 'DEMO_DB_COLLECTION_BLEU_NUIT',
    slug: 'collection-satin-bambou-bleu-nuit',
    url: '/produit/collection-satin-bambou-bleu-nuit',
    name: 'Collection Satin Bambou Bleu Nuit',
    subtitle: '100% viscose de bambou certifiée OEKO-TEX®, caresse soyeuse et fraîche.',
    price: '289,00',
    badge: 'Best-Seller',
    image: '/images/douceur-boreale/mockups/mockup_bed_bambou_bleu_nuit.jpg',
    colors: [
      { name: 'Bleu Nuit', hex: '#32475A' },
      { name: 'Sable Boréal', hex: '#D6C5B2' },
      { name: 'Ivoire', hex: '#F2EDE4' }
    ]
  },
  {
    id: 'db-arrival-3',
    productId: 'DEMO_DB_PARURE_VERT_SAUGE',
    slug: 'parure-satin-bambou-vert-sauge',
    url: '/produit/parure-satin-bambou-vert-sauge',
    name: 'Parure Satin Bambou Vert Sauge',
    subtitle: 'Viscose de bambou thermorégulatrice 4 saisons, souple, soyeuse et naturellement respirante.',
    price: '259,00',
    badge: 'Signature',
    image: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
    colors: [
      { name: 'Sauge', hex: '#A7B6A7' },
      { name: 'Ivoire', hex: '#F2EDE4' }
    ]
  },
  {
    id: 'db-arrival-4',
    productId: 'DEMO_DB_PARURE_BOTANIQUE_BOREAL',
    slug: 'parure-botanique-bambou-boreal',
    url: '/produit/parure-botanique-bambou-boreal',
    name: 'Parure Botanique Bambou Boréal',
    subtitle: 'Motifs floraux aquarelle boréale imprimés sur satin de bambou pur et hypoallergénique.',
    price: '269,00',
    badge: 'Édition Studio',
    image: '/images/douceur-boreale/mockups/mockup_bed_botanique_boreale.jpg',
    colors: [
      { name: 'Fleur Ambre', hex: '#E08E45' },
      { name: 'Feuille Sauge', hex: '#7A9A78' },
      { name: 'Fond Craie', hex: '#FAF9F7' }
    ]
  }
]

// État interactif du Studio Chambre Boréale (Mise en valeur immersive des produits)
const selectedArrivalIndex = ref(1) // Collection Satin Bambou Bleu Nuit (Best-Seller) par défaut
const selectedSize = ref('Queen')
const layoutMode = ref<'spotlight' | 'grid'>('spotlight')
const availableSizes = ['Simple', 'Double', 'Queen', 'King']

const activeArrival = computed(() => parachuteArrivals[selectedArrivalIndex.value] || parachuteArrivals[0])

function selectArrival(index: number) {
  selectedArrivalIndex.value = index
}

// Piliers de la Science du Sommeil Nuage (Sélecteur sensoriel interactif)
const sciencePillars = [
  {
    id: '01',
    tabLabel: '01 · Sommeil Apesanteur',
    badge: '01 Sommeil Profond & Zéro Pression',
    title: "La sensation d'apesanteur absolue",
    description:
      "Nos fibres micro-perforées de bambou épousent les contours de votre corps sans créer de résistance. 87% des dormeurs déclarent s'endormir plus rapidement dès la première nuit.",
    bullets: [
      'Élimination des points de tension musculaire',
      'Endormissement plus rapide certifié',
      'Adaptation morphologique immédiate sans écrasement'
    ],
    image: '/images/douceur-boreale/bento_01_sommeil_nuit.webp',
    imageAlt: 'Petit mouton 3D Douceur Boréale endormi sur un nuage étoilé',
    imageTag: 'Sommeil Nuit zZZ'
  },
  {
    id: '02',
    tabLabel: '02 · Satin 300 Fils',
    badge: '02 Tissage Satin 300 Fils Breveté',
    title: 'Plus doux que la soie, 100% végétal',
    description:
      'Une fluidité satinée sans pareille qui protège votre fibre capillaire contre les frisottis et respecte les peaux les plus sensibles au réveil. Zéro marque de pli sur le visage.',
    bullets: [
      'Anti-frisottis & anti-froissement visage au réveil',
      'Idéal peaux sensibles, réactives et atopiques',
      'Toucher soyeux digne d’un hôtel 5 étoiles'
    ],
    image: '/images/douceur-boreale/bento_02_satin_nuage.webp',
    imageAlt: 'Parure de lit soyeuse en satin de bambou posée sur un nuage',
    imageTag: 'Tissage Soyeux 300 Fils'
  },
  {
    id: '03',
    tabLabel: '03 · Lavable 30°C',
    badge: '03 Entretien Simplissime',
    title: 'Lavable en machine, zéro repassage',
    description:
      'Contrairement à la soie fragile, le satin de bambou est fait pour la vraie vie. Il ne rétrécit pas et devient encore plus doux au fil des lavages.',
    bullets: [
      'Cycle délicat à l’eau froide (30°C en machine)',
      'Séchage ultra-rapide à l’air libre',
      'Ne bouloche pas, conserve sa brillance naturelle'
    ],
    image: '/images/douceur-boreale/bento_03_lit_douceur.webp',
    imageAlt: 'Lit immaculé habillé de draps en bambou flottant sur un nuage étoilé',
    imageTag: 'Cycle Délicat 30°C'
  },
  {
    id: '04',
    tabLabel: '04 · Thermorégulation Active',
    badge: '04 Thermorégulation 4 Saisons',
    title: 'Frais en été, douillet au cœur de l’hiver',
    description:
      'Nos draps respirent avec vous. La fibre de bambou évacue l’excès de chaleur 3 fois plus vite que le coton traditionnel pour maintenir votre corps à température constante.',
    bullets: [
      'Évacuation active de l’humidité corporelle',
      'Régulation thermique naturelle 4 saisons',
      'Confort 365 nuits par an au Québec'
    ],
    image: '/images/douceur-boreale/bento_04_thermo_aurore.webp',
    imageAlt: 'Petit mouton 3D Douceur Boréale au réveil dans un ciel rose doré',
    imageTag: 'Fraîcheur & Cocon 4 Saisons'
  }
]

const activeScienceIndex = ref(0)
const currentPillar = computed(() => sciencePillars[activeScienceIndex.value])

// Story Cards du défilement automatique
const storyCards = [
  {
    id: 'macro',
    type: 'macro',
    chip: 'Satin 300 fils',
    image: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp',
    imageAlt: 'Draps en satin de bambou vert sauge, gros plan sur la texture soyeuse'
  },
  {
    id: 'illustration',
    type: 'sky',
    title: 'Parfait pour tous les dormeurs',
    image: '/images/douceur-boreale/generated/line_hug_pillow.jpg',
    ctaText: 'Trouver ma taille →',
    ctaUrl: '/catalogue'
  },
  {
    id: 'brand',
    type: 'brand',
    title: 'Douceur\nBoréale',
    image: '/images/douceur-boreale/bento_01_sommeil_nuit.webp',
    imageAlt: 'Petit mouton endormi sur un nuage sous la pleine lune'
  },
  {
    id: 'question',
    type: 'question',
    title: 'Pourquoi dort-on encore dans des draps qui grattent ?',
    image: '/images/douceur-boreale/bento_03_lit_douceur.webp',
    imageAlt: 'Lit habillé de draps en bambou flottant sur un nuage étoilé'
  },
  {
    id: 'review',
    type: 'review',
    quote: '« J’ai toujours chaud la nuit. Depuis ces draps, je ne me réveille plus en sueur. Et ils sont tellement doux! »',
    author: 'Mélanie D. · Laval · Avis vérifié',
    image: '/images/douceur-boreale/Draps_et_ensembles/DB-016_draps_bleu_nuit_ambiance_chaude.jpg',
    imageAlt: 'Chambre chaleureuse, lit habillé de draps bleu nuit'
  }
]

const tickerPaused = ref(false)

// Comparatif bambou / coton / microfibre
const comparisonRows = [
  { label: 'Toucher soyeux dès la 1re nuit', cotton: false, micro: true },
  { label: 'Respirant, frais en été', cotton: true, micro: false },
  { label: 'Doux pour les peaux sensibles', cotton: true, micro: false },
  { label: 'S’adoucit au lavage, ne bouloche pas', cotton: false, micro: false },
  { label: 'Fibre d’origine végétale', cotton: true, micro: false }
]

// Pensé pour la vraie vie (illustrations line-art)
const lifePerks = [
  {
    title: 'Frais l’été, cosy l’hiver',
    text: 'La fibre de bambou évacue l’humidité et suit votre température, des canicules de juillet aux nuits de janvier.',
    image: '/images/douceur-boreale/generated/line_thermo.png'
  },
  {
    title: 'Lavable à 30 °C',
    text: 'Cycle délicat, séchage à l’air libre, zéro repassage. Des draps faits pour la vraie vie, pas pour la vitrine.',
    image: '/images/douceur-boreale/generated/line_washing.png'
  },
  {
    title: 'Livré chez vous en douceur',
    text: 'Expédition rapide depuis Montréal partout au Québec et au Canada, offerte dès 100 $ d’achat.',
    image: '/images/douceur-boreale/generated/line_delivery.png'
  }
]

// Composez votre lit nuage
const bedSteps = [
  { title: 'Votre taille', text: 'Simple, Double, Queen ou King, bonnet profond de 16 po.' },
  { title: 'Votre nuance', text: 'Ivoire, Sauge, Bleu nuit, Sable, Perle ou Anthracite.' },
  { title: 'Votre formule', text: 'Ensemble de draps ou version complète avec housse de couette.' }
]

// Newsletter
const newsletterEmail = ref('')
const newsletterSuccess = ref(false)
function handleNewsletter() {
  if (newsletterEmail.value) {
    newsletterSuccess.value = true
    newsletterEmail.value = ''
    setTimeout(() => {
      newsletterSuccess.value = false
    }, 5000)
  }
}

// Ajout rapide au panier
function quickAddToCart(item: typeof parachuteArrivals[0]) {
  const prod =
    products.value.find((p) => p.slug === item.slug || p.id === item.productId) ||
    products.value[0]
  if (prod && prod.variants[0]) {
    addItem(prod, prod.variants[0], 1)
    openDrawer()
  }
}

// Contrôle d’animation et carrousel des 2 Héros (synchronisé avec prefers-reduced-motion)
const heroPaused = ref(false)
const activeHeroSlide = ref<0 | 1>(0)
const heroSliderPaused = ref(false)

function setHeroSlide(index: 0 | 1) {
  activeHeroSlide.value = index
}

function toggleHeroSlide() {
  activeHeroSlide.value = activeHeroSlide.value === 0 ? 1 : 0
}

onMounted(() => {
  const reduction = window.matchMedia('(prefers-reduced-motion: reduce)')
  heroPaused.value = reduction.matches
  const handleReductionChange = (event: MediaQueryListEvent) => {
    heroPaused.value = event.matches
  }
  reduction.addEventListener('change', handleReductionChange)

  // Alternance douce automatique entre les 2 Héros (pause au survol / focus / reduced-motion)
  const heroAutoTimer = window.setInterval(() => {
    if (!heroSliderPaused.value && !heroPaused.value) {
      toggleHeroSlide()
    }
  }, 9000)

  // Suivi passif du scroll (Parallaxe et barre de progression)
  const updateScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0
    scrollY.value = y
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress.value = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
  }
  window.addEventListener('scroll', updateScroll, { passive: true })
  updateScroll()

  // IntersectionObserver pour l'effet de révélation fluide au scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  )

  document.querySelectorAll('.scroll-reveal').forEach((el) => {
    observer.observe(el)
  })

  onUnmounted(() => {
    window.clearInterval(heroAutoTimer)
    reduction.removeEventListener('change', handleReductionChange)
    window.removeEventListener('scroll', updateScroll)
    observer.disconnect()
  })
})
</script>

<style scoped>
.db-hero-wrapper {
  position: relative;
  width: 100%;
  height: calc(100dvh - var(--app-header-height, 108px));
  min-height: calc(100dvh - var(--app-header-height, 108px));
  max-height: calc(100dvh - var(--app-header-height, 108px));
  overflow: hidden;
  background-color: #181f47;
}

.db-hero-slide {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: opacity 700ms cubic-bezier(0.22, 1, 0.36, 1);
}

.db-hero-slide.is-active {
  opacity: 1;
  z-index: 2;
  pointer-events: auto;
}

.db-hero-slide.is-inactive {
  opacity: 0;
  z-index: 1;
  pointer-events: none;
}

.db-hero {
  --ink: #080c82;
  --ivory: #fff5ed;
  --cloud-image: url("/images/douceur-boreale/hero_cloud_sprite.webp");
  isolation: isolate;
  overflow: hidden;
  display: grid;
  justify-items: center;
  grid-template-rows: auto 1fr;
  color: var(--ivory);
  text-align: center;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  background: linear-gradient(180deg, #22228c 0%, #5969ba 54%, #bbc0e3 100%);
}

.db-hero-editorial {
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  background-color: #181f47;
}

.db-hero-editorial-title {
  font-size: clamp(2.85rem, 5.2vw, 4.75rem);
}

.sky {
  position: absolute;
  z-index: -4;
  inset: 0;
  pointer-events: none;
}

.sky--dusk {
  background: radial-gradient(ellipse at 47% 110%, #ffcdaa, transparent 78%),
    linear-gradient(180deg, #322457, #93607d 56%, #edaa9e);
  animation: dusk 25s ease-in-out infinite;
}

.sky--night {
  background: radial-gradient(ellipse at 67% 110%, #515a9b, transparent 72%),
    linear-gradient(180deg, #0b0e4c, #1c255a 55%, #4c568d);
  animation: night 25s ease-in-out infinite;
}

.stars {
  position: absolute;
  inset: 0 0 25%;
  background:
    radial-gradient(circle at 15% 17%, #fff9 0 1px, transparent 2px),
    radial-gradient(circle at 27% 54%, #fff8 0 1px, transparent 2px),
    radial-gradient(circle at 78% 16%, #fff8 0 1px, transparent 2px),
    radial-gradient(circle at 87% 58%, #fff8 0 1px, transparent 2px),
    radial-gradient(circle at 93% 27%, #fff9 0 1px, transparent 2px),
    radial-gradient(circle at 64% 49%, #fff6 0 1px, transparent 2px);
}

@keyframes dusk {
  0%, 15%, 88%, 100% { opacity: 0; }
  36%, 52% { opacity: 1; }
}

@keyframes night {
  0%, 43%, 98%, 100% { opacity: 0; }
  64%, 79% { opacity: 1; }
}

.hero-copy {
  z-index: 3;
  position: relative;
  padding: clamp(2.5rem, 5.5vh, 5.5rem) 1rem 0;
}

.hero-copy h1 {
  margin: 0;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: clamp(2.75rem, 5.8vw, 5.5rem);
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
  text-shadow: 0 4px 28px rgba(12, 16, 84, 0.4);
}

.hero-copy h1 em {
  font-weight: 800;
  font-style: italic;
  white-space: nowrap;
}

.hero-copy p {
  margin: 1rem auto 1.3rem;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: clamp(1rem, 1.35vw, 1.15rem);
  font-weight: 400;
  line-height: 1.5;
  letter-spacing: -0.01em;
  max-width: 32rem;
}

.db-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  min-height: 44px;
  padding: 0.6rem 1.1rem;
  border: 1px solid currentColor;
  border-radius: 100vw;
  background: transparent;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 180ms ease, color 180ms ease, border-color 180ms ease;
}

.db-hero :focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}

.hero-cta {
  border-color: var(--ivory);
  background: var(--ivory);
  color: var(--ink);
}

.hero-cta:hover {
  background: var(--ink);
  color: var(--ivory);
  border-color: var(--ivory);
}

.bed-scene {
  position: absolute;
  z-index: -1;
  left: 50%;
  bottom: 5%;
  width: min(75%, 70rem);
  height: 63%;
  margin: 0;
  transform: translateX(-50%);
}

.bed-scene img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  filter: drop-shadow(0 28px 22px #19215b48);
}

.cloud {
  position: absolute;
  z-index: var(--layer, -2);
  width: var(--width);
  aspect-ratio: 2.45;
  left: var(--left);
  bottom: var(--bottom);
  background: var(--cloud-image) center / contain no-repeat;
  opacity: var(--opacity, 1);
  filter: blur(var(--blur, 0px));
  animation: drift var(--duration, 20s) ease-in-out infinite alternate;
  animation-delay: var(--delay, 0s);
  pointer-events: none;
}

@keyframes drift {
  from { transform: translate(-4%, 2%) scaleX(var(--flip, 1)); }
  to { transform: translate(12%, -8%) scaleX(var(--flip, 1)); }
}

.cloud--upper-left { --width: 15%; --left: 10%; --bottom: 42%; --opacity: 0.87; --duration: 16s; --delay: -6s; }
.cloud--upper-right { --width: 15%; --left: 77%; --bottom: 46%; --opacity: 0.8; --duration: 21s; --flip: -1; }
.cloud--small { --width: 8%; --left: 83%; --bottom: 65%; --opacity: 0.65; --duration: 21s; --delay: -4s; }
.cloud--base-left { --width: 66%; --left: -22%; --bottom: -15%; --duration: 21s; --delay: -5s; }
.cloud--base-right { --width: 67%; --left: 55%; --bottom: -17%; --duration: 24s; --delay: -14s; --flip: -1; }
.cloud--front { --width: 64%; --left: 23%; --bottom: -23%; --layer: 1; --blur: 1px; --duration: 18s; --delay: -8s; }

.haze {
  position: absolute;
  z-index: 2;
  inset: auto 0 0;
  height: 11%;
  background: linear-gradient(transparent, #c0c2e397);
  pointer-events: none;
}

.hero-controls {
  position: absolute;
  z-index: 20;
  right: 1.15rem;
  bottom: 1.15rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}

.sound-control {
  color: white;
  background: #17174f;
  border-color: #fff7;
  backdrop-filter: blur(8px);
}

.sound-control:hover {
  background: #29296a;
  color: white;
}

.sound-control.is-active {
  background: #080c82;
  border-color: #38bdf8;
  box-shadow: 0 0 16px rgba(56, 189, 248, 0.45);
}

.sound-eq {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 14px;
}

.sound-bar {
  width: 2.5px;
  background: #38bdf8;
  border-radius: 2px;
  animation: eq-bounce 0.8s ease-in-out infinite alternate;
}

.sound-bar.bar-1 {
  height: 60%;
  animation-delay: 0.1s;
}

.sound-bar.bar-2 {
  height: 100%;
  animation-delay: 0.3s;
  background: #ffffff;
}

.sound-bar.bar-3 {
  height: 40%;
  animation-delay: 0.2s;
}

@keyframes eq-bounce {
  0% { height: 25%; }
  100% { height: 100%; }
}

.motion {
  position: static;
  color: white;
  background: #17174f;
  border-color: #fff7;
  backdrop-filter: blur(8px);
}

.motion:hover {
  background: #29296a;
  color: white;
}

/* Effets de défilement (Scroll Reveal Animations) */
.scroll-reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1), transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.scroll-reveal.is-revealed {
  opacity: 1;
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(12px) scale(0.95);
}

.db-hero-wrapper[data-paused] .animated {
  animation-play-state: paused;
}

.carnet-title {
  font-family: "Baskerville", "Libre Baskerville", "Times New Roman", serif;
  letter-spacing: -0.04em;
  line-height: 0.98;
}

.carnet-title em {
  font-style: italic;
}

@media (max-width: 720px) {
  .db-hero-wrapper {
    height: calc(100dvh - var(--app-header-height, 100px));
    min-height: calc(100dvh - var(--app-header-height, 100px));
    max-height: calc(100dvh - var(--app-header-height, 100px));
  }

  .hero-copy {
    padding-top: clamp(2.65rem, 7vh, 4rem);
  }

  .hero-copy h1 {
    font-size: clamp(2.65rem, 10.2vw, 4.75rem);
  }

  .hero-copy h1 em {
    display: block;
  }

  .hero-copy p {
    max-width: 23rem;
  }

  .bed-scene {
    width: min(100%, 35rem);
    height: 54%;
    bottom: 10%;
  }

  .cloud--upper-left { --width: 27%; --left: -6%; --bottom: 42%; }
  .cloud--upper-right { --width: 23%; --left: 80%; --bottom: 40%; }
  .cloud--small { display: none; }
  .cloud--base-left { --width: 90%; --left: -31%; --bottom: -3%; }
  .cloud--base-right { --width: 105%; --left: 49%; --bottom: -5%; }
  .cloud--front { --width: 106%; --left: 0%; --bottom: -10%; }
}
.db-story-ticker-wrapper {
  overflow: hidden;
  width: 100%;
  position: relative;
  padding: 0.5rem 0 1.5rem;
  mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 3%, black 97%, transparent 100%);
}

.db-story-ticker {
  display: flex;
  width: max-content;
  gap: 1.25rem;
  animation: dbStoryScroll 48s linear infinite;
  will-change: transform;
}

.db-story-ticker.is-paused,
.db-story-ticker:hover,
.db-story-ticker:focus-within {
  animation-play-state: paused;
}

.db-story-track {
  display: flex;
  gap: 1.25rem;
  flex-shrink: 0;
}

@keyframes dbStoryScroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-50% - 0.625rem));
  }
}

@media (prefers-reduced-motion: reduce) {
  .db-story-ticker {
    animation: none;
  }
  .db-story-ticker-wrapper {
    overflow-x: auto;
    mask-image: none;
    -webkit-mask-image: none;
  }
}

.db-story {
  position: relative;
  flex: 0 0 auto;
  width: clamp(15rem, 22vw, 17.5rem);
  aspect-ratio: 9 / 15;
  border-radius: 1.5rem;
  overflow: hidden;
  scroll-snap-align: start;
  background-color: #0b0e4c;
  box-shadow: 0 18px 40px -26px rgba(11, 14, 76, 0.55);
}

.db-story--sky {
  background-color: #bfe0ff;
  color: #0b0e4c;
}

.db-story-chip {
  position: absolute;
  left: 0.9rem;
  bottom: 0.9rem;
  padding: 0.35rem 0.8rem;
  border-radius: 100vw;
  background: rgba(255, 245, 237, 0.92);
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
