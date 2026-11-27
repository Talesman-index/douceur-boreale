<template>
  <Teleport to="body">
    <div
      v-if="isDrawerOpen"
      class="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <!-- Backdrop avec flou doux -->
      <div
        class="fixed inset-0 bg-[#080c82]/25 backdrop-blur-xs transition-opacity"
        aria-hidden="true"
        @click="closeDrawer"
      />

      <!-- Panneau Tiroir Douceur Boréale -->
      <aside
        class="relative z-10 w-full max-w-md bg-[#fff5ed] text-[#080c82] h-full flex flex-col shadow-2xl overscroll-contain border-l border-[#080c82]/15 font-sans"
      >
        <!-- En-tête du Panier -->
        <div class="px-6 py-5 border-b border-[#080c82]/10 flex items-center justify-between bg-white/50">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-full bg-[#EAF5FF] text-[#080c82] flex items-center justify-center border border-[#B0DEFF]/60 shadow-2xs">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </div>
            <div>
              <h2 id="cart-drawer-title" class="text-base sm:text-lg font-extrabold text-[#080c82] tracking-tight">
                Votre Panier Nuage ({{ totalCount }})
              </h2>
              <p class="text-[11px] text-[#6588A8]">
                Maison Douceur Boréale · Montréal
              </p>
            </div>
          </div>

          <button
            type="button"
            class="w-9 h-9 rounded-full flex items-center justify-center border border-[#080c82]/20 hover:bg-[#080c82]/5 text-[#080c82] btn-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#080c82]"
            aria-label="Fermer le panier"
            @click="closeDrawer"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Jauge Livraison Gratuite -->
        <div v-if="items.length > 0" class="px-6 py-3 bg-[#EAF5FF] border-b border-[#B0DEFF]/50 space-y-1.5">
          <div class="flex items-center justify-between text-[11px] font-bold text-[#080c82]">
            <span class="inline-flex items-center gap-1.5">
              <svg v-if="demoNumericSubtotal >= 100" class="w-3.5 h-3.5 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 12 20 22 4 22 4 12" />
                <rect width="20" height="5" x="2" y="7" />
                <line x1="12" y1="22" x2="12" y2="7" />
                <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
              </svg>
              <span>
                {{ demoNumericSubtotal >= 100 ? 'Livraison gratuite offerte au Québec !' : `Plus que ${(100 - demoNumericSubtotal).toFixed(2)} $ pour la livraison offerte` }}
              </span>
            </span>
            <span class="text-[10px] text-[#6588A8]">Seuil 100 $</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-[#B0DEFF]/40 overflow-hidden">
            <div
              class="h-full bg-[#080c82] transition-all duration-500 rounded-full"
              :style="{ width: `${Math.min(100, (demoNumericSubtotal / 100) * 100)}%` }"
            />
          </div>
        </div>

        <!-- Corps du Panier (Articles) -->
        <div class="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <!-- État Panier Vide -->
          <div v-if="items.length === 0" class="py-16 text-center space-y-4">
            <div class="mx-auto flex justify-center">
              <CommonBrandLogo brand="douceur-boreale" layout="emblem-only" size="lg" />
            </div>
            <div class="space-y-1">
              <h3 class="text-base font-extrabold text-[#080c82]">Votre panier nuage est vide.</h3>
              <p class="text-xs text-[#6588A8] max-w-xs mx-auto leading-relaxed">
                Offrez-vous la caresse soyeuse et thermorégulatrice de notre satin de bambou pur.
              </p>
            </div>
            <div class="pt-2">
              <NuxtLink
                to="/douceur-boreale/catalogue"
                class="inline-block px-6 py-3 rounded-full bg-[#080c82] text-[#fff5ed] text-xs font-bold uppercase tracking-wider hover:bg-[#0b0e4c] transition-all shadow-sm btn-press"
                @click="closeDrawer"
              >
                Explorer la collection →
              </NuxtLink>
            </div>
          </div>

          <!-- Liste des articles -->
          <template v-else>
            <!-- Avertissement si panier multi-boutiques -->
            <div
              v-if="hasMultipleBrands"
              class="p-3.5 rounded-2xl bg-[#EAF5FF] border border-[#B0DEFF]/60 text-xs text-[#080c82] leading-relaxed"
            >
              <strong class="font-bold block mb-0.5">Commande multi-univers</strong>
              Vos articles proviennent de <strong>Douceur Boréale</strong> (literie) et de <strong>Saveurs Lumière</strong> (épicerie). Les colis sont soigneusement expédiés séparément.
            </div>

            <!-- Articles Douceur Boréale -->
            <div v-if="itemsByBrand['douceur-boreale'].length > 0" class="space-y-3">
              <div class="flex items-center justify-between pb-1">
                <span class="text-xs font-bold uppercase tracking-wider text-[#080c82]">
                  Literie en satin de bambou
                </span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#EAF5FF] text-[#080c82] font-semibold border border-[#B0DEFF]/40">
                  Colis atelier
                </span>
              </div>

              <div
                v-for="item in itemsByBrand['douceur-boreale']"
                :key="item.variantId"
                class="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#080c82]/10 shadow-2xs hover:border-[#080c82]/30 transition-colors"
              >
                <img
                  :src="item.imageUrl || '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg'"
                  :alt="item.imageAlt || item.productName"
                  width="72"
                  height="72"
                  class="w-18 h-18 rounded-xl object-cover shrink-0 bg-[#F0F7FF] border border-black/5"
                />
                <div class="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <NuxtLink
                      :to="`/douceur-boreale/produit/${item.productSlug}`"
                      class="text-sm font-bold text-[#080c82] hover:underline block truncate"
                      @click="closeDrawer"
                    >
                      {{ item.productName }}
                    </NuxtLink>
                    <p class="text-xs text-[#6588A8] mt-0.5">
                      {{ item.variantTitle }}
                    </p>
                  </div>

                  <div class="flex items-center justify-between mt-2 pt-1 border-t border-[#F0F4F8]">
                    <!-- Sélecteur Quantité Pill -->
                    <div class="inline-flex items-center border border-[#080c82]/20 rounded-full bg-[#F8FAFC] p-0.5">
                      <button
                        type="button"
                        class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-[#080c82] hover:bg-[#EAF5FF] transition-colors"
                        aria-label="Diminuer la quantité"
                        @click="updateQuantity(item.variantId, item.quantity - 1)"
                      >
                        –
                      </button>
                      <span class="px-2 text-xs font-bold text-[#080c82] tabular-nums">{{ item.quantity }}</span>
                      <button
                        type="button"
                        class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-[#080c82] hover:bg-[#EAF5FF] transition-colors"
                        aria-label="Augmenter la quantité"
                        @click="updateQuantity(item.variantId, item.quantity + 1)"
                      >
                        +
                      </button>
                    </div>

                    <!-- Prix & Suppression -->
                    <div class="flex items-center gap-2">
                      <span class="text-xs font-extrabold text-[#080c82] tabular-nums">
                        {{ item.unitPrice.formattedLabel }}
                      </span>
                      <button
                        type="button"
                        class="text-[11px] text-[#6588A8] hover:text-rose-600 transition-colors p-1"
                        aria-label="Retirer l'article"
                        @click="removeItem(item.variantId)"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Articles Saveurs Lumière (si mixte) -->
            <div v-if="itemsByBrand['saveurs-lumiere'].length > 0" class="space-y-3 pt-2">
              <div class="flex items-center justify-between pb-1">
                <span class="text-xs font-bold uppercase tracking-wider text-[#115A37]">
                  Épicerie Saveurs Lumière
                </span>
                <span class="text-[10px] px-2 py-0.5 rounded-full bg-[#F3E4CB] text-[#163329] font-semibold">
                  Colis vivriers
                </span>
              </div>

              <div
                v-for="item in itemsByBrand['saveurs-lumiere']"
                :key="item.variantId"
                class="flex gap-3.5 p-3.5 rounded-2xl bg-white border border-[#163329]/10 shadow-2xs"
              >
                <img
                  :src="item.imageUrl"
                  :alt="item.imageAlt"
                  width="72"
                  height="72"
                  class="w-18 h-18 rounded-xl object-cover shrink-0 bg-[#F3E4CB]"
                />
                <div class="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <NuxtLink
                      :to="`/saveurs-lumiere/produit/${item.productSlug}`"
                      class="text-sm font-bold text-[#163329] hover:underline block truncate"
                      @click="closeDrawer"
                    >
                      {{ item.productName }}
                    </NuxtLink>
                    <p class="text-xs text-[#163329]/75 mt-0.5">
                      {{ item.variantTitle }}
                    </p>
                  </div>

                  <div class="flex items-center justify-between mt-2 pt-1 border-t border-[#F0F4F8]">
                    <div class="inline-flex items-center border border-[#163329]/20 rounded-full bg-white p-0.5">
                      <button
                        type="button"
                        class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold hover:bg-[#F3E4CB]"
                        @click="updateQuantity(item.variantId, item.quantity - 1)"
                      >
                        –
                      </button>
                      <span class="px-2 text-xs font-bold tabular-nums">{{ item.quantity }}</span>
                      <button
                        type="button"
                        class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold hover:bg-[#F3E4CB]"
                        @click="updateQuantity(item.variantId, item.quantity + 1)"
                      >
                        +
                      </button>
                    </div>

                    <div class="flex items-center gap-2">
                      <span class="text-xs font-bold text-[#115A37] tabular-nums">
                        {{ item.unitPrice.formattedLabel }}
                      </span>
                      <button
                        type="button"
                        class="text-[11px] text-rose-700 hover:underline"
                        @click="removeItem(item.variantId)"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>

        <!-- Pied du Tiroir (Sous-total & Validation) -->
        <div v-if="items.length > 0" class="p-6 border-t border-[#080c82]/10 bg-white/90 backdrop-blur-md space-y-4">
          <div class="space-y-1.5">
            <div class="flex items-baseline justify-between">
              <span class="text-xs uppercase tracking-wider text-[#6588A8] font-bold">Sous-total estimé</span>
              <span class="font-extrabold text-2xl text-[#080c82] tabular-nums">
                {{ formatCadPrice(demoNumericSubtotal, false) }}
              </span>
            </div>
            <div class="flex items-center gap-2 text-[11px] text-[#6588A8]">
              <span class="text-emerald-600 font-bold">✓</span>
              <span>Emballage zéro plastique kraft inclus</span>
            </div>
          </div>

          <div class="space-y-2">
            <NuxtLink
              to="/panier"
              class="w-full py-3.5 px-6 rounded-full bg-[#080c82] hover:bg-[#0b0e4c] text-[#fff5ed] text-center text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all btn-press block"
              @click="closeDrawer"
            >
              Finaliser ma commande →
            </NuxtLink>
            <button
              type="button"
              class="w-full py-2 text-center text-xs font-semibold text-[#080c82]/70 hover:text-[#080c82] transition-colors"
              @click="closeDrawer"
            >
              Continuer mes achats
            </button>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { formatCadPrice, useCart } from '../../composables/useCart'

const {
  items,
  isDrawerOpen,
  totalCount,
  itemsByBrand,
  hasMultipleBrands,
  demoNumericSubtotal,
  updateQuantity,
  removeItem,
  closeDrawer
} = useCart()
</script>
