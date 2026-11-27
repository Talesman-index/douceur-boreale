<template>
  <div class="db-approach-page bg-[#fff5ed] text-[#080c82] min-h-screen overflow-hidden selection:bg-[#080c82] selection:text-[#fff5ed]">
    <!-- =====================================================================
         1. HERO SECTION ILLUSTREE & CHALEUREUSE
         - Fond crème avec lueurs bleutées boréales
         - Mascotte mouton 3D sur nuage
         - Badges funs & métriques certifiées
         ===================================================================== -->
    <section class="relative pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-[#080c82]/10 overflow-hidden">
      <!-- Halos d'ambiance boréale -->
      <div class="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-[#38BDF8]/20 via-[#B0DEFF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <!-- Colonne texte -->
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#080c82]/15 text-[#080c82] text-xs font-bold uppercase tracking-widest shadow-2xs">
            <svg class="w-3.5 h-3.5 text-[#38BDF8]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7L12 16.6 5.7 21l2.3-7-6-4.6h7.6z" />
            </svg>
            <span>Savoir-Faire &amp; Pureté Textile · Montréal</span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#080c82]">
            Dormir sur un nuage,<br />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#080c82] via-[#12369C] to-[#38BDF8]">
              la science du confort.
            </span>
          </h1>

          <p class="text-base sm:text-lg text-[#080c82]/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Chez <strong class="font-bold text-[#080c82]" translate="no">Douceur Boréale</strong>, nous avons réinventé le lit québécois : un satin de bambou pur 300 fils/po² qui allie la glisse soyeuse d’un hôtel 5 étoiles à une thermorégulation active pour des nuits tempérées 365 jours par an.
          </p>

          <!-- Badges de réassurance ludiques -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div class="p-3 rounded-2xl bg-white/70 border border-[#080c82]/10 text-center space-y-1 shadow-2xs hover:bg-white transition-colors">
              <span class="block text-xl font-black text-[#080c82]">300</span>
              <span class="block text-[11px] font-semibold text-[#080c82]/70 leading-tight">Fils/po² Tissage satin</span>
            </div>
            <div class="p-3 rounded-2xl bg-white/70 border border-[#080c82]/10 text-center space-y-1 shadow-2xs hover:bg-white transition-colors">
              <span class="block text-xl font-black text-[#080c82]">3×</span>
              <span class="block text-[11px] font-semibold text-[#080c82]/70 leading-tight">Plus respirant que le coton</span>
            </div>
            <div class="p-3 rounded-2xl bg-white/70 border border-[#080c82]/10 text-center space-y-1 shadow-2xs hover:bg-white transition-colors">
              <span class="block text-xl font-black text-[#080c82]">100%</span>
              <span class="block text-[11px] font-semibold text-[#080c82]/70 leading-tight">Viscose OEKO-TEX®</span>
            </div>
            <div class="p-3 rounded-2xl bg-white/70 border border-[#080c82]/10 text-center space-y-1 shadow-2xs hover:bg-white transition-colors">
              <span class="block text-xl font-black text-[#080c82]">30°C</span>
              <span class="block text-[11px] font-semibold text-[#080c82]/70 leading-tight">Lavage facile, zéro fer</span>
            </div>
          </div>

          <div class="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <NuxtLink
              to="/douceur-boreale/catalogue"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-[#fff5ed] text-sm font-bold uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-md btn-press"
            >
              <span>Magasiner nos draps</span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
            <a
              href="#piliers-bambou"
              class="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 hover:bg-white text-[#080c82] border border-[#080c82]/20 text-sm font-semibold transition-colors btn-press"
            >
              <span>Explorer nos secrets de tissage</span>
              <svg class="w-4 h-4 text-[#080c82]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 9l-7 7-7-7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Colonne Mascotte & Visuel Fun 3D -->
        <div class="lg:col-span-5 relative flex justify-center">
          <div class="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden bg-gradient-to-tr from-[#B0DEFF]/40 via-[#F0F7FF] to-white border-2 border-white shadow-xl flex items-center justify-center p-6 group">
            <img
              src="/images/douceur-boreale/bento_02_satin_nuage.jpg"
              alt="Mouton mascotte assoupi sur un nuage de satin de bambou"
              class="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
            />
            
            <!-- Pastille flottante "Cocon Céleste" -->
            <div class="absolute bottom-5 left-5 right-5 p-3.5 rounded-2xl bg-white/90 backdrop-blur-md border border-[#080c82]/10 shadow-lg flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-[#080c82] text-white flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <p class="text-xs font-bold text-[#080c82] leading-tight">La Sensation Nuage</p>
                <p class="text-[11px] text-[#080c82]/70 truncate">Glisse douce sans friction ni pli au réveil</p>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-[#EAF5FF] text-[#080c82] text-[10px] font-bold">
                OEKO-TEX®
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         2. LES 4 SUPER-POUVOIRS DU SATIN DE BAMBOU (BENTO ILLUSTRE & FUN)
         ===================================================================== -->
    <section id="piliers-bambou" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12">
      <div class="text-center space-y-3 max-w-2xl mx-auto">
        <span class="inline-block px-3 py-1 rounded-full bg-[#EAF5FF] text-[#080c82] border border-[#B0DEFF]/60 text-xs font-bold uppercase tracking-widest">
          ✦ Anatomie d'un Sommeil Parfait
        </span>
        <h2 class="text-3xl sm:text-4xl font-extrabold text-[#080c82] tracking-tight">
          Pourquoi le satin de bambou change tout.
        </h2>
        <p class="text-sm sm:text-base text-[#080c82]/75">
          Fini les draps rêches qui accumulent la transpiration. Chaque fil de nos parures est calibré pour offrir une expérience sensorielle inédite.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <!-- CARTE 1 : La Fibre Végétale Ultra-Soyeuse -->
        <article class="rounded-3xl bg-white border border-[#080c82]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
          <div class="p-6 sm:p-8 space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5FF] text-[#080c82] text-xs font-bold">
                <svg class="w-3.5 h-3.5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                100% Végétal &amp; Certifié
              </span>
              <span class="text-xs font-mono font-bold text-[#080c82]/40">01 / FIBRE</span>
            </div>

            <h3 class="text-2xl font-bold text-[#080c82] tracking-tight">
              Viscose issue de cellulose pure de bambou
            </h3>
            
            <p class="text-sm text-[#080c82]/80 leading-relaxed">
              Au Canada, nos parures sont loyalement étiquetées selon leur composition textile exacte. Certifiée <strong class="text-[#080c82]">OEKO-TEX® Standard 100</strong>, notre fibre est exempte de tout résidu de pesticides ou perturbateurs chimiques.
            </p>

            <ul class="text-xs sm:text-sm text-[#080c82]/85 space-y-2 pt-1">
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Idéal pour peaux réactives, sensibles ou sujettes à l'eczéma</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Naturellement antibactérien et hypoallergénique</span>
              </li>
            </ul>
          </div>

          <div class="relative h-56 sm:h-64 overflow-hidden border-t border-[#080c82]/10 bg-[#F0F7FF]">
            <img
              src="/images/douceur-boreale/bento_02_satin_nuage.jpg"
              alt="Mouton reposé sur un lit douillet en satin de bambou"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </article>

        <!-- CARTE 2 : Thermorégulation Active 4 Saisons -->
        <article class="rounded-3xl bg-white border border-[#080c82]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
          <div class="p-6 sm:p-8 space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F7FF] text-[#080c82] text-xs font-bold border border-[#B0DEFF]/60">
                <svg class="w-3.5 h-3.5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                </svg>
                Climatiseur Naturel
              </span>
              <span class="text-xs font-mono font-bold text-[#080c82]/40">02 / THERMO</span>
            </div>

            <h3 class="text-2xl font-bold text-[#080c82] tracking-tight">
              Thermorégulation active 4 saisons
            </h3>
            
            <p class="text-sm text-[#080c82]/80 leading-relaxed">
              La structure micro-perforée naturelle du bambou évacue la chaleur corporelle et dissipe l'humidité <strong class="text-[#080c82]">3 fois plus vite</strong> que le coton traditionnel. Vous ne vous réveillez plus moite au milieu de la nuit.
            </p>

            <ul class="text-xs sm:text-sm text-[#080c82]/85 space-y-2 pt-1">
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Fraîcheur apaisante lors des chaudes canicules d'été</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Cocon tempéré et douillet au cœur de l'hiver québécois</span>
              </li>
            </ul>
          </div>

          <div class="relative h-56 sm:h-64 overflow-hidden border-t border-[#080c82]/10 bg-[#F0F7FF]">
            <img
              src="/images/douceur-boreale/bento_04_thermo_aurore.jpg"
              alt="Ambiance thermorégulée sous les aurores boréales"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </article>

        <!-- CARTE 3 : Tissage Satin 300 Fils Anti-Friction -->
        <article class="rounded-3xl bg-white border border-[#080c82]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
          <div class="p-6 sm:p-8 space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF1F2] text-[#E11D48] text-xs font-bold border border-[#FFE4E6]">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                Beauté &amp; Soin de Peau
              </span>
              <span class="text-xs font-mono font-bold text-[#080c82]/40">03 / BEAUTÉ</span>
            </div>

            <h3 class="text-2xl font-bold text-[#080c82] tracking-tight">
              Tissage satin 300 fils anti-friction
            </h3>
            
            <p class="text-sm text-[#080c82]/80 leading-relaxed">
              Une densité idéale de 300 fils au pouce carré crée une glisse satinée soyeuse. Votre visage ne marque pas au réveil et votre fibre capillaire glisse sans s'emmêler ni se casser.
            </p>

            <ul class="text-xs sm:text-sm text-[#080c82]/85 space-y-2 pt-1">
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Réduit les frisottis et préserve l'hydratation de vos cheveux</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#080c82] flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Zéro pli d'oreiller incrusté sur les joues au réveil</span>
              </li>
            </ul>
          </div>

          <div class="relative h-56 sm:h-64 overflow-hidden border-t border-[#080c82]/10 bg-[#F0F7FF]">
            <img
              src="/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp"
              alt="Macro du tissage satin de bambou vert sauge 300 fils"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </article>

        <!-- CARTE 4 : Entretien Simplissime & Zéro Repassage -->
        <article class="rounded-3xl bg-white border border-[#080c82]/10 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
          <div class="p-6 sm:p-8 space-y-4">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] text-[#16A34A] text-xs font-bold border border-[#DCFCE7]">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                Routine Express
              </span>
              <span class="text-xs font-mono font-bold text-[#080c82]/40">04 / ENTRETIEN</span>
            </div>

            <h3 class="text-2xl font-bold text-[#080c82] tracking-tight">
              Lavage facile à 30°C · Zéro repassage
            </h3>
            
            <p class="text-sm text-[#080c82]/80 leading-relaxed">
              Contrairement au lin froissant ou au coton qui durcit, le satin de bambou s'adoucit à chaque lavage et sèche en un clin d’œil.
            </p>

            <div class="grid grid-cols-3 gap-2 pt-2 text-center">
              <div class="p-2.5 rounded-xl bg-[#fff5ed] border border-[#080c82]/10">
                <span class="block text-xs font-bold text-[#080c82]">30°C Max</span>
                <span class="block text-[10px] text-[#080c82]/70">Cycle délicat</span>
              </div>
              <div class="p-2.5 rounded-xl bg-[#fff5ed] border border-[#080c82]/10">
                <span class="block text-xs font-bold text-[#080c82]">Sans Javel</span>
                <span class="block text-[10px] text-[#080c82]/70">Lessive douce</span>
              </div>
              <div class="p-2.5 rounded-xl bg-[#fff5ed] border border-[#080c82]/10">
                <span class="block text-xs font-bold text-[#080c82]">Air Libre</span>
                <span class="block text-[10px] text-[#080c82]/70">Sèche vite</span>
              </div>
            </div>
          </div>

          <div class="relative h-56 sm:h-64 overflow-hidden border-t border-[#080c82]/10 bg-[#F0F7FF] flex items-center justify-center p-4">
            <img
              src="/images/douceur-boreale/brand_line_art_care.jpg"
              alt="Guide illustré des symboles de lavage doux"
              class="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </article>
      </div>
    </section>

    <!-- =====================================================================
         3. LE DUEL DU LIT : COTON TRADITIONNEL VS SATIN DE BAMBOU (FUN & LUDIQUE)
         ===================================================================== -->
    <section class="py-16 sm:py-24 bg-[#EEF3FF] border-y border-[#080c82]/10 px-4 sm:px-6 lg:px-8">
      <div class="max-w-5xl mx-auto space-y-10">
        <div class="text-center space-y-3 max-w-xl mx-auto">
          <span class="inline-block px-3 py-1 rounded-full bg-white text-[#080c82] border border-[#080c82]/15 text-xs font-bold uppercase tracking-widest shadow-2xs">
            ✦ Le Match au Sommet
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-[#080c82] tracking-tight">
            Coton standard vs Satin de bambou
          </h2>
          <p class="text-sm sm:text-base text-[#080c82]/75">
            Pourquoi nos clients ne reviennent plus jamais aux draps classiques en coton.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <!-- Carte Coton standard -->
          <div class="p-6 sm:p-8 rounded-3xl bg-white/70 border border-black/10 space-y-5 opacity-80 hover:opacity-100 transition-opacity">
            <div class="flex items-center justify-between pb-3 border-b border-black/10">
              <span class="text-lg font-bold text-gray-700">Draps en Coton Classique</span>
              <span class="px-2.5 py-1 rounded-full bg-gray-200 text-gray-700 text-xs font-semibold">Le passé</span>
            </div>
            <ul class="space-y-4 text-xs sm:text-sm text-gray-600">
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">✕</span>
                <span><strong>Chaleur piégée :</strong> Tendance à étouffer la chaleur corporelle et causer des sueurs nocturnes.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">✕</span>
                <span><strong>Friction rugueuse :</strong> Accroche les cheveux (frisottis) et marque le visage au réveil.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">✕</span>
                <span><strong>Vieillissement rêche :</strong> Devient cartonné et bouloche au fil des lavages répétitifs.</span>
              </li>
              <li class="flex items-start gap-3">
                <span class="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold shrink-0">✕</span>
                <span><strong>Repassage chronophage :</strong> Froisse très vite à la sortie de la machine.</span>
              </li>
            </ul>
          </div>

          <!-- Carte Douceur Boréale (Gagnant) -->
          <div class="p-6 sm:p-8 rounded-3xl bg-[#080c82] text-[#fff5ed] space-y-5 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div class="absolute -top-12 -right-12 w-40 h-40 bg-[#38BDF8]/20 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div class="flex items-center justify-between pb-3 border-b border-white/15">
                <span class="text-xl font-bold text-white flex items-center gap-2">
                  <span>Douceur Boréale</span>
                  <span class="text-amber-400">★★★★★</span>
                </span>
                <span class="px-3 py-1 rounded-full bg-[#38BDF8] text-[#080c82] text-xs font-black uppercase tracking-wider">
                  Vainqueur
                </span>
              </div>
              <ul class="space-y-4 text-xs sm:text-sm text-[#fff5ed]/90 pt-5">
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-[#38BDF8] text-[#080c82] flex items-center justify-center font-bold shrink-0">✓</span>
                  <span><strong>Thermorégulation active :</strong> Évacue l'humidité 3x plus vite pour un sommeil frais et continu.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-[#38BDF8] text-[#080c82] flex items-center justify-center font-bold shrink-0">✓</span>
                  <span><strong>Glisse anti-friction :</strong> Réduit les plis de visage et préserve le cheveu soyeux.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-[#38BDF8] text-[#080c82] flex items-center justify-center font-bold shrink-0">✓</span>
                  <span><strong>S’adoucit avec le temps :</strong> Plus vous le lavez, plus il devient soyeux sans boulocher.</span>
                </li>
                <li class="flex items-start gap-3">
                  <span class="w-5 h-5 rounded-full bg-[#38BDF8] text-[#080c82] flex items-center justify-center font-bold shrink-0">✓</span>
                  <span><strong>Zéro repassage requis :</strong> Un tombé lourd naturel qui lisse le lit tout seul.</span>
                </li>
              </ul>
            </div>

            <div class="pt-4 border-t border-white/10 flex items-center justify-between">
              <span class="text-xs text-[#fff5ed]/70">Garantie 30 nuits d'essai sans risque</span>
              <NuxtLink
                to="/douceur-boreale/catalogue"
                class="inline-flex items-center gap-1.5 text-xs font-bold text-[#38BDF8] hover:text-white transition-colors"
              >
                <span>Choisir ma parure</span>
                <span aria-hidden="true">→</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         4. L'ATELIER MONTRÉALAIS & EMBALLAGE ÉCO-CONÇU
         ===================================================================== -->
    <section class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div class="rounded-3xl bg-white border border-[#080c82]/10 p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xs">
        <div class="lg:col-span-6 space-y-5">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF5FF] text-[#080c82] text-xs font-bold uppercase tracking-wider">
            <span>🍁 Pensé à Montréal</span>
          </div>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-[#080c82] tracking-tight">
            Une démarche engagée, du patron jusqu'à votre chambre.
          </h2>
          <p class="text-sm sm:text-base text-[#080c82]/80 leading-relaxed">
            Chaque dimension de lit — Simple, Double, Queen et King — a été mesurée pour épouser à la perfection les matelas standards et profonds québécois (bonnet généreux de 16 po).
          </p>
          <div class="space-y-3 pt-2">
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-[#080c82]/5 text-[#080c82] flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <p class="text-xs sm:text-sm text-[#080c82]/85">
                <strong>Zéro plastique à usage unique :</strong> Chaque parure est livrée dans sa pochette en satin de bambou réutilisable.
              </p>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-8 h-8 rounded-full bg-[#080c82]/5 text-[#080c82] flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <p class="text-xs sm:text-sm text-[#080c82]/85">
                <strong>Élastique 360° renforcé :</strong> Le drap-housse reste fermement plaqué toute la nuit, même si vous bougez.
              </p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 relative">
          <div class="rounded-2xl overflow-hidden shadow-lg border border-[#080c82]/10 bg-[#fff5ed]">
            <img
              src="/images/douceur-boreale/bespoke_montreal_poster_brick.jpg"
              alt="Affiche artistique Douceur Boréale inspirée de Montréal"
              class="w-full h-auto object-cover hover:scale-102 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         5. BANNIÈRE D'APPEL À L'ACTION CHALEUREUSE
         ===================================================================== -->
    <section class="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div class="rounded-3xl bg-gradient-to-r from-[#080c82] via-[#0b0e4c] to-[#12369C] text-[#fff5ed] p-8 sm:p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        <div class="absolute -bottom-20 -left-20 w-64 h-64 bg-[#38BDF8]/15 rounded-full blur-3xl pointer-events-none" />

        <div class="space-y-3 text-center md:text-left relative z-10 max-w-lg">
          <span class="inline-block px-3 py-1 rounded-full bg-white/10 text-[#38BDF8] text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
            ✦ Prêt pour votre première nuit nuage ?
          </span>
          <h2 class="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Offrez à votre sommeil le confort qu'il mérite.
          </h2>
          <p class="text-sm text-[#fff5ed]/80">
            Livraison offerte dès 120 $ partout au Québec et au Canada. Essai 30 nuits sans compromis.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-3 relative z-10 shrink-0">
          <NuxtLink
            to="/douceur-boreale/catalogue"
            class="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#fff5ed] hover:bg-white text-[#080c82] text-sm font-extrabold uppercase tracking-wider transition-all duration-200 shadow-md hover:shadow-xl btn-press"
          >
            <span>Magasiner la collection</span>
            <span aria-hidden="true">→</span>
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
    'Découvrez les secrets de notre satin de bambou 300 fils certifié OEKO-TEX® : thermorégulation active 4 saisons, glisse soyeuse anti-friction et confection pensée à Montréal.'
})
</script>

<style scoped>
.db-approach-page {
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
}
</style>
