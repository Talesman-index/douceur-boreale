<template>
  <!-- =====================================================================
       HEADER DOUCEUR BORÉALE : HAUTE LITERIE QUÉBÉCOISE
       - Barre supérieure de réassurance boréale
       - Navigation sticky avec effet de flou de verre (backdrop-blur-md)
       - Logo signature au centre : Insigne lune céleste & nuage de bambou + typographie
       - Liens éditoriaux & micro-interactions fluides
       - Déclencheur panier stylisé & menu mobile immersif
       ===================================================================== -->
  <header
    v-if="brandContext === 'douceur-boreale'"
    ref="headerRef"
    class="db-site-header sticky top-0 z-40 w-full transition-all duration-300"
    :class="isScrolled ? 'db-scrolled' : ''"
    @keydown.escape="closeMobileMenu"
  >
    <!-- Micro-barre de réassurance boréale avec bouton de fermeture -->
    <Transition name="collapse">
      <div
        v-if="isTopBarVisible"
        class="db-top-bar relative overflow-hidden"
        aria-label="Informations de service"
      >
        <div class="max-w-7xl mx-auto px-8 flex items-center justify-center gap-3 text-center pr-10">
          <span class="inline-flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-pulse" />
            <span>Livraison gratuite dès 120 $ au Québec &amp; Canada</span>
          </span>
          <span class="hidden sm:inline opacity-40" aria-hidden="true">•</span>
          <span class="hidden sm:inline">100% Satin de bambou soyeux 300 fils certifié OEKO-TEX®</span>
          <span class="hidden md:inline opacity-40" aria-hidden="true">•</span>
          <span class="hidden md:inline">Conçu à Montréal</span>
        </div>

        <button
          type="button"
          class="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Fermer le bandeau d'information"
          @click="closeTopBar"
        >
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </Transition>

    <!-- Barre principale de navigation -->
    <div class="db-main-bar">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4 h-18 sm:h-20 transition-all duration-300">
        <!-- 1. GAUCHE : Navigation bureau -->
        <nav
          id="douceur-navigation"
          aria-label="Navigation principale"
          class="hidden md:flex items-center gap-5 lg:gap-8 justify-self-start shrink-0"
        >
          <NuxtLink
            to="/douceur-boreale/catalogue"
            class="db-nav-link"
            :class="{ 'is-active': route.path === '/douceur-boreale/catalogue' }"
          >
            Draps &amp; Parures
          </NuxtLink>
          <a
            href="/douceur-boreale#science-bambou"
            class="db-nav-link"
          >
            Satin de bambou
          </a>
          <NuxtLink
            to="/douceur-boreale/notre-approche"
            class="db-nav-link"
            :class="{ 'is-active': route.path === '/douceur-boreale/notre-approche' }"
          >
            Savoir-faire
          </NuxtLink>
        </nav>

        <!-- 2. CENTRE (ou Gauche sur mobile) : Logo Signature Douceur Boréale -->
        <div class="flex items-center justify-self-start md:justify-self-center shrink-0">
          <NuxtLink
            to="/douceur-boreale"
            class="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82] focus-visible:ring-offset-2 rounded-xl py-1 transition-transform duration-200"
            aria-label="Douceur Boréale, retour à l’accueil"
            translate="no"
          >
            <CommonBrandLogo brand="douceur-boreale" :compact="isScrolled" />
          </NuxtLink>
        </div>

        <!-- 3. DROITE : Actions & Panier -->
        <div class="flex items-center gap-2.5 sm:gap-3.5 justify-self-end shrink-0">
          <NuxtLink
            to="/douceur-boreale/catalogue"
            class="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#080c82] text-[#fff5ed] hover:bg-[#0b0e4c] text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-xs hover:shadow-sm btn-press"
          >
            <span>Magasiner</span>
            <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
          </NuxtLink>

          <!-- Bouton Panier d’achats interactif -->
          <button
            type="button"
            class="db-cart-btn inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#080c82]/20 hover:border-[#080c82] bg-white/70 hover:bg-white text-[#080c82] text-xs font-bold tracking-wide transition-all duration-200 shadow-xs hover:shadow-sm btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82]"
            aria-label="Ouvrir le panier d’achats"
            @click="openDrawer"
          >
            <svg
              class="w-4 h-4 shrink-0 transition-transform group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span class="hidden sm:inline">Panier</span>
            <span
              class="db-cart-badge inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold bg-[#080c82] text-[#fff5ed] shadow-xs"
              aria-live="polite"
            >
              {{ totalCount }}
            </span>
          </button>

          <!-- Bouton Menu Mobile (Hamburger animé) -->
          <button
            ref="mobileMenuButtonRef"
            type="button"
            class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#080c82]/20 text-[#080c82] hover:bg-[#080c82]/5 btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82]"
            :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
            aria-controls="douceur-mobile-navigation"
            aria-label="Menu principal"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg v-if="!mobileMenuOpen" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- TIROIR MENU MOBILE IMMERSIF -->
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-180 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileMenuOpen"
        id="douceur-mobile-navigation"
        class="md:hidden relative z-50 border-t border-b border-[#080c82]/15 bg-[#fff5ed] px-5 py-6 space-y-5 shadow-2xl"
      >
        <NuxtLink
          to="/douceur-boreale/catalogue"
          class="flex items-center justify-between w-full p-3.5 rounded-2xl bg-[#080c82] text-[#fff5ed] font-bold text-sm shadow-sm"
          @click="mobileMenuOpen = false"
        >
          <span>Magasiner les draps en satin</span>
          <span aria-hidden="true">→</span>
        </NuxtLink>

        <nav class="space-y-1">
          <NuxtLink
            to="/douceur-boreale/catalogue"
            class="flex items-center justify-between py-3 px-2 rounded-xl text-sm font-semibold text-[#080c82] hover:bg-[#080c82]/5"
            @click="mobileMenuOpen = false"
          >
            <span>Draps &amp; Parures</span>
            <span class="text-xs opacity-60">Collections 300 fils</span>
          </NuxtLink>
          <a
            href="/douceur-boreale#science-bambou"
            class="flex items-center justify-between py-3 px-2 rounded-xl text-sm font-semibold text-[#080c82] hover:bg-[#080c82]/5"
            @click="mobileMenuOpen = false"
          >
            <span>Satin de bambou</span>
            <span class="text-xs opacity-60">Thermorégulation &amp; Douceur</span>
          </a>
          <NuxtLink
            to="/douceur-boreale/notre-approche"
            class="flex items-center justify-between py-3 px-2 rounded-xl text-sm font-semibold text-[#080c82] hover:bg-[#080c82]/5"
            @click="mobileMenuOpen = false"
          >
            <span>Savoir-faire</span>
            <span class="text-xs opacity-60">Conçu à Montréal</span>
          </NuxtLink>
        </nav>

        <div class="pt-4 border-t border-[#080c82]/10 space-y-3">
          <div class="flex items-center justify-between text-xs text-[#080c82]/70 font-medium">
            <NuxtLink to="/faq" class="hover:text-[#080c82]" @click="mobileMenuOpen = false">Questions (FAQ)</NuxtLink>
            <span>•</span>
            <NuxtLink to="/contact" class="hover:text-[#080c82]" @click="mobileMenuOpen = false">Écrire à l’atelier</NuxtLink>
            <span>•</span>
            <NuxtLink to="/politiques/livraison" class="hover:text-[#080c82]" @click="mobileMenuOpen = false">Livraison</NuxtLink>
          </div>
          <div class="p-3 rounded-xl bg-[#EAF5FF] border border-[#B0DEFF]/60 text-[11px] text-[#080c82] flex items-center justify-between">
            <span class="inline-flex items-center gap-1.5">
              <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2.5.5 4-1 9.5A7 7 0 0 1 11 20z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6" />
              </svg>
              <span>Certifié OEKO-TEX® Standard 100</span>
            </span>
            <span class="font-bold">Québec, CA</span>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <!-- =====================================================================
       HEADER AUTRES UNIVERS (SAVEURS LUMIÈRE & PORTAIL MAISON)
       ===================================================================== -->
  <header
    v-else
    class="sticky top-0 z-40 transition-all duration-300 backdrop-blur-xl border-b"
    :class="headerClasses"
    @keydown.escape="closeMobileMenu"
  >
    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
      <div class="flex items-center gap-3 sm:gap-6 shrink-0">
        <NuxtLink
          :to="brandHomeUrl"
          class="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 rounded-xl py-1 transition-opacity duration-200 shrink-0"
          :class="focusRingClass"
          :aria-label="`Accueil ${currentBrandLabel}`"
        >
          <CommonBrandLogo :brand="brandContext" />
        </NuxtLink>
      </div>

      <nav aria-label="Navigation principale" class="hidden lg:flex items-center gap-1 xl:gap-2 shrink-0">
        <template v-if="brandContext === 'saveurs-lumiere'">
          <NuxtLink
            to="/saveurs-lumiere"
            class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 btn-press"
            :class="navLinkClasses('/saveurs-lumiere')"
          >
            Accueil Épicerie
          </NuxtLink>
          <NuxtLink
            to="/saveurs-lumiere/catalogue"
            class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 btn-press"
            :class="navLinkClasses('/saveurs-lumiere/catalogue')"
          >
            Rayons &amp; Vivriers
          </NuxtLink>
          <NuxtLink
            to="/saveurs-lumiere/categories/epices-et-aromates"
            class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 btn-press"
            :class="navLinkClasses('/saveurs-lumiere/categories/epices-et-aromates')"
          >
            Épices &amp; Aromates
          </NuxtLink>
          <NuxtLink
            to="/saveurs-lumiere/recettes"
            class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap shrink-0 btn-press"
            :class="navLinkClasses('/saveurs-lumiere/recettes')"
          >
            Inspirations
          </NuxtLink>
        </template>

        <template v-else>
          <NuxtLink to="/douceur-boreale" class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 text-[#2B231D] hover:bg-black/5 whitespace-nowrap shrink-0">
            Douceur Boréale
          </NuxtLink>
          <NuxtLink to="/saveurs-lumiere" class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 text-[#2B231D] hover:bg-black/5 whitespace-nowrap shrink-0">
            Saveurs Lumière
          </NuxtLink>
          <NuxtLink to="/a-propos" class="px-2.5 xl:px-3.5 py-1.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase transition-all duration-200 text-[#2B231D] hover:bg-black/5 whitespace-nowrap shrink-0">
            Notre Histoire
          </NuxtLink>
        </template>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3 shrink-0">
        <div class="hidden sm:inline-flex lg:hidden xl:inline-flex items-center p-0.5 sm:p-1 rounded-full bg-[#EAE4DC]/70 border border-black/5 text-xs shrink-0 whitespace-nowrap">
          <NuxtLink
            to="/douceur-boreale"
            class="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 btn-press flex items-center text-[#7A6B5D] hover:text-[#2B231D]"
          >
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-[#32475A] mr-1.5 shrink-0" />
            <span>Douceur<span class="hidden 2xl:inline">&nbsp;Boréale</span></span>
          </NuxtLink>
          <NuxtLink
            to="/saveurs-lumiere"
            class="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0 btn-press flex items-center"
            :class="brandContext === 'saveurs-lumiere' ? 'bg-[#163329] text-white shadow-xs' : 'text-[#7A6B5D] hover:text-[#2B231D]'"
          >
            <span class="inline-block w-1.5 h-1.5 rounded-full bg-[#F4A21B] mr-1.5 shrink-0" />
            <span>Saveurs<span class="hidden 2xl:inline">&nbsp;Lumière</span></span>
          </NuxtLink>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-xs whitespace-nowrap shrink-0 btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          :class="[cartButtonClasses, focusRingClass]"
          aria-label="Ouvrir le panier d’achats"
          @click="openDrawer"
        >
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          <span class="hidden sm:inline whitespace-nowrap">Panier</span>
          <span
            class="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 rounded-full text-[11px] font-bold tabular-nums transition-transform shrink-0"
            :class="cartBadgeClasses"
            aria-live="polite"
          >
            {{ totalCount }}
          </span>
        </button>

        <button
          type="button"
          class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-black/10 text-[#2B231D] hover:bg-black/5 btn-press"
          :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
          aria-label="Menu de navigation"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <svg v-if="!mobileMenuOpen" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
          <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M6 18L18 6M6 6l12 12" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="mobileMenuOpen"
      class="lg:hidden border-t px-5 pt-4 pb-6 space-y-3 bg-[#FAF8F5]/95 backdrop-blur-xl border-[#2B231D]/10 text-[#2B231D]"
    >
      <template v-if="brandContext === 'saveurs-lumiere'">
        <NuxtLink to="/saveurs-lumiere" class="block py-2 text-sm font-medium" @click="mobileMenuOpen = false">
          Accueil Épicerie
        </NuxtLink>
        <NuxtLink to="/saveurs-lumiere/catalogue" class="block py-2 text-sm font-medium" @click="mobileMenuOpen = false">
          Rayons Vivriers
        </NuxtLink>
        <NuxtLink to="/saveurs-lumiere/categories/epices-et-aromates" class="block py-2 text-sm font-medium" @click="mobileMenuOpen = false">
          Épices &amp; Condiments
        </NuxtLink>
        <NuxtLink to="/saveurs-lumiere/recettes" class="block py-2 text-sm font-medium" @click="mobileMenuOpen = false">
          Inspirations
        </NuxtLink>
      </template>
      <div class="pt-3 border-t border-black/10 flex items-center justify-between text-xs text-[#7A6B5D]">
        <NuxtLink to="/douceur-boreale" @click="mobileMenuOpen = false">Douceur Boréale</NuxtLink>
        <span>•</span>
        <NuxtLink to="/contact" @click="mobileMenuOpen = false">Contact</NuxtLink>
        <span>•</span>
        <NuxtLink to="/faq" @click="mobileMenuOpen = false">FAQ</NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useCart } from '../../composables/useCart'

const props = withDefaults(
  defineProps<{
    brandContext?: 'maison' | 'douceur-boreale' | 'saveurs-lumiere'
  }>(),
  {
    brandContext: 'maison'
  }
)

const route = useRoute()
const mobileMenuOpen = ref(false)
const mobileMenuButtonRef = ref<HTMLButtonElement | null>(null)
const headerRef = ref<HTMLElement | null>(null)
const isScrolled = ref(false)
const isTopBarVisible = useState('db-top-bar-visible', () => true)

function updateHeaderHeight() {
  if (headerRef.value && typeof document !== 'undefined') {
    const h = headerRef.value.offsetHeight
    document.documentElement.style.setProperty('--app-header-height', `${h}px`)
  }
}

function closeTopBar() {
  isTopBarVisible.value = false
  nextTick(() => {
    updateHeaderHeight()
    setTimeout(updateHeaderHeight, 300)
  })
}

const { totalCount, openDrawer, hydrateFromStorage } = useCart()

function closeMobileMenu() {
  if (mobileMenuOpen.value) {
    mobileMenuOpen.value = false
    nextTick(() => {
      mobileMenuButtonRef.value?.focus()
    })
  }
}

function handleScroll() {
  if (typeof window !== 'undefined') {
    isScrolled.value = window.scrollY > 20
  }
}

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  }
)

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  hydrateFromStorage()
  handleScroll()
  updateHeaderHeight()

  if (typeof ResizeObserver !== 'undefined' && headerRef.value) {
    resizeObserver = new ResizeObserver(() => updateHeaderHeight())
    resizeObserver.observe(headerRef.value)
  }

  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', updateHeaderHeight, { passive: true })

  const mq = window.matchMedia('(max-width: 820px)')
  const handleResize = () => {
    mobileMenuOpen.value = false
    updateHeaderHeight()
  }
  mq.addEventListener('change', handleResize)

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    window.removeEventListener('resize', updateHeaderHeight)
    mq.removeEventListener('change', handleResize)
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
  })
})

