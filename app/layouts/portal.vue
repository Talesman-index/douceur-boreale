<template>
  <div data-brand="maison" class="min-h-screen flex flex-col bg-[#F6F3ED] text-[#23322C]">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#23322C] focus:text-[#F6F3ED]"
    >
      Aller au contenu principal
    </a>
    <CommonAppHeader brand-context="maison" />
    <main id="main-content" class="flex-1 flex flex-col">
      <slot />
    </main>
    <CommerceCartDrawer />
  </div>
</template>
