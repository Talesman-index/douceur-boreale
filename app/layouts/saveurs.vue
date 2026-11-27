<template>
  <div data-brand="saveurs-lumiere" class="min-h-screen flex flex-col bg-[#FFF6E8] text-[#163329]">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#115A37] focus:text-[#FFF6E8]"
    >
      Aller au contenu principal
    </a>
    <CommonAppHeader brand-context="saveurs-lumiere" />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <CommonAppFooter brand-context="saveurs-lumiere" />
    <CommerceCartDrawer />
  </div>
</template>
