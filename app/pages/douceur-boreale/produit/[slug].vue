<template>
  <div class="min-h-screen bg-[#F8FAFC] text-[#0A193B] antialiased selection:bg-[#B0DEFF] selection:text-[#051A47] pb-20">
    <!-- ===================================================================
         1. FIL D'ARIANE ÉPURÉ
         =================================================================== -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
      <nav aria-label="Fil d’Ariane" class="text-xs text-[#6588A8] flex flex-wrap items-center gap-2">
        <NuxtLink to="/douceur-boreale" class="hover:text-[#051A47] transition-colors">
          Accueil
        </NuxtLink>
        <span>/</span>
        <NuxtLink to="/douceur-boreale/catalogue" class="hover:text-[#051A47] transition-colors">
          Draps en Bambou
        </NuxtLink>
        <span>/</span>
        <span class="font-semibold text-[#051A47] truncate max-w-xs sm:max-w-md">
          {{ product?.name || 'Parure en Satin de Bambou' }}
        </span>
      </nav>
    </div>

    <!-- ===================================================================
         2. SECTION PRINCIPALE DU PRODUIT (2 COLONNES STUDIO MATTE)
         =================================================================== -->
    <section v-if="product" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <!-- ===============================================================
             COLONNE GAUCHE : GALERIE PHOTO STUDIO ÉPURÉE
             =============================================================== -->
        <div class="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
          <!-- Visuel Principal -->
          <div class="relative aspect-square w-full rounded-3xl overflow-hidden bg-[#F0F7FF] border border-[#B0DEFF]/40 shadow-sm flex items-center justify-center group">
            <picture v-if="activeImage" class="w-full h-full block">
              <source :srcset="activeImage.webpUrl" type="image/webp" />
              <img
                :src="activeImage.fallbackJpgUrl"
                :alt="activeImage.alt"
                :width="activeImage.width"
                :height="activeImage.height"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </picture>

            <!-- Badge Coussin Signature DB / Studio Matte -->
            <div class="absolute top-4 left-4 flex flex-wrap gap-2">
              <span class="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#051A47] text-white shadow-md">
                100% Satin de Bambou
              </span>
              <span class="px-3 py-1.5 rounded-full text-xs font-medium bg-white/90 backdrop-blur-md text-[#051A47] border border-[#B0DEFF]/40 shadow-xs">
                Certifié OEKO-TEX®
              </span>
            </div>

            <!-- Monogramme Boréal DB Coin Supérieur Droit -->
            <div class="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#051A47] text-xs font-black border border-[#B0DEFF]/40 shadow-xs">
              DB
            </div>

            <!-- Indicateur zoom interactif -->
            <div class="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-medium text-[#051A47] shadow-xs pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
              Toucher soyeux 300 fils
            </div>
          </div>

          <!-- Miniatures Galerie -->
          <div v-if="product.images.length > 1" class="grid grid-cols-4 sm:grid-cols-5 gap-3">
            <button
              v-for="(img, idx) in product.images"
              :key="img.id"
              type="button"
              class="relative aspect-square rounded-2xl overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12369C] bg-[#F0F7FF] p-0.5"
              :class="selectedImageIndex === idx ? 'border-[#051A47] shadow-md scale-102 ring-1 ring-[#051A47]' : 'border-transparent opacity-70 hover:opacity-100 hover:border-[#B0DEFF]'"
              :aria-label="`Afficher le visuel ${img.alt}`"
              @click="selectedImageIndex = idx"
            >
              <img
                :src="img.webpUrl"
                :alt="img.alt"
                width="160"
                height="160"
                class="w-full h-full object-cover rounded-xl"
              />
            </button>
          </div>

          <!-- Reassurance Strip Mini sous la Galerie -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            <div class="p-3 rounded-2xl bg-white border border-[#B0DEFF]/30 text-center flex flex-col items-center justify-center">
              <svg class="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.4 6.9 6.9 2.4-6.9 2.4L12 22l-2.4-6.9L2.7 12.7l6.9-2.4z" />
              </svg>
              <span class="text-[11px] font-bold text-[#051A47] block mt-1.5">Satin 300 fils</span>
              <span class="text-[10px] text-[#6588A8]">Toucher soyeux anti-friction</span>
            </div>
            <div class="p-3 rounded-2xl bg-white border border-[#B0DEFF]/30 text-center flex flex-col items-center justify-center">
              <svg class="w-5 h-5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
                <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
                <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
              </svg>
              <span class="text-[11px] font-bold text-[#051A47] block mt-1.5">Thermorégulation</span>
              <span class="text-[10px] text-[#6588A8]">Frais l'été, chaud l'hiver</span>
            </div>
            <div class="p-3 rounded-2xl bg-white border border-[#B0DEFF]/30 text-center flex flex-col items-center justify-center">
              <svg class="w-5 h-5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                <circle cx="12" cy="13" r="3" />
              </svg>
              <span class="text-[11px] font-bold text-[#051A47] block mt-1.5">Lavable à 30°C</span>
              <span class="text-[10px] text-[#6588A8]">Zéro repassage requis</span>
            </div>
            <div class="p-3 rounded-2xl bg-white border border-[#B0DEFF]/30 text-center flex flex-col items-center justify-center">
              <svg class="w-5 h-5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span class="text-[11px] font-bold text-[#051A47] block mt-1.5">Livraison offerte</span>
              <span class="text-[10px] text-[#6588A8]">Dès 100 $ au Canada</span>
            </div>
          </div>
        </div>

        <!-- ===============================================================
             COLONNE DROITE : SÉLECTEUR DE VARIANTES & CONFIGURATEUR SOYEUX
             =============================================================== -->
        <div class="lg:col-span-6 space-y-6">
          <!-- En-tête : Titre & Prix -->
          <div class="space-y-3 border-b border-[#B0DEFF]/40 pb-6">
            <h1 class="font-sans text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#051A47] tracking-tight leading-[1.12]">
              {{ product.name }}
            </h1>

            <div class="flex items-baseline gap-3 pt-1">
              <span class="text-3xl sm:text-4xl font-extrabold text-[#051A47] tabular-nums">
                {{ displayPriceLabel }}
              </span>
              <span class="text-xs text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                ✓ En stock à l'Atelier Montréal
              </span>
            </div>

            <p class="text-xs text-[#6588A8]">
              Taxes calculées à l'étape suivante · Livraison rapide avec suivi Poste Canada
            </p>
          </div>

          <!-- Description Épurée -->
          <p class="text-sm sm:text-base text-[#4E6B88] leading-relaxed font-normal">
            {{ product.description }}
          </p>

          <!-- ===========================================================
               SÉLECTEUR 1 : NUANCE & COLORIS BORÉAL
               =========================================================== -->
          <div v-if="availableColors.length > 0" class="space-y-3 bg-white p-5 rounded-3xl border border-[#B0DEFF]/30 shadow-xs">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold uppercase tracking-wider text-[#051A47]">
                Nuance Boréale : <span class="font-normal text-[#12369C]">{{ selectedColor }}</span>
              </span>
              <span class="text-[11px] text-[#6588A8]">100% teinture végétale inaltérable</span>
            </div>

            <div class="flex flex-wrap items-center gap-3" role="radiogroup" aria-label="Choisir une nuance">
              <button
                v-for="c in availableColors"
                :key="c.name"
                type="button"
                class="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-xs font-semibold transition-all btn-press"
                :class="
                  selectedColor === c.name
                    ? 'border-[#051A47] bg-[#051A47] text-white shadow-md ring-2 ring-[#051A47]/20'
                    : 'border-[#B0DEFF]/40 bg-white text-[#051A47] hover:border-[#12369C]/50'
                "
                @click="selectColor(c.name)"
              >
                <span
                  class="w-4 h-4 rounded-full border border-black/20 shadow-2xs"
                  :style="{ backgroundColor: c.hex }"
                />
                <span>{{ c.name }}</span>
              </button>
            </div>
          </div>

          <!-- ===========================================================
               SÉLECTEUR 2 : TAILLE DU LIT (SIMPLE, DOUBLE, QUEEN, KING)
               =========================================================== -->
          <div v-if="availableSizes.length > 0" class="space-y-3 bg-white p-5 rounded-3xl border border-[#B0DEFF]/30 shadow-xs">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold uppercase tracking-wider text-[#051A47]">
                Taille du matelas : <span class="font-normal text-[#12369C]">{{ selectedSize }}</span>
              </span>
              <span class="text-[11px] text-[#6588A8]">Bonnet 16" (40 cm) adapté aux surmatelas</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5" role="radiogroup" aria-label="Choisir une taille">
              <button
                v-for="size in availableSizes"
                :key="size"
                type="button"
                class="py-3 px-3 rounded-2xl border text-xs font-bold text-center transition-all btn-press flex flex-col items-center justify-center gap-0.5"
                :class="
                  selectedSize === size
                    ? 'border-[#051A47] bg-[#051A47] text-white shadow-md'
                    : 'border-[#B0DEFF]/40 bg-[#F8FAFC] text-[#051A47] hover:bg-white hover:border-[#12369C]'
                "
                @click="selectedSize = size"
              >
                <span>{{ size }}</span>
                <span
                  v-if="size === 'Queen'"
                  class="text-[9px] uppercase tracking-wider"
                  :class="selectedSize === size ? 'text-[#B0DEFF]' : 'text-[#6588A8]'"
                >
                  Populaire
                </span>
              </button>
            </div>
          </div>

          <!-- ===========================================================
               SÉLECTEUR 3 : FORMULE (AVEC OU SANS HOUSSE DE COUETTE)
               =========================================================== -->
          <div v-if="availableConfigs.length > 1" class="space-y-3 bg-white p-5 rounded-3xl border border-[#B0DEFF]/30 shadow-xs">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold uppercase tracking-wider text-[#051A47]">
                Formule de Literie :
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Choisir la configuration">
              <button
                v-for="conf in availableConfigs"
                :key="conf"
                type="button"
                class="p-4 rounded-2xl border text-left text-xs transition-all btn-press flex flex-col justify-between"
                :class="
                  selectedConfig === conf
                    ? 'border-[#051A47] bg-[#F0F7FF] text-[#051A47] font-semibold ring-2 ring-[#051A47]/15'
                    : 'border-[#B0DEFF]/40 bg-white text-[#4E6B88] hover:border-[#12369C]'
                "
                @click="selectedConfig = conf"
              >
                <div class="flex items-center justify-between w-full mb-1">
                  <span class="font-bold text-sm text-[#051A47]">{{ conf }}</span>
                  <span
                    class="w-4 h-4 rounded-full border flex items-center justify-center text-[10px]"
                    :class="selectedConfig === conf ? 'border-[#051A47] bg-[#051A47] text-white' : 'border-[#B0DEFF]'"
                  >
                    ✓
                  </span>
                </div>
                <span class="text-[11px] text-[#6588A8] leading-tight">
                  {{
                    conf === 'Ensemble avec housse de couette'
                      ? 'Drap plat + drap-housse + housse de couette satinée + 2 taies'
                      : 'Drap plat soyeux + drap-housse bonnet 16" + 2 taies d’oreiller'
                  }}
                </span>
              </button>
            </div>
          </div>

          <!-- ===========================================================
               ACTION D'ACHAT : QUANTITÉ & BOUTON AJOUT PANIER STUDIO MATTE
               =========================================================== -->
          <div class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/50 shadow-md space-y-4">
            <div class="flex flex-col sm:flex-row items-center gap-3">
              <!-- Compteur de Quantité Pilule -->
              <div class="inline-flex items-center border border-[#B0DEFF] rounded-full bg-[#F0F7FF] p-1 shrink-0">
                <button
                  type="button"
                  class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[#051A47] hover:bg-white transition-colors"
                  aria-label="Diminuer la quantité"
                  @click="quantity = Math.max(1, quantity - 1)"
                >
                  −
                </button>
                <span class="px-5 text-sm font-extrabold text-[#051A47] tabular-nums">{{ quantity }}</span>
                <button
                  type="button"
                  class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[#051A47] hover:bg-white transition-colors"
                  aria-label="Augmenter la quantité"
                  @click="quantity = Math.min(20, quantity + 1)"
                >
                  +
                </button>
              </div>

              <!-- Bouton Principal CTA Sombre Studio Matte -->
              <button
                type="button"
                :disabled="!currentVariant || currentVariant.inventoryStatus === 'out_of_stock'"
                class="w-full sm:flex-1 py-4 px-8 rounded-full bg-[#0F172A] hover:bg-black text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-0.5 border border-white/10 btn-press disabled:opacity-45 disabled:cursor-not-allowed text-center"
                @click="handleAddToCart"
              >
                <span v-if="currentVariant?.inventoryStatus === 'out_of_stock'">
                  Rupture temporaire
                </span>
                <span v-else>
                  Ajouter au Panier · {{ totalPriceLabel }}
                </span>
              </button>
            </div>

            <!-- Feedback ajout au panier -->
            <transition name="fade">
              <div
                v-if="addedFeedback"
                class="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900 flex items-center justify-between"
                aria-live="polite"
              >
                <div class="flex items-center gap-2">
                  <span class="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">✓</span>
                  <span>Ajouté au panier : <strong>{{ currentVariant?.title }}</strong></span>
                </div>
                <button
                  type="button"
                  class="underline text-emerald-950 font-bold hover:text-emerald-800"
                  @click="openDrawer"
                >
                  Voir mon panier →
                </button>
              </div>
            </transition>
          </div>

          <!-- ===========================================================
               DÉTAILS TECHNIQUES & COMPOSITION TEXTILE CANADA
               =========================================================== -->
          <div v-if="product.beddingMeta" class="space-y-3 pt-2">
            <!-- Composition -->
            <div class="p-5 rounded-3xl bg-white border border-[#B0DEFF]/30 shadow-xs space-y-2">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#051A47]">
                <svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2.5.5 4-1 9.5A7 7 0 0 1 11 20z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6" />
                </svg>
                <span>Composition &amp; Pureté Textile</span>
              </div>
              <p class="text-sm font-semibold text-[#051A47]">
                {{ product.beddingMeta.fibreDesignation }}
              </p>
              <p class="text-xs text-[#6588A8] leading-relaxed">
                {{ product.beddingMeta.compositionNote }}
              </p>
            </div>

            <!-- Pièces Incluses -->
            <div
              v-if="selectedConfig && product.beddingMeta.piecesIncludedByConfig[selectedConfig]"
              class="p-5 rounded-3xl bg-white border border-[#B0DEFF]/30 shadow-xs space-y-2"
            >
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#051A47]">
                <svg class="w-4 h-4 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
                <span>Contenu du colis ({{ selectedConfig }})</span>
              </div>
              <ul class="text-xs text-[#4E6B88] space-y-1.5 list-disc list-inside">
                <li
                  v-for="piece in product.beddingMeta.piecesIncludedByConfig[selectedConfig]"
                  :key="piece"
                >
                  {{ piece }}
                </li>
              </ul>
            </div>

            <!-- Entretien -->
            <div class="p-5 rounded-3xl bg-white border border-[#B0DEFF]/30 shadow-xs space-y-2">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#051A47]">
                <svg class="w-4 h-4 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  <circle cx="12" cy="13" r="3" />
                </svg>
                <span>Conseils d’entretien simplissime</span>
              </div>
              <ul class="text-xs text-[#4E6B88] space-y-1.5 list-disc list-inside">
                <li v-for="care in product.beddingMeta.careInstructions" :key="care">
                  {{ care }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         3. SECTION ÉDITORIALE : LA SCIENCE DU SATIN DE BAMBOU (BENTO 4 TUILES STUDIO MATTE)
         =================================================================== -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28">
      <div class="bg-[#F0F7FF] border border-[#B0DEFF]/40 rounded-3xl p-8 sm:p-12 space-y-10 shadow-xs">
        <div class="text-center max-w-2xl mx-auto space-y-2">
          <span class="px-3.5 py-1 rounded-full bg-white text-[#051A47] border border-[#B0DEFF]/40 text-xs font-bold tracking-[0.2em] uppercase">
            La Science du Sommeil Nuage
          </span>
          <h2 class="font-sans text-3xl sm:text-4xl font-extrabold text-[#051A47] tracking-tight">
            Les 4 super-pouvoirs de cette parure
          </h2>
          <p class="text-xs sm:text-sm text-[#6588A8]">
            Une matière 100% végétale vivante, douce pour votre peau et thermorégulatrice toute la nuit.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-[#051A47] text-white p-6 rounded-3xl border border-white/10 shadow-md flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <span class="inline-flex px-2.5 py-1 rounded-full bg-white/10 text-[#B0DEFF] text-[11px] font-bold uppercase tracking-widest">01 · Apesanteur</span>
              <h3 class="font-extrabold text-base text-white">Sommeil Profond &amp; Zéro Pression</h3>
              <p class="text-xs text-white/80 leading-relaxed">
                Micro-fibres de bambou qui épousent votre corps sans friction pour un endormissement plus rapide.
              </p>
            </div>
            <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A193B] border border-white/10">
              <img
                src="/images/douceur-boreale/bento_01_sommeil_nuit.webp"
                alt="Petit mouton 3D Douceur Boréale endormi sous un drap soyeux sur un nuage devant la pleine lune"
                width="640"
                height="360"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-[#B0DEFF]/40 shadow-xs flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <span class="inline-flex px-2.5 py-1 rounded-full bg-[#EAF5FF] text-[#12369C] text-[11px] font-bold uppercase tracking-widest">02 · Satin 300 Fils</span>
              <h3 class="font-extrabold text-base text-[#051A47]">Plus Doux que la Soie</h3>
              <p class="text-xs text-[#6588A8] leading-relaxed">
                Tissage satin 300 fils à friction quasi-nulle. Protège la peau des plis au réveil et prévient les frisottis.
              </p>
            </div>
            <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-[#F8FAFC] border border-black/5">
              <img
                src="/images/douceur-boreale/bento_02_satin_nuage.webp"
                alt="Parure de lit soyeuse en satin de bambou Douceur Boréale posée sur un nuage moelleux"
                width="640"
                height="360"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <div class="bg-white p-6 rounded-3xl border border-[#B0DEFF]/40 shadow-xs flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <span class="inline-flex px-2.5 py-1 rounded-full bg-[#EAF5FF] text-[#12369C] text-[11px] font-bold uppercase tracking-widest">03 · Entretien 30°C</span>
              <h3 class="font-extrabold text-base text-[#051A47]">Lavable en Machine &amp; Durable</h3>
              <p class="text-xs text-[#6588A8] leading-relaxed">
                Conçu pour la vraie vie : cycle délicat à 30°C, séchage rapide à l'air libre et zéro repassage requis.
              </p>
            </div>
            <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A193B] border border-[#B0DEFF]/30">
              <img
                src="/images/douceur-boreale/bento_03_lit_douceur.webp"
                alt="Lit immaculé habillé de draps en bambou Douceur Boréale flottant sur un nuage étoilé"
                width="640"
                height="360"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
          </div>

          <div class="bg-gradient-to-br from-[#FFF5EE] via-[#FDE8DA] to-[#FFE9DC] p-6 rounded-3xl border border-[#F7C5A8]/50 shadow-xs flex flex-col justify-between space-y-4">
            <div class="space-y-2">
              <span class="inline-flex px-2.5 py-1 rounded-full bg-white/80 text-[#B85D26] text-[11px] font-bold uppercase tracking-widest">04 · 4 Saisons</span>
              <h3 class="font-extrabold text-base text-[#2B1B10]">Thermorégulation Active</h3>
              <p class="text-xs text-[#73533E] leading-relaxed">
                Évacue l'humidité 3x plus vite que le coton pour garder votre lit frais l'été et tempéré l'hiver.
              </p>
            </div>
            <div class="aspect-[16/10] rounded-2xl overflow-hidden bg-white/50 border border-white/60">
              <img
                src="/images/douceur-boreale/bento_04_thermo_aurore.webp"
                alt="Petit mouton 3D Douceur Boréale s'étirant au réveil sur un nuage rose et doré"
                width="640"
                height="360"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===================================================================
         4. DÉCOUVRIR LES AUTRES PARURES DE DRAPS EN BAMBOU (CROSS-SELL)
         =================================================================== -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-[#12369C]">
            Collection Douceur Boréale
          </span>
          <h2 class="font-sans text-2xl sm:text-3xl font-extrabold text-[#051A47]">
            Vous aimerez aussi
          </h2>
        </div>
        <NuxtLink
          to="/douceur-boreale/catalogue"
          class="text-xs font-bold text-[#12369C] hover:text-[#051A47] transition-colors flex items-center gap-1"
        >
          <span>Voir tout le catalogue</span>
          <span>→</span>
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="rel in relatedProducts"
          :key="rel.slug"
          class="bg-white border border-[#B0DEFF]/30 rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-[#B0DEFF] transition-all flex flex-col justify-between"
        >
          <NuxtLink :to="`/douceur-boreale/produit/${rel.slug}`" class="block aspect-square w-full rounded-2xl overflow-hidden bg-[#F0F7FF] mb-4">
            <img
              :src="rel.image"
              :alt="rel.name"
              width="500"
              height="500"
              class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </NuxtLink>
          <div class="space-y-2">
            <h3 class="font-bold text-base text-[#051A47]">
              <NuxtLink :to="`/douceur-boreale/produit/${rel.slug}`" class="hover:text-[#12369C] transition-colors">
                {{ rel.name }}
              </NuxtLink>
            </h3>
            <p class="text-xs text-[#6588A8] line-clamp-2">{{ rel.subtitle }}</p>
            <div class="pt-3 flex items-center justify-between gap-2 border-t border-[#F0F4F8]">
              <span class="font-extrabold text-[#051A47] text-sm tabular-nums whitespace-nowrap">{{ rel.price }} CAD</span>
              <NuxtLink
                :to="`/douceur-boreale/produit/${rel.slug}`"
                class="px-4 py-2 rounded-full bg-[#051A47] text-white text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 hover:bg-[#12369C] transition-colors"
              >
                Découvrir
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '../../../../shared/types/commerce'
import { useCart } from '../../../composables/useCart'

definePageMeta({
  layout: 'douceur'
})

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const { data, error } = await useFetch(() => `/api/catalog/${slug.value}`, {
  query: { brandId: 'douceur-boreale' }
})

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Produit Douceur Boréale introuvable' })
}

const product = computed<Product | null>(() => data.value?.product || null)

const selectedImageIndex = ref(0)
const quantity = ref(1)
const addedFeedback = ref(false)

// Couleurs disponibles
const availableColors = computed(() => {
  if (!product.value) return []
  const map = new Map<string, string>()
  for (const v of product.value.variants) {
    if (v.options.couleur && v.options.colorHex && !map.has(v.options.couleur)) {
      map.set(v.options.couleur, v.options.colorHex)
    }
  }
  return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }))
})

// Tailles disponibles
const availableSizes = computed(() => {
  if (!product.value) return []
  const order = ['Simple', 'Double', 'Queen', 'King', 'Lit de bébé']
  const set = new Set<string>()
  for (const v of product.value.variants) {
    if (v.options.taille) set.add(v.options.taille)
  }
  return Array.from(set).sort((a, b) => order.indexOf(a) - order.indexOf(b))
})

// Configurations disponibles
const availableConfigs = computed(() => {
  if (!product.value) return []
  const set = new Set<string>()
  for (const v of product.value.variants) {
    if (v.options.configuration) set.add(v.options.configuration)
  }
  return Array.from(set)
})

const selectedColor = ref(availableColors.value[0]?.name || '')
const selectedSize = ref(availableSizes.value.includes('Queen') ? 'Queen' : availableSizes.value[0] || '')
const selectedConfig = ref(availableConfigs.value[0] || '')

// Synchroniser la sélection initiale et le paramètre d'URL ?couleur=
watch(
  [product, () => route.query.couleur],
  ([newVal, queryColor]) => {
    if (newVal) {
      const requestedColor = typeof queryColor === 'string' ? queryColor : ''
      if (requestedColor && availableColors.value.some((c) => c.name === requestedColor)) {
        selectColor(requestedColor)
      } else if (availableColors.value.length > 0 && !availableColors.value.some((c) => c.name === selectedColor.value)) {
        selectColor(availableColors.value[0]?.name || '')
      }
      if (availableSizes.value.length > 0 && !availableSizes.value.includes(selectedSize.value)) {
        selectedSize.value = availableSizes.value.includes('Queen') ? 'Queen' : availableSizes.value[0] || ''
      }
      if (availableConfigs.value.length > 0 && !availableConfigs.value.includes(selectedConfig.value)) {
        selectedConfig.value = availableConfigs.value[0] || ''
      }
    }
  },
  { immediate: true }
)

function selectColor(colorName: string) {
  selectedColor.value = colorName
  if (!product.value) return
  const imgIdx = product.value.images.findIndex((img) => img.colorKey === colorName)
  if (imgIdx !== -1) {
    selectedImageIndex.value = imgIdx
  }
}

const activeImage = computed(() => {
  if (!product.value) return null
  return product.value.images[selectedImageIndex.value] || product.value.images[0] || null
})

const currentVariant = computed(() => {
  if (!product.value) return null
  return (
    product.value.variants.find(
      (v) =>
        (!selectedColor.value || v.options.couleur === selectedColor.value) &&
        (!selectedSize.value || v.options.taille === selectedSize.value) &&
        (!selectedConfig.value || v.options.configuration === selectedConfig.value)
    ) || product.value.variants[0] || null
  )
})

const displayPriceLabel = computed(() => {
  if (!currentVariant.value || currentVariant.value.price.amount === null) {
    return '219,00 CAD'
  }
  return `${currentVariant.value.price.amount},00 CAD`
})

const totalPriceLabel = computed(() => {
  if (!currentVariant.value || currentVariant.value.price.amount === null) {
    return `${219 * quantity.value},00 CAD`
  }
  return `${currentVariant.value.price.amount * quantity.value},00 CAD`
})

const { addItem, openDrawer } = useCart()

function handleAddToCart() {
  if (!product.value || !currentVariant.value) return
  const ok = addItem(product.value, currentVariant.value, quantity.value)
  if (ok) {
    addedFeedback.value = true
    openDrawer()
    setTimeout(() => {
      addedFeedback.value = false
    }, 4000)
  }
}

// Produits connexes
const allFlagships = [
  {
    slug: 'parure-satin-bambou-blanc-craie',
    name: 'Parure Satin Bambou Blanc Craie',
    subtitle: '100% viscose de bambou certifiée OEKO-TEX®, caresse soyeuse et éclat pur.',
    price: '219,00',
    image: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg'
  },
  {
    slug: 'collection-satin-bambou-bleu-nuit',
    name: 'Collection Satin Bambou Bleu Nuit',
    subtitle: '100% viscose de bambou certifiée OEKO-TEX®, caresse soyeuse et fraîche.',
    price: '289,00',
    image: '/images/douceur-boreale/mockups/mockup_bed_bambou_bleu_nuit.jpg'
  },
  {
    slug: 'parure-satin-bambou-vert-sauge',
    name: 'Parure Satin Bambou Vert Sauge',
    subtitle: 'Viscose de bambou thermorégulatrice 4 saisons, souple et naturellement respirante.',
    price: '259,00',
    image: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg'
  },
  {
    slug: 'parure-botanique-bambou-boreal',
    name: 'Parure Botanique Bambou Boréal',
    subtitle: 'Motifs floraux aquarelle boréale imprimés sur satin de bambou pur.',
    price: '269,00',
    image: '/images/douceur-boreale/mockups/mockup_bed_botanique_boreale.jpg'
  }
]

const relatedProducts = computed(() =>
  allFlagships.filter((p) => p.slug !== slug.value).slice(0, 3)
)

useSeoMeta({
  title: () => `${product.value?.name || 'Parure Draps Bambou'} — Douceur Boréale Québec`,
  description: () => product.value?.shortDescription || 'Literie 100% satin de bambou Douceur Boréale.'
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
