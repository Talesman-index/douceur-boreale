<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
    <!-- En-tête -->
    <div class="space-y-3 border-b border-[#080c82]/10 pb-8 text-center max-w-2xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#EAF5FF] text-[#051A47] border border-[#B0DEFF]/40">
        <svg class="w-3.5 h-3.5 text-[#12369C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        <span>Service Client &amp; Atelier · Montréal</span>
      </span>
      <h1 class="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#051A47]">
        Écrire à l’Atelier Douceur Boréale
      </h1>
      <p class="text-sm sm:text-base text-[#6588A8] leading-relaxed">
        Une question sur nos tailles (Simple, Double, Queen, King, Bébé), nos bonnets profonds de 16 po ou l’entretien du bambou ? Notre équipe québécoise vous répond sous 24h.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
      <!-- Repères utiles -->
      <div class="md:col-span-5 space-y-4">
        <div class="p-6 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-xs space-y-4">
          <h2 class="text-base font-bold text-[#051A47] flex items-center gap-2">
            <span>✦</span>
            <span>Conseils &amp; Assistance</span>
          </h2>
          <p class="text-xs text-[#6588A8] leading-relaxed">
            Nous sommes là pour vous guider dans le choix de votre parure et vous assurer un confort sur-mesure.
          </p>
          <ul class="text-xs space-y-2.5 pt-2 border-t border-[#F0F4F8] text-[#051A47]">
            <li class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#12369C]" />
              <strong>Atelier :</strong> Montréal, Québec, Canada
            </li>
            <li class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#12369C]" />
              <strong>Délai de réponse :</strong> Moins de 24h ouvrables
            </li>
            <li class="flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-[#12369C]" />
              <strong>Expéditions :</strong> Suivi Postes Canada
            </li>
          </ul>
        </div>

        <div class="p-6 rounded-3xl bg-[#EEF3FF] border border-[#B0DEFF]/40 space-y-2 text-xs text-[#051A47]">
          <span class="font-bold block">Besoin d'aide pour la taille ?</span>
          <p class="text-[#6588A8] leading-relaxed">
            Tous nos draps-housses intègrent un bonnet profond de 16 po (40 cm) convenant parfaitement aux matelas épais avec surmatelas.
          </p>
        </div>
      </div>

      <!-- Formulaire de Contact Douceur Boréale -->
      <div class="md:col-span-7">
        <form
          class="p-6 sm:p-8 rounded-3xl bg-white border border-[#B0DEFF]/40 shadow-md space-y-5"
          @submit.prevent="submitForm"
        >
          <div>
            <label for="contact-subject" class="block text-xs font-bold uppercase tracking-wider text-[#051A47] mb-1.5">
              Objet de votre message
            </label>
            <select
              id="contact-subject"
              v-model="form.subject"
              class="w-full px-4 py-2.5 rounded-xl border border-[#B0DEFF]/60 bg-[#F8FAFC] text-sm text-[#051A47] focus:outline-none focus:border-[#12369C] cursor-pointer"
            >
              <option value="conseil-taille">Conseil choix de taille ou nuance</option>
              <option value="commande-suivi">Suivi de commande &amp; livraison</option>
              <option value="entretien-bambou">Conseil d’entretien &amp; lavage 30°C</option>
              <option value="autre">Autre question pour l'équipe</option>
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="contact-name" class="block text-xs font-bold uppercase tracking-wider text-[#051A47] mb-1.5">
                Votre nom
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                type="text"
                required
                placeholder="Ex. Sophie Tremblay"
                class="w-full px-4 py-2.5 rounded-xl border border-[#B0DEFF]/60 bg-[#F8FAFC] text-sm text-[#051A47] focus:outline-none focus:border-[#12369C]"
              />
            </div>
            <div>
              <label for="contact-email" class="block text-xs font-bold uppercase tracking-wider text-[#051A47] mb-1.5">
                Courriel
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                required
                placeholder="sophie@exemple.com"
                class="w-full px-4 py-2.5 rounded-xl border border-[#B0DEFF]/60 bg-[#F8FAFC] text-sm text-[#051A47] focus:outline-none focus:border-[#12369C]"
              />
            </div>
          </div>

          <div>
            <label for="contact-message" class="block text-xs font-bold uppercase tracking-wider text-[#051A47] mb-1.5">
              Votre message
            </label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="5"
              required
              placeholder="Dites-nous comment nous pouvons vous aider à mieux dormir…"
              class="w-full px-4 py-2.5 rounded-xl border border-[#B0DEFF]/60 bg-[#F8FAFC] text-sm text-[#051A47] focus:outline-none focus:border-[#12369C]"
            />
          </div>

          <button
            type="submit"
            class="w-full py-3.5 rounded-full bg-[#051A47] text-white hover:bg-[#12369C] text-xs font-bold uppercase tracking-widest transition-colors shadow-sm btn-press cursor-pointer"
          >
            Envoyer mon message à l'atelier →
          </button>

          <p v-if="submitted" class="text-xs text-[#115A37] font-bold text-center pt-2">
            ✓ Merci ! Votre message a bien été transmis à l'équipe Douceur Boréale.
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'douceur'
})

useSeoMeta({
  title: 'Contactez l’Atelier — Douceur Boréale',
  description: 'Écrivez à l’équipe Douceur Boréale à Montréal pour tout conseil sur nos parures en satin de bambou, vos commandes et nos livraisons au Québec.'
})

const form = reactive({
  subject: 'conseil-taille',
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

function submitForm() {
  submitted.value = true
  setTimeout(() => {
    form.name = ''
    form.email = ''
    form.message = ''
  }, 1000)
}
</script>
