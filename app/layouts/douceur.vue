<template>
  <div data-brand="douceur-boreale" class="min-h-screen flex flex-col bg-[#fff5ed] text-[#080c82]">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#080c82] focus:text-[#fff5ed]"
    >
      Aller au contenu principal
    </a>
    <CommonAppHeader brand-context="douceur-boreale" />
    <main id="main-content" class="flex-1">
      <slot />
    </main>
    <CommonAppFooter brand-context="douceur-boreale" />
    <CommerceCartDrawer />
  </div>
</template>