const currentBrandLabel = computed(() => {
  if (props.brandContext === 'douceur-boreale') return 'Douceur Boréale'
  if (props.brandContext === 'saveurs-lumiere') return 'Saveurs Lumière'
  return 'Les Trois Lumières Boréales'
})

const brandHomeUrl = computed(() => {
  if (props.brandContext === 'douceur-boreale') return '/douceur-boreale'
  if (props.brandContext === 'saveurs-lumiere') return '/saveurs-lumiere'
  return '/douceur-boreale'
})

const headerClasses = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') {
    return 'bg-[#FFF8EE] border-[#163329]/10 text-[#163329] shadow-sm'
  }
  return 'bg-[#F6F3ED] border-[#23322C]/10 text-[#23322C] shadow-sm'
})

function navLinkClasses(path: string) {
  const isActive = route.path === path
  if (isActive) {
    return 'bg-[#2B231D] text-white shadow-xs'
  }
  return 'text-[#5C4F44] hover:text-[#1F1915] hover:bg-black/5'
}

const cartButtonClasses = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') {
    return 'bg-[#115A37] text-white hover:bg-[#163329]'
  }
  return 'bg-[#23322C] text-white hover:bg-[#16221D]'
})

const cartBadgeClasses = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') {
    return 'bg-[#F4A21B] text-[#163329]'
  }
  return 'bg-white text-[#23322C]'
})

