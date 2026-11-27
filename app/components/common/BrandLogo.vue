<template>
  <div
    class="select-none shrink-0 whitespace-nowrap group"
    :class="[
      layout === 'stacked'
        ? 'flex flex-col items-center text-center gap-3 sm:gap-4'
        : 'flex items-center gap-3 sm:gap-4',
      compact ? 'gap-2 sm:gap-2.5' : ''
    ]"
  >
    <!-- =====================================================================
         MONOGRAMME EMBLEM : CONCEPT 1 (Nuage Céleste & Vague de Soie - Fun & Pro)
         Emblème libre, épuré, sans rectangle arrondi d'arrière-plan,
         agrandi pour un impact prestige et une pureté visuelle absolue.
         ===================================================================== -->
    <div
      v-if="brand === 'douceur-boreale' || brand === 'maison'"
      class="relative flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
      :class="[
        size === 'xl'
          ? 'w-24 h-24 sm:w-28 sm:h-28'
          : size === 'lg'
            ? 'w-18 h-18 sm:w-20 sm:h-20'
            : layout === 'stacked'
              ? 'w-20 h-20 sm:w-24 sm:h-24'
              : compact
                ? 'w-9 h-9 sm:w-10 sm:h-10'
                : 'w-12 h-12 sm:w-14 sm:h-14'
      ]"
    >
      <svg
        class="w-full h-full transition-colors duration-200 overflow-visible"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <!-- 3 Étoiles Boréales Scintillantes (Constellation) -->
        <!-- Étoile 1 (Centrale haute) -->
        <path
          d="M72 16 C72 23, 76 25, 83 25 C76 25, 72 27, 72 34 C72 27, 68 25, 61 25 C68 25, 72 23, 72 16 Z"
          :fill="theme === 'dark' ? '#38BDF8' : '#080c82'"
        />
        <!-- Étoile 2 (Moyenne à gauche) -->
        <path
          d="M50 12 C50 17, 53 19, 58 19 C53 19, 50 21, 50 26 C50 21, 47 19, 42 19 C47 19, 50 17, 50 12 Z"
          :fill="theme === 'dark' ? '#FFF5ED' : '#38BDF8'"
        />
        <!-- Étoile 3 (Délicate étincelle) -->
        <path
          d="M33 22 C33 25, 35 26, 38 26 C35 26, 33 27, 33 30 C33 27, 31 26, 28 26 C31 26, 33 25, 33 22 Z"
          :fill="theme === 'dark' ? '#FFF5ED' : '#080c82'"
          opacity="0.8"
        />

        <!-- Dôme Nuageux Arrière Doux (Aura Sommeil Nuage) -->
        <path
          d="M22 62 C15 62, 11 55, 14 48 C16 43, 21 40, 27 41 C29 32, 38 26, 48 26 C57 26, 65 31, 68 39 C72 37, 78 39, 81 44 C84 49, 82 56, 76 60 C80 62, 83 67, 81 72 C79 76, 73 78, 67 77 C61 80, 52 81, 44 80 C34 79, 26 75, 22 71 C18 69, 18 64, 22 62 Z"
          :fill="theme === 'dark' ? '#FFF5ED' : '#080c82'"
          :opacity="theme === 'dark' ? '0.2' : '0.12'"
        />

        <!-- Forme Iconique Principale : Oreiller moelleux & Drapé nid d'ange -->
        <path
          d="M22 64 C28 48, 44 38, 64 42 C76 44, 82 52, 80 62 C78 71, 68 76, 54 75 C38 74, 25 70, 16 67 C14 62, 17 56, 23 54 C31 52, 38 56, 44 58 C52 61, 62 61, 69 57 C72 55, 73 51, 70 48 C66 44, 58 42, 50 43 C38 44, 28 52, 22 64 Z"
          :fill="theme === 'dark' ? '#FFF5ED' : '#080c82'"
        />

        <!-- Vague de Soie Inférieure (Base fluide en satin de bambou) -->
        <path
          d="M12 73 C26 73, 38 68, 52 68 C66 68, 78 74, 88 77 C78 81, 62 82, 48 81 C32 80, 20 77, 12 73 Z"
          :fill="theme === 'dark' ? '#FFF5ED' : '#080c82'"
        />
        <path
          d="M24 82 C38 82, 54 78, 72 80 C58 84, 42 85, 24 82 Z"
          :fill="theme === 'dark' ? '#38BDF8' : '#38BDF8'"
          :opacity="theme === 'dark' ? '0.9' : '0.7'"
        />
      </svg>
    </div>

    <!-- =====================================================================
         MONOGRAMME SAVEURS LUMIÈRE (Préservé)
         ===================================================================== -->
    <div
      v-else-if="brand === 'saveurs-lumiere'"
      class="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 bg-[#EAE2D2] text-[#163329]"
    >
      <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M12 3v3M12 18v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M3 12h3M18 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" stroke-linecap="round" />
        <circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.2" />
      </svg>
    </div>

    <!-- =====================================================================
         TYPOGRAPHIE SIGNATURE DU LOGO (CONCEPT 1 : MODERNE, FUN & PRO)
         ===================================================================== -->
    <div
      v-if="layout !== 'emblem-only'"
      class="flex flex-col shrink-0"
      :class="layout === 'stacked' ? 'items-center text-center' : 'text-left'"
    >
      <!-- Douceur Boréale : Duo typographique agrandi et proportionné -->
      <div
        v-if="brand === 'douceur-boreale'"
        class="flex items-baseline leading-none tracking-tight"
        translate="no"
      >
        <span
          class="font-sans font-extrabold tracking-tight"
          :class="[
            layout === 'stacked'
              ? 'text-2xl sm:text-3xl'
              : compact
                ? 'text-lg sm:text-xl'
                : 'text-xl sm:text-2xl xl:text-[1.75rem]',
            textColorClass
          ]"
        >
          Douceur
        </span>
        <span
          class="font-editorial italic font-medium ml-1.5"
          :class="[
            layout === 'stacked'
              ? 'text-2xl sm:text-3xl'
              : compact
                ? 'text-xl sm:text-2xl'
                : 'text-2xl sm:text-3xl xl:text-[2.1rem]',
            theme === 'dark' ? 'text-[#B0DEFF]' : textColorClass
          ]"
        >
          Boréale
        </span>
      </div>

      <!-- Saveurs Lumière -->
      <span
        v-else-if="brand === 'saveurs-lumiere'"
        class="font-serif text-lg sm:text-xl xl:text-2xl font-normal tracking-tight leading-none whitespace-nowrap"
        :class="textColorClass"
        translate="no"
      >
        Saveurs Lumière
      </span>

      <!-- Maison Mère -->
      <span
        v-else
        class="font-serif text-lg sm:text-xl xl:text-2xl font-normal tracking-tight leading-none whitespace-nowrap"
        :class="textColorClass"
        translate="no"
      >
        Les Trois Lumières Boréales
      </span>

      <!-- Sous-titre éditorial discret et soigné -->
      <span
        v-if="!hideSubtitle && subtitleText"
        class="text-[9px] sm:text-[10px] xl:text-[10.5px] uppercase tracking-[0.26em] font-semibold mt-1 whitespace-nowrap"
        :class="[
          compact ? 'hidden sm:block text-[8px] tracking-[0.2em]' : '',
          subtextColorClass
        ]"
      >
        {{ subtitleText }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    brand?: 'maison' | 'douceur-boreale' | 'saveurs-lumiere'
    theme?: 'light' | 'dark'
    compact?: boolean
    hideSubtitle?: boolean
    layout?: 'horizontal' | 'stacked' | 'emblem-only'
    size?: 'sm' | 'md' | 'lg' | 'xl'
  }>(),
  {
    brand: 'douceur-boreale',
    theme: 'light',
    compact: false,
    hideSubtitle: false,
    layout: 'horizontal',
    size: 'md'
  }
)

const textColorClass = computed(() => {
  if (props.theme === 'dark') {
    return 'text-[#F5EFEB]'
  }
  if (props.brand === 'saveurs-lumiere') {
    return 'text-[#163329]'
  }
  if (props.brand === 'douceur-boreale') {
    return 'text-[#080c82]'
  }
  return 'text-[#23322C]'
})

const subtextColorClass = computed(() => {
  if (props.theme === 'dark') {
    return 'text-white/60'
  }
  if (props.brand === 'douceur-boreale') {
    return 'text-[#080c82]/65'
  }
  return 'text-[#7A6B5D]'
})

const subtitleText = computed(() => {
  if (props.brand === 'douceur-boreale') {
    return ''
  }
  if (props.brand === 'saveurs-lumiere') {
    return 'Épicerie Africaine & Vivriers'
  }
  return 'Maison de Marques · Québec'
})
</script>
