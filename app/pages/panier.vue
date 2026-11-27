<template>
  <div class="min-h-screen bg-[#fff5ed] py-10 sm:py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      <!-- Fil d'Ariane & Navigation retour -->
      <nav aria-label="Fil d'Ariane" class="flex items-center gap-2 text-xs font-semibold text-[#6588A8]">
        <NuxtLink to="/douceur-boreale" class="hover:text-[#080c82] transition-colors">
          Douceur Boréale
        </NuxtLink>
        <span>/</span>
        <NuxtLink to="/douceur-boreale/catalogue" class="hover:text-[#080c82] transition-colors">
          Catalogue
        </NuxtLink>
        <span>/</span>
        <span class="text-[#080c82] font-bold">Votre Panier</span>
      </nav>

      <!-- En-tête Panier -->
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#080c82]/15 pb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-widest text-[#080c82]/70">
            Maison Douceur Boréale · Montréal
          </span>
          <h1 class="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-[#080c82] mt-1">
            Votre Panier Nuage <span class="font-serif italic font-normal text-2xl sm:text-3xl text-[#080c82]/80">({{ totalCount }} article{{ totalCount > 1 ? 's' : '' }})</span>
          </h1>
        </div>

        <button
          v-if="items.length > 0"
          type="button"
          class="text-xs text-rose-700 hover:text-rose-900 font-bold underline underline-offset-4 self-start sm:self-auto cursor-pointer transition-colors"
          @click="clearCart"
        >
          Vider le panier
        </button>
      </div>

      <!-- Barre de progression livraison offerte -->
      <div v-if="items.length > 0" class="p-4 sm:p-5 rounded-2xl bg-white border border-[#B0DEFF]/60 shadow-xs space-y-2.5">
        <div class="flex items-center justify-between text-xs font-bold text-[#080c82]">
          <span class="inline-flex items-center gap-2">
            <svg v-if="demoNumericSubtotal >= 100" class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 12 20 22 4 22 4 12" />
              <rect width="20" height="5" x="2" y="7" />
              <line x1="12" y1="22" x2="12" y2="7" />
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
            <svg v-else class="w-4 h-4 text-[#080c82]/70 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <span>
              {{
                demoNumericSubtotal >= 100
                  ? 'Félicitations ! La livraison standard est offerte au Québec.'
                  : `Plus que ${(100 - demoNumericSubtotal).toFixed(2)} $ CAD pour débloquer la livraison gratuite !`
              }}
            </span>
          </span>
          <span class="text-xs text-[#6588A8] font-semibold">Seuil : 100,00 $ CAD</span>
        </div>
        <div class="w-full h-2 rounded-full bg-[#EAF5FF] overflow-hidden">
          <div
            class="h-full bg-[#080c82] transition-all duration-500 rounded-full"
            :style="{ width: `${Math.min(100, (demoNumericSubtotal / 100) * 100)}%` }"
          />
        </div>
      </div>

      <!-- État Panier Vide -->
      <div
        v-if="items.length === 0"
        class="py-20 px-6 rounded-3xl bg-white border border-[#B0DEFF]/60 text-center space-y-6 shadow-sm max-w-2xl mx-auto"
      >
        <div class="mx-auto flex justify-center">
          <CommonBrandLogo brand="douceur-boreale" layout="emblem-only" size="xl" />
        </div>
        <div class="space-y-2">
          <h2 class="text-2xl font-extrabold text-[#080c82]">Votre panier nuage est vide.</h2>
          <p class="text-sm text-[#6588A8] max-w-md mx-auto leading-relaxed">
            Découvrez nos parures en pur satin de bambou 300 fils et offrez-vous le réconfort absolu d'une literie soyeuse et thermorégulatrice.
          </p>
        </div>
        <div class="pt-2">
          <NuxtLink
            to="/douceur-boreale/catalogue"
            class="inline-block px-8 py-3.5 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-[#fff5ed] text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg btn-press"
          >
            Explorer nos parures de lit →
          </NuxtLink>
        </div>
      </div>

      <!-- Contenu du Panier -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Colonne Gauche : Liste des articles -->
        <div class="lg:col-span-8 space-y-4">
          <!-- Alerte si commande multi-univers -->
          <div
            v-if="hasMultipleBrands"
            class="p-4 rounded-2xl bg-[#EAF5FF] border border-[#B0DEFF]/60 text-xs text-[#080c82] flex items-start gap-3 shadow-2xs"
          >
            <svg class="w-5 h-5 text-[#080c82] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <div>
              <strong class="font-bold block text-sm mb-0.5">Commande multi-univers</strong>
              Vos articles proviennent de nos deux boutiques (literie Douceur Boréale &amp; épicerie Saveurs Lumière). Ils feront l'objet de colis soigneusement préparés et expédiés séparément.
            </div>
          </div>

          <!-- Section Articles Douceur Boréale -->
          <div v-if="itemsByBrand['douceur-boreale'].length > 0" class="space-y-4">
            <div class="flex items-center justify-between pb-1">
              <span class="text-xs font-bold uppercase tracking-wider text-[#080c82]">
                Literie Douceur Boréale · Satin de bambou
              </span>
              <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-[#EAF5FF] text-[#080c82] font-semibold border border-[#B0DEFF]/50">
                Colis atelier
              </span>
            </div>

            <article
              v-for="item in itemsByBrand['douceur-boreale']"
              :key="item.variantId"
              class="p-4 sm:p-5 rounded-2xl bg-white border border-[#080c82]/10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all hover:border-[#080c82]/30 hover:shadow-sm"
            >
              <div class="flex items-center gap-4 min-w-0">
                <img
                  :src="item.imageUrl || '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg'"
                  :alt="item.imageAlt || item.productName"
                  class="w-20 h-20 rounded-2xl object-cover bg-[#F0F7FF] border border-black/5 shrink-0"
                />
                <div class="space-y-1 min-w-0">
                  <NuxtLink
                    :to="`/douceur-boreale/produit/${item.productSlug}`"
                    class="font-bold text-base text-[#080c82] hover:underline block truncate"
                  >
                    {{ item.productName }}
                  </NuxtLink>
                  <p class="text-xs text-[#6588A8]">
                    {{ item.variantTitle }}
                  </p>
                  <p class="text-xs font-bold text-[#080c82] tabular-nums">
                    {{ item.unitPrice.formattedLabel }} l'unité
                  </p>
                </div>
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F0F4F8]">
                <!-- Contrôles Quantité Pill -->
                <div class="flex items-center rounded-full border border-[#080c82]/20 bg-[#F8FAFC] p-1">
                  <button
                    type="button"
                    class="w-7 h-7 rounded-full bg-white text-[#080c82] hover:bg-[#EAF5FF] flex items-center justify-center font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                    :aria-label="`Diminuer la quantité de ${item.productName}`"
                    @click="updateQuantity(item.variantId, item.quantity - 1)"
                  >
                    –
                  </button>
                  <span class="w-8 text-center text-xs font-bold text-[#080c82] tabular-nums">
                    {{ item.quantity }}
                  </span>
                  <button
                    type="button"
                    class="w-7 h-7 rounded-full bg-white text-[#080c82] hover:bg-[#EAF5FF] flex items-center justify-center font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                    :aria-label="`Augmenter la quantité de ${item.productName}`"
                    @click="updateQuantity(item.variantId, item.quantity + 1)"
                  >
                    +
                  </button>
                </div>

                <!-- Total ligne & Suppression -->
                <div class="text-right flex items-center gap-3">
                  <span class="font-extrabold text-base text-[#080c82] tabular-nums">
                    {{ formatCadPrice(item.unitPrice.amount ? item.unitPrice.amount * item.quantity : null, false) }}
                  </span>
                  <button
                    type="button"
                    class="text-[#6588A8] hover:text-rose-700 p-1.5 transition-colors cursor-pointer text-sm"
                    :aria-label="`Supprimer ${item.productName}`"
                    @click="removeItem(item.variantId)"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </article>
          </div>

          <!-- Section Articles Saveurs Lumière (si présent) -->
          <div v-if="itemsByBrand['saveurs-lumiere'].length > 0" class="space-y-4 pt-4">
            <div class="flex items-center justify-between pb-1">
              <span class="text-xs font-bold uppercase tracking-wider text-[#115A37]">
                Épicerie Saveurs Lumière
              </span>
              <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F3E4CB] text-[#163329] font-semibold">
                Colis vivriers
              </span>
            </div>

            <article
              v-for="item in itemsByBrand['saveurs-lumiere']"
              :key="item.variantId"
              class="p-4 sm:p-5 rounded-2xl bg-white border border-[#163329]/10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-all hover:border-[#163329]/30 hover:shadow-sm"
            >
              <div class="flex items-center gap-4 min-w-0">
                <img
                  :src="item.imageUrl"
                  :alt="item.imageAlt || item.productName"
                  class="w-20 h-20 rounded-2xl object-cover bg-[#F3E4CB] border border-black/5 shrink-0"
                />
                <div class="space-y-1 min-w-0">
                  <NuxtLink
                    :to="`/saveurs-lumiere/produit/${item.productSlug}`"
                    class="font-bold text-base text-[#163329] hover:underline block truncate"
                  >
                    {{ item.productName }}
                  </NuxtLink>
                  <p class="text-xs text-[#163329]/70">
                    {{ item.variantTitle }}
                  </p>
                  <p class="text-xs font-bold text-[#115A37] tabular-nums">
                    {{ item.unitPrice.formattedLabel }}
                  </p>
                </div>
              </div>

              <div class="flex items-center justify-between sm:justify-end gap-5 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-[#F0F4F8]">
                <div class="flex items-center rounded-full border border-[#163329]/20 bg-[#F8FAFC] p-1">
                  <button
                    type="button"
                    class="w-7 h-7 rounded-full bg-white text-[#163329] hover:bg-[#F3E4CB] flex items-center justify-center font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                    @click="updateQuantity(item.variantId, item.quantity - 1)"
                  >
                    –
                  </button>
                  <span class="w-8 text-center text-xs font-bold text-[#163329] tabular-nums">
                    {{ item.quantity }}
                  </span>
                  <button
                    type="button"
                    class="w-7 h-7 rounded-full bg-white text-[#163329] hover:bg-[#F3E4CB] flex items-center justify-center font-bold text-xs shadow-2xs transition-colors cursor-pointer"
                    @click="updateQuantity(item.variantId, item.quantity + 1)"
                  >
                    +
                  </button>
                </div>

                <div class="text-right flex items-center gap-3">
                  <span class="font-bold text-base text-[#115A37] tabular-nums">
                    {{ formatCadPrice(item.unitPrice.amount ? item.unitPrice.amount * item.quantity : null, false) }}
                  </span>
                  <button
                    type="button"
                    class="text-[#6588A8] hover:text-rose-700 p-1.5 transition-colors cursor-pointer text-sm"
                    @click="removeItem(item.variantId)"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </article>
          </div>

          <!-- Lien retour catalogue -->
          <div class="pt-4">
            <NuxtLink
              to="/douceur-boreale/catalogue"
              class="inline-flex items-center gap-2 text-xs font-bold text-[#080c82] hover:underline"
            >
              <span>←</span>
              <span>Continuer mes achats sur Douceur Boréale</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Colonne Droite : Récapitulatif Commande -->
        <aside class="lg:col-span-4 sticky top-24 space-y-4">
          <div class="p-6 rounded-3xl bg-white border border-[#080c82]/15 shadow-sm space-y-5">
            <h2 class="text-lg font-extrabold text-[#080c82] border-b border-[#080c82]/10 pb-3">
              Récapitulatif de commande
            </h2>

            <div class="space-y-3.5 text-xs sm:text-sm">
              <div class="flex justify-between text-[#6588A8]">
                <span>Sous-total articles</span>
                <span class="font-bold text-[#080c82] tabular-nums">
                  {{ formatCadPrice(demoNumericSubtotal, false) }}
                </span>
              </div>
              <div class="flex justify-between text-[#6588A8]">
                <span>Livraison (Québec &amp; Canada)</span>
                <span class="font-bold text-[#080c82]">
                  {{ demoNumericSubtotal >= 100 ? 'Gratuite' : '15,00 $ CAD' }}
                </span>
              </div>
              <div class="flex justify-between text-[#6588A8]">
                <span>Emballage kraft zéro plastique</span>
                <span class="text-emerald-700 font-bold inline-flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Inclus
                </span>
              </div>

              <div class="pt-4 border-t border-[#080c82]/10 flex justify-between items-baseline">
                <div>
                  <span class="font-extrabold text-base text-[#080c82] block">Total estimé</span>
                  <span class="text-[10px] text-[#6588A8]">Taxes applicables calculées à l'étape suivante</span>
                </div>
                <span class="font-extrabold text-2xl text-[#080c82] tabular-nums">
                  {{
                    formatCadPrice(
                      demoNumericSubtotal + (demoNumericSubtotal >= 100 ? 0 : 15),
                      false
                    )
                  }}
                </span>
              </div>
            </div>

            <button
              type="button"
              class="w-full py-4 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-[#fff5ed] text-xs font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg btn-press cursor-pointer"
              @click="proceedToCheckout"
            >
              Passer la commande sécurisée →
            </button>

            <!-- Badges de réassurance -->
            <div class="pt-4 border-t border-[#080c82]/10 space-y-2.5 text-[11px] text-[#6588A8]">
              <div class="flex items-center gap-2.5">
                <div class="w-5 h-5 rounded-full bg-[#EAF5FF] text-[#080c82] flex items-center justify-center shrink-0">
                  <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <span>Paiement 100% sécurisé crypté SSL</span>
              </div>
              <div class="flex items-center gap-2.5">
                <div class="w-5 h-5 rounded-full bg-[#EAF5FF] text-[#080c82] flex items-center justify-center shrink-0">
                  <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <span>30 nuits d'essai satisfait ou remboursé</span>
              </div>
              <div class="flex items-center gap-2.5">
                <div class="w-5 h-5 rounded-full bg-[#EAF5FF] text-[#080c82] flex items-center justify-center shrink-0">
                  <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 12 20 22 4 22 4 12" />
                    <rect width="20" height="5" x="2" y="7" />
                    <line x1="12" y1="22" x2="12" y2="7" />
                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                  </svg>
                </div>
                <span>Expédié avec soin depuis notre atelier de Montréal</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatCadPrice, useCart } from '../composables/useCart'

definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Votre Panier — Douceur Boréale',
  description: 'Consultez votre sélection de draps en satin de bambou pur et finalisez votre commande avec livraison offerte dès 100 $.'
})

const {
  items,
  totalCount,
  itemsByBrand,
  hasMultipleBrands,
  demoNumericSubtotal,
  removeItem,
  updateQuantity,
  clearCart
} = useCart()

function proceedToCheckout() {
  alert('Redirection vers la passerelle de paiement sécurisée...')
}
</script>