const focusRingClass = computed(() => {
  if (props.brandContext === 'saveurs-lumiere') return 'focus-visible:ring-[#115A37]'
  return 'focus-visible:ring-[#23322C]'
})
</script>

<style scoped>
.db-site-header {
  --ink: #080c82;
  --ivory: #fff5ed;
  font-family: "DM Sans", system-ui, -apple-system, sans-serif;
  color: var(--ink);
}

.db-top-bar {
  background: var(--ink);
  color: var(--ivory);
  font-size: 0.6875rem;
  letter-spacing: 0.04em;
  padding: 0.35rem 1rem;
  font-weight: 600;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.collapse-enter-active,
.collapse-leave-active {
  transition: all 0.25s ease-out;
  max-height: 48px;
  overflow: hidden;
}

.collapse-enter-from,
.collapse-leave-to {
  max-height: 0;
  opacity: 0;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
}

.db-main-bar {
  background: rgba(255, 245, 237, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(8, 12, 130, 0.08);
  transition: box-shadow 250ms ease, background-color 250ms ease;
}

.db-scrolled .db-main-bar {
  background: rgba(255, 245, 237, 0.98);
  box-shadow: 0 8px 30px -10px rgba(8, 12, 130, 0.08);
}

.db-cart-badge {
  font-variant-numeric: tabular-nums;
}

.db-nav-link {
  position: relative;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: rgba(8, 12, 130, 0.82);
  text-decoration: none;
  padding: 0.5rem 0;
  transition: color 180ms ease;
  white-space: nowrap;
}

.db-nav-link:hover,
.db-nav-link.is-active {
  color: var(--ink);
}

.db-nav-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--ink);
  border-radius: 9999px;
  transition: width 200ms cubic-bezier(0.23, 1, 0.32, 1);
}

.db-nav-link:hover::after,
.db-nav-link.is-active::after {
  width: 100%;
}
</style>
