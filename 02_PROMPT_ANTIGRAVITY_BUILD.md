# PROMPT MAÎTRE — ANTIGRAVITY
## Architecture, direction artistique et construction du site Les Trois Lumières Boréales

> **Mode d'emploi :** copier tout le contenu sous « PROMPT À COPIER » dans Antigravity, ou joindre ce fichier entier. Fournir aussi `01_DOSSIER_PROJET.md` et les neuf images du dossier `references/`.  
> **Objectif :** obtenir du code fonctionnel et déployable avec une execution par étapes et une validation visuelle, pas seulement un concept Figma ou une page statique.

---

# PROMPT À COPIER

Tu es à la fois :
- **Lead Product Designer** spécialisé dans les expériences e-commerce éditoriales premium ;
- **Creative Developer** qui sait transformer une direction artistique originale en interactions réelles ;
- **Architecte frontend / full-stack** expert Vue, Nuxt, TypeScript et Tailwind ;
- **Responsable de la qualité** : responsive, accessibilité, performance, SEO, sécurité et tests Playwright.

## 0. Contexte du projet et sources prioritaires

Nous concevons et construisons **Les Trois Lumières Boréales**, maison de marques et e-commerce basé au Québec, avec deux marques distinctes :

**Douceur Boréale**
- Univers : literie en textile dérivé du bambou, positionnement de confort au fil des saisons.
- Catalogue initial a structurer : ensembles Simple, Double, Queen, King ; offres avec ou sans couette ; draps-housses pour lit de bébé.
- Message de marque proposé : « Une douceur, quatre saisons. »
- Ambiance : éditoriale, poétique, ciel et nuages, bleu pale, ivoire, sauge, textile luxueux, photographie sensible.

**Saveurs Lumière**
- Univers : épicerie et produits alimentaires/vivriers africains pour la diaspora, principalement au Québec.
- Le catalogue exact n'est pas encore reçu ; il doit être structure pour les catégories et produits réels à venir.
- Message de marque proposé : « Les saveurs de chez nous, près de vous. »
- Ambiance : contemporaine, solaire, vert profond et orange vif, ingrédients, recettes, fierté culturelle sans stereotypes.

**Documents joints :**
1. `01_DOSSIER_PROJET.md` = source de verite pour le perimetre, les contraintes, la direction visuelle et le modele de données.
2. `references/01_mellow_editorial.png` = narration magazine, photographie immersive, nuages, typographie douce.
3. `references/02_piglet_typographie.png` = typographie serif géante, respirations, mise en scène de produits.
4. `references/03_lit_ciel_bleu.png` et `references/04_lit_champ.png` = atmospheres de campagne poétiques pour literie.
5. `references/05_african_food_poster.png` et `references/06_african_food_social_grid.png` = compositions food, vert/orange, énergie visuelle et culture gastronomique.
6. `references/07_split_portal_equal.png`, `references/08_split_portal_left_focus.png` et `references/09_split_portal_right_focus.png` = disposition initiale et deux états du portail split-screen ; s’inspirer du comportement, jamais de leurs couleurs ou logos.

**IMPORTANT :** Ces références sont des inspirations, pas des assets a republier. Ne copie ni logos, ni noms de concurrents, ni slogans, ni compositions à l'identique. Le site doit avoir une identité originale.

## 1. Mission et condition de reussite

Construis un **MVP e-commerce multi-marque reellement fonctionnel**, avec :

1. Un portail d'entrée split-screen qui présenté les deux marques.
2. Une boutique Douceur Boréale forte, élégante et immersive.
3. Une boutique Saveurs Lumière forte, solaire et gastronomique.
4. Un design system modulaire avec deux themes separes et des composants techniques réutilisables.
5. Des catalogues bien structures, des fiches produits a variantes et un panier qui fonctionne.
6. Une architecture de données capable d'être branchee ensuite à un back-office / moteur e-commerce.
7. Un niveau de finition élevé : visuels soignés, mobile, transitions, accès clavier, SEO et tests.

**Ne livre pas seulement une landing page ni une maquette statique. Le résultat attendu est une application runnable, testée et facile à faire evoluer.**

Ne tente pas d'implémenter un paiement carte personnalise. Utilise une intégration de checkout hébergé si les identifiants sont disponibles ; sinon construis la couche d'intégration et un mode démo explicitement identifie, sans simuler de paiement réel.

## 2. Avant de coder — audit obligatoire

