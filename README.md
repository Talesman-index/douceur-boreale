# Les Trois Lumières Boréales — MVP E-Commerce Multi-Marques (Nuxt 4)

Plateforme e-commerce multi-marques québécoise construite avec **Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS**, réunissant deux univers distincts sous une maison mère commune :

1. **Douceur Boréale** (`/douceur-boreale`) — Literie en textile dérivé du bambou (« *Une douceur, quatre saisons.* ») : ensembles Simple, Double, Queen et King, options avec ou sans housse de couette, et catégorie dédiée de draps-housses pour lit de bébé conformes aux recommandations de sécurité du sommeil de Santé Canada.
2. **Saveurs Lumière** (`/saveurs-lumiere`) — Épicerie spécialisée dans les produits alimentaires et vivriers africains au Québec (« *Les saveurs de chez nous, près de vous.* ») : 6 rayons structurés (*Farines & céréales*, *Huiles & condiments*, *Épices & aromates*, *Graines & légumineuses*, *Produits séchés*, *Produits vivriers*).

---

## 1. Démarrage rapide & Scripts

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement (http://localhost:3000)
npm run dev

# 3. Exécuter les tests unitaires (Vitest)
npm run test:unit

# 4. Compiler l'application pour la production (SSR Nitro)
npm run build

# 5. Prévisualiser le build de production
npm run preview

# 6. Exécuter les tests End-to-End (Playwright, avec serveur actif sur :3000)
npm run test:e2e
```

---

## 2. Architecture des fichiers

```text
.
├── app/
│   ├── app.vue
│   ├── assets/css/
│   │   ├── tokens.css           # Variables CSS (Maison mère, Douceur Boréale, Saveurs Lumière, courbes d'animation)
│   │   ├── brands.css           # Thèmes scopés par data-brand et surfaces optiques
│   │   └── main.css             # Reset, typographie, focus, prefers-reduced-motion
│   ├── components/
│   │   ├── common/              # AppHeader.vue, AppFooter.vue
│   │   ├── portal/              # SplitBrandPortal.vue (Portail 50/50 -> 62/38)
│   │   └── commerce/            # ProductCard.vue, CartDrawer.vue
│   ├── composables/
│   │   └── useCart.ts           # Panier persistant multi-marques (distinction par brandId)
│   ├── layouts/
│   │   ├── default.vue          # Layout Maison mère
│   │   ├── portal.vue           # Layout Portail Split-Screen
│   │   ├── douceur.vue          # Layout éditorial Douceur Boréale
│   │   └── saveurs.vue          # Layout solaire Saveurs Lumière
│   └── pages/
│       ├── index.vue            # Portail Split-Screen /
│       ├── a-propos.vue         # Histoire de la maison mère
│       ├── panier.vue           # Panier détaillé & passerelle de simulation Checkout
│       ├── contact.vue          # Formulaire de contact accessible
│       ├── faq.vue              # FAQ commune et par marque
│       ├── politiques/          # livraison.vue, retours.vue, confidentialite.vue
│       ├── douceur-boreale/     # index.vue, catalogue.vue, notre-approche.vue, collections/[slug].vue, produit/[slug].vue
│       └── saveurs-lumiere/     # index.vue, catalogue.vue, recettes.vue, categories/[slug].vue, produit/[slug].vue
├── server/
│   ├── api/
│   │   ├── catalog/             # GET /api/catalog, GET /api/catalog/[slug]
│   │   ├── checkout/            # POST /api/checkout/session (résolution serveur des prix)
│   │   └── health.get.ts        # GET /api/health
│   └── services/catalog/
│       ├── fixtures.ts          # Données DEMO_*, mapping des visuels WebP/JPG et variantes
│       └── repository.ts        # Interfaces CatalogRepository & CommerceRepository + MockAdapters
├── shared/types/
│   └── commerce.ts              # Types stricts : Brand, Category, Product, ProductVariant, Cart, CheckoutSession
├── public/images/
│   ├── douceur-boreale/         # 25 visuels WebP + 25 JPG de secours classés par sous-catégorie
│   └── saveurs-lumiere/         # 22 visuels WebP + 22 JPG de secours classés par sous-catégorie
└── tests/
    ├── unit/catalog.spec.ts     # Tests unitaires Vitest (repositories, garde production, sécurité bébé, checkout serveur)
    └── e2e/portal-and-brands.spec.ts # Tests E2E Playwright
```

---

## 3. Intégration des 47 visuels du pack (`Les_Trois_Lumieres_Visuels_Produits`)

- Les 47 images WebP optimisées (`WebP_optimises/`) et leurs 47 sources JPG de secours ont été copiées dans `public/images/douceur-boreale/` et `public/images/saveurs-lumiere/` en conservant leurs sous-dossiers d'origine.
- **Douceur Boréale** : Architecture à produit unique pour les draps (`DEMO_DB_ENSEMBLE_SIGNATURE`) regroupant les tailles **Simple, Double, Queen, King**, les **6 nuances boréales** et l'option **avec ou sans housse de couette**. Les 4 images haute résolution natives (1254 × 1254 px : `DB-022`, `DB-023`, `DB-024`, `DB-025`) sont mises en avant en priorité.
- **Conformité Santé Canada (Literie bébé)** : La fiche produit `DEMO_DB_BEBE_DRAP_HOUSSE` n'expose dans sa galerie que les visuels `DB-024` et `DB-006` (berceau 100 % dégagé avec uniquement le drap-housse bien ajusté). Les visuels `DB-014` et `DB-018` (qui comportaient une peluche à l'intérieur du lit) ont été exclus de la fiche produit bébé afin de respecter les règles de sécurité du sommeil.
- **Saveurs Lumière** : Les 6 catégories demandées (*Farines & céréales*, *Huiles & condiments*, *Épices & aromates*, *Graines & légumineuses*, *Produits séchés*, *Produits vivriers*) sont créées et associées aux visuels correspondants avec mention explicite `Visuel d’illustration` et avertissement sur les packagings conceptuels à remplacer.

---

## 4. Déploiement (Netlify / SSR Nitro) & Liste des TODO de Production

### Variables d'environnement (`.env.example`)
- `NUXT_PUBLIC_DEMO_MODE=true` : Active les produits `DEMO_*` pour la revue MVP. Lorsqu'il passe à `false` en production, `MockCatalogAdapter` bloque automatiquement la publication de toute entrée `DEMO_*`.
- `COMMERCE_ADAPTER=mock` : Prêt à basculer sur un adaptateur `live` (Shopify Storefront API / Stripe Checkout) sans réécrire les pages Vue.

### Checklist TODO avant mise en production commerciale
- [ ] **Juridique & REQ** : Valider la disponibilité finale des noms *Les Trois Lumières Boréales*, *Douceur Boréale* et *Saveurs Lumière* au Registraire des entreprises du Québec.
- [ ] **Fiches techniques textiles (Bureau de la concurrence)** : Remplacer la mention provisoire par la dénomination générique exacte de la fibre (ex. *100 % rayonne issue du bambou* ou *viscose de bambou*), le grammage (GSM) et le tableau exact des dimensions en cm / pouces.
- [ ] **Catalogue & Conformité alimentaire (ACIA / MAPAQ)** : Remplacer les pistes de catégories par les références réellement en stock, avec liste d'ingrédients bilingue, déclaration des allergènes, poids net, pays d'origine vérifié, numéro de lot et DDM.
- [ ] **Photographies contractuelles** : Remplacer les 47 visuels illustratifs générés par les vraies photos des produits commercialisés.
- [ ] **Paiement hébergé & Logistique** : Connecter les clés API serveur du prestataire e-commerce retenu et définir la grille des frais de livraison au Québec (colis sec vs. livraison locale vivriers).