1. Inspecte tous les fichiers du projet existant (s'il en existe un), `package.json`, structure de routes, styles, composants, configuration et `AGENTS.md` / instructions du depot.
2. Cherche les competences, skills et références techniques déjà disponibles dans l'environnement ; utilise celles qui concernent Nuxt, Vue, UI, e-commerce, tests et accessibilité.
3. Vérifie les versions actuelles des dépendances avant toute installation. N'applique pas un template Nuxt ancien par habitude.
4. Produis un bref diagnostic : ce qui existe, ce qui doit être conservé, ce qui doit être crée, risques techniques et ordre d'execution.
5. Si le depot est vide, initialise un projet moderne **Nuxt 4 + Vue 3 + TypeScript** et Tailwind compatible, avec scripts fonctionnels.
6. N'ecrase jamais des fichiers ou des données existantes de manière destructive sans analyse.
7. Les questions non bloquantes deviennent des hypothèses marquees `TODO: VALIDATION CLIENT` ; avance sur le MVP sans inventer des faits commerciaux.

## 3. Direction de design : un portail, deux univers

### 3.1 Portail principal `/`

Je veux un portail d'entrée de type **split-screen cinematographique** inspiré du principe de la référence présentée précédemment dans les échanges :

- Sur desktop, deux panneaux à largeur 50/50 au repos, chacun avec son héro et son CTA.
- Au hover/focus, expansion douce vers 62/38 ou 65/35, avec animation fluide et sans mouvement excessif.
- **Panneau Douceur :** tons ivoire / bleu brume / sauge, photographie de lit, nuages ou lumière douce ; titre éditorial.
- **Panneau Saveurs :** vert foncé / orange solaire, produits vivriers africains et grands aplats ; typographie affirmée.
- Identité « Les Trois Lumières Boréales » visible sans voler la vedette aux deux marques.
- CTA clairs : « Découvrir Douceur Boréale » et « Explorer Saveurs Lumière ».
- Sur mobile : deux cartes verticales, chacune accessible en clic/tap ; aucun comportement essentiel fondé sur hover.
- Mouse, keyboard et tactile : équivalence complète, focus visible et reduced motion respecte.
- Évite les badges flottants arbitraires, les scroll-jacking et les animations qui nuisent à la lecture.

### 3.2 Douceur Boréale — sensation éditoriale

Rends une boutique qui pourrait figurer dans un magazine de design intérieur :

- **Héro immersif** avec photographie de lit ou scène originale onirique ciel/nuages ; grand titre serif, sous-texte court, CTA.
- Large espace négatif et rythme de sections non répétitif : alternance grand photo-texte, grid produits et plein écran.
- Sections proposées : collections, catégories par taille, produits vedettes, coloris, approche du textile, détail du toucher, conseils d'entretien, FAQ.
- Interaction : transitions élégantes, zoom discret sur visuels, sélection de teintes mettant à jour les images si elles sont vraiment disponibles.
- Une campagne saisonnière peut évoquer ciel, champ et nuages ; la page produit, elle, doit rester **précise et commerciale**.
- Typographies recommandées : **Instrument Serif** (display) + **DM Sans** (interface), ou alternatives ouvertes de qualité équivalente.
- Palette de départ : fond `#F7F4EF`, brume `#E9EFF2`, texte `#293440`, bleu `#32475A`, accent `#AFC7D6`, sauge `#A7B6A7`.
- Texte possible : « Une douceur, quatre saisons. » / « Trouvez l'ensemble qui vous ressemble. » / « Un confort qui accompagne les saisons. »
- Pas de mention « rafraîchit en été et chauffe en hiver » comme un fait technique prouvé tant que les tests fournisseurs sont absents.

### 3.3 Saveurs Lumière — culture et produits authentiques

Rends une épicerie africaine moderne, sans résultat de type template basique :

- **Héro affiché/éditorial**, grand titre, formes colorées simples et photographie de vrais ingrédients.
- Identité en vert profond et orange vif avec arrière-plans crème ; hiérarchie typographique puissante.
- Navigation par catégories, vitrines de produits, produits phares (si références validees), contenu culturel et recettes si disponibles.
- Mettre en valeur textures, plats et ingrédients ; ne pas inventer d'origine, de fournisseur, de certificat ou de disponibilité.
- Ton francophone chaleureux : « Les saveurs de chez nous, près de vous. » / « Retrouvez vos essentiels. »
- Palette de départ : crème `#FFF6E8`, vert profond `#115A37`, orange `#F4A21B`, terracotta `#CB5B2C`, vert clair `#86A34C`, texte `#163329`.
- Typographies recommandées : **Sora** ou **Manrope** pour display + **DM Sans** pour le corps.
- La diaspora africaine est diverse : contenus et images représentatifs, pas de symboles exotiques génériques ou de rapprochement artificiel de traditions distinctes.

### 3.4 Composants systemiques

Construis des **design tokens par marque** (CSS variables + config Tailwind), pas des couleurs hard-codees dans chaque vue.

- Bibliotheque partagée : `Button`, `Container`, `Header`, `Footer`, `Breadcrumb`, `ProductCard`, `Price`, `VariantSelector`, `StockStatus`, `CartDrawer`, `FormField`, `EmptyState`, `LoadingState`, `SectionTitle`.
- Composants spécifiques : `SplitBrandPortal`, `DouceurEditorialHéro`, `FabricDetail`, `SeasonStory`, `SaveursFoodHéro`, `CategoryStrip`, `RecipeStory`.
- Construis les composants pour être accessibles, avec HTML semantique et états complets.
- Interactions **subtiles et intentionnelles**, aucune animation gratuite pour masquer une expérience faible.
- Teste les couleurs pour un contraste WCAG AA ; ajuste la palette si les associations proposées échouent.

## 4. Architecture fonctionnelle

### Routes minimales

```text
/
/a-propos
/douceur-boreale
/douceur-boreale/catalogue
/douceur-boreale/collections/[slug]
/douceur-boreale/produit/[slug]
/douceur-boreale/notre-approche
/saveurs-lumiere
/saveurs-lumiere/catalogue
/saveurs-lumiere/categories/[slug]
/saveurs-lumiere/produit/[slug]
/saveurs-lumiere/recettes
/panier
/contact
/faq
/politiques/livraison
/politiques/retours
/politiques/confidentialité
```

Ajouter `/commander` seulement si une vraie intégration de checkout ou une page clairement signee « Démonstration » est disponible. Si les contenus de certaines routes ne sont pas encore valides, les maintenir en brouillon ou afficher des états honnetes, pas des pages remplies de faux contenus.

### Fonctionnalités attendues

**Pour les deux marques :**
- Catalogue separe par `brand_id`, recherche, filtres par catégorie, prix et disponibilité si ces données existent.
- Product cards avec visuel, nom, prix et CTA ; états « prix à confirmer » lorsque nécessaire.
- Fiches détaillées, galerie zoomable, navigation clavier et alternative textuelle.
- Variantes reellement selectionnables ; états indisponibles explicites.
- Panier avec ajout, suppression, changement de quantité, sous-total fiable et persistance locale.
- Gestion claire des erreurs API, contenus manquants, panier vide, produit indisponible.
- Informations de livraison/retour centralisees et valides par le client.

**Spécifiques à la literie :**
- Filtres par taille Simple / Double / Queen / King / Bébé, coloris, type d'ensemble et presence de couette.
- Tableau de dimensions exactes réserve au catalogue réel ; ne pas inventer de mesures.
- Champs `composition`, `conseils_entretien`, `pieces_incluses`, `taille`, `couleur`, `couette_incluse`.
- Pour un lit bébé, les images marketing et les fiches produits doivent montrer un drap-housse bien ajuste, sans oreiller/couette/peluche dans le lit.

**Spécifiques à l'épicerie :**
- Filtres par famille d'aliments, poids/format, origine **uniquement si vérifiée**, mode de conservation si pertinent.
- Champs `ingrédients`, `allergenes`, `poids_net`, `origine_verifiee`, `conservation`, `lot`/`expiration` au bon niveau d'administration.
- Catégories modulaires : farines/céréales, légumes secs, épices/condiments, huiles/sauces, produits séchés, autres ; elles restent des exemples avant validation.
- Règles de livraison différentes selon le type de produit si réfrigérés/périssables plus tard.

### Panier et checkout

- Le panier distingue toujours chaque marque ; architecture capable de prendre en charge un panier commun.
- Les frais, taxes, stocks et prix finaux sont calcules/valides côté serveur ou prestataire commerce.
- Si deux comptes commerce imposent deux checkouts, afficher clairement la separation ; ne jamais promettre un paiement unique impossible.
- Aucune carte bancaire collectee ou enregistree par ce projet.
- Pas de confirmation de commande fictive présentée comme achat réel.

## 5. Architecture technique recommandée

### Stack

- **Nuxt 4** + **Vue 3** + **TypeScript** pour l'application SSR.
- **Tailwind CSS** + CSS variables par theme + composants Vue accessibles.
- État du panier avec composable ou Pinia si justifie ; persistance sans fuite de données sensibles.
- `useSeoMeta`, OpenGraph, sitemap, pages SSR pour SEO.
- Couche server Nuxt/Nitro pour appels aux services commerce et pour ne pas exposer les secrets.
- Catalog/Commerce **adapter pattern** : `mock` (développement) et `production` (prestataire retenu).
- Cible de déploiement : **Netlify** possible, sans supposer que le produit est seulement un site statique. Configurer correctement le runtime SSR/Nitro et ses variables d'environnement.

### Données et interfaces

Écris des types explicites : `Brand`, `Category`, `Product`, `ProductImage`, `ProductVariant`, `Price`, `Cart`, `CartItem`, `CheckoutSession`, `InventoryStatus`, `ContentBlock`.

Architecture de services :

```text
UI Nuxt / layouts themes
  -> composables / stores
     -> server/api
        -> CatalogRepository / CommerceRepository interfaces
            -> MockCatalogAdapter / MockCommerceAdapter
            -> LiveCatalogAdapter / LiveCommerceAdapter (future intégration)
```

Utilise une interface qui permet de remplacer les fixtures par des données Shopify ou un equivalent, **sans reecrire les pages**. Ne choisis pas de SaaS payant ni de base de données externe à la placé du client sans confirmation. N'utilise pas Airtable comme moteur transactionnel de paiement.

### Proposition d'arborescence

```text
app/
  assets/css/{main.css,tokens.css,brands.css}
  components/
    common/
    portal/
    douceur/
    saveurs/
    commerce/
  composables/
  layouts/{default,portal,douceur,saveurs}.vue
  pages/
    index.vue
    a-propos.vue
    douceur-boreale/
    saveurs-lumiere/
    panier.vue
    contact.vue
  stores/
server/
  api/
  services/{catalog,commerce}/
  utils/
shared/types/
public/images/{portal,douceur,saveurs}/
fixtures/{douceur,saveurs}/
tests/{unit,e2e}/
README.md
.env.example
```

Si la structure du projet existant differe, prefere une évolution raisonnable au lieu de tout reconstruire.

## 6. Contenus, assets et Démonstration

**Ne jamais inventer les informations commerciales suivantes comme si elles etaient réelles :**
- fournisseurs, origine détaillée, composition certifiée, dimensions, stock, prix de vente ;
- avis clients, evaluations, promotions, livraison gratuite, délais garantis, certificats et garanties ;
- telephone, adresse ou courriel de l'entreprise ;
- recettes attribuees à une tradition locale sans validation ;
- photos representant une référence précise qui ne correspond pas au produit réel.

Si le catalogue n'est pas fourni :
1. Introduire des données mock sous un flag `demo`, avec IDs `DEMO_...` et indicateurs évidents dans l'environnement de preview.
2. Utiliser des visuels générés/autorises servant uniquement a prototyper ; garder un `asset-manifest` avec source, droits et statut.
3. Produire la structure d'importation CSV/JSON pour ajouter les vrais produits.
4. En production, refuser la publication des produits `demo`.
5. Si aucun prix réel, afficher « Prix à venir » plutot que `0 $` ; ne pas activer de vrai achat.
6. Si besoin d'un parcours panier demontrable, utiliser des prix fictifs **marques DÉMO** et une page de simulation non monetaire clairement separee.

Le design doit fonctionner avec des images produit de qualité **et** être robuste si certaines images manquent (fallback neutre en cohérence avec la marque, non captures rognees de la planche generale).

## 7. Mouvements et direction d'interaction

- Split-screen : animation ~400–650 ms avec easing calme, largeur plafonnee et fonctionnalité independante du hover.
- Scroll reveal : parcimonieux, ~200–350 ms, respect `prefers-reduced-motion`.
- Card produits : zoom d'image doux, pas de translation de mise en page.
- Douceur : rythme feutré et transitions lumineuses minimales.
- Saveurs : micro-mouvements plus énergiques, jamais caricaturaux.
- Les animations ne doivent pas empecher de naviguer ni faire chuter la performance mobile.

## 8. Qualité, accès et conformite

### Accessibilité

- WCAG AA : focus, labels, contrastes, tailles de cibles tactiles, modal accessible, gestion de focus du panier.
- `prefers-reduced-motion` respecte dans toutes les interactions.
- Interactions utilisables clavier et mobile.
- Contenu en français québécois avec balises `lang` correctes.

### SEO

- SSR/SEO pour accueil de marque, catégories et produits.
- URL et slugs propres ; titres et descriptions par marque, OpenGraph, canonical, sitemap et robots selon contexte.
- JSON-LD Product seulement pour prix/disponibilité **réels et valides**.

### Contraintes de confiance

- Les allégations textiles « antibacterien », « bio », « durable », « thermoregulateur », « hypoallergenique » ne sont publiees qu'avec preuves adaptees.
- Les données d'étiquetage alimentaire, allergenes et origines ne doivent pas être inventees.
- Le lit bébé doit être mis en scène selon les recommandations de sécurité de Sante Canada.
- Checkout hébergé ; pas de credentials dans le client.
- Politiques publiques valides par le client avant mise en production.

## 9. Execution par phases, avec critères de validation

### PHASE A — Audit et plan

- Examiner le repo et les instructions existantes.
- Fournir un plan de fichiers / composants / routes / risques.
- Identifier les choix techniques non confirmés.
- Proposer 1 direction solide, pas 5 variations superficielles.

### PHASE B — Fondation visuelle

- Etablir les design tokens, polices, composants communs.
- Implémenter le portail split-screen et le comportement mobile.
- Effectuer une revue visuelle a 375, 768, 1440 et 1920 px.

### PHASE C — Douceur Boréale

- Construire page marque, catalogue, filtres, fiche produit et storytelling.
- Vérifier les rendus desktop/mobile, les galeries et la sélection des tailles.

### PHASE D — Saveurs Lumière

- Construire page marque, catalogue, navigation catégorie, fiche produit et storytelling.
- Vérifier clairement la difference des identités visuelles.

### PHASE E — Commerce

- Construire schemas, fixtures, repositories/adapters, panier et flux de checkout hébergé ou Démonstration signalée.
- Assurer separation des produits et stocks par marque.

### PHASE F — QA et livraison

- Executer build, types/lint selon configuration, tests unitaires et Playwright E2E.
- Tester navigation portail, filtres, variantes, panier, pages produits, mobile, erreurs et clavier.
- Capturer et examiner les screenshots desktop/mobile ; corriger les débordements, tailles, textes coupes et images mal chargees.
- Documenter déploiement Netlify, variables d'environnement, mode démo et futur branchement commerce.

## 10. Livrables obligatoires

A la fin, donne :

1. **Lien/chemin du projet runnable**, instructions de démarrage et de build.
2. **Architecture de fichiers**, schemas de types et principal flux de données.
3. **Deux pages marques visuellement distinctes** + portail + pages catalogues et produits.
4. **Panier opérationnel** et description honnete du statut checkout (démo ou réel).
5. **README** clair, `.env.example` sans secret, instructions de déploiement.
6. **Captures** écrans mobile et desktop ou rapport de verification visuelle.
7. **Rapport de tests** avec commandes et résultats.
8. **Liste des TODO de production** : vraies photos, fiches techniques, produits, prix, fournisseurs, domaine, paiements, logistique, politiques et conformite.

## 11. Critères d'acceptation stricts

- [ ] Le portail permet l'entrée dans l'un ou l'autre univers en un clic.
- [ ] Les deux marques ne semblent pas deux pages générées à partir du même template avec une simple couleur modifiee.
- [ ] Douceur : sensation haut de gamme, magazine, douceur et espace.
- [ ] Saveurs : sensation de marché africain contemporain, produit, culture et énergie.
- [ ] Les images produits sont individuelles, non captures de grilles rognees.
- [ ] Les photos d'ambiance ne trompent pas sur les références exactes.
- [ ] Le site se comporte bien sur petit mobile et grands écrans.
- [ ] Les prix, promotions, stocks et avis de démo sont clairement fictifs.
- [ ] Le panier fonctionne correctement et les options de produit restent synchronisees.
- [ ] Aucun faux paiement ou « achat reussi » n'est présenté sans paiement réel.
- [ ] Les tests passent et le travail est documente.

**Tu dois implémenter, tester et améliorer le rendu. Ne t'arrete pas à une liste d'idees ou à la seule page d'accueil.**

---

## Comment utiliser le prompt

1. Ajoute `01_DOSSIER_PROJET.md` et ce prompt au dossier de ton repo.
2. Déplace le dossier `references/` dans le repo, par exemple `design/references/` ; il n'est pas destine a être deploye tel quel.
3. Ouvre le projet dans Antigravity, fournis ce prompt et demande d'effectuer l'audit avant les changements.
4. Laisse l'agent realiser les phases A a F avec verification des sorties, sans imposer des données business fictives.
5. A la fin, remplace le catalogue mock par les informations réelles validees par la fondatrice.
