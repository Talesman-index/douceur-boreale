# Prompt pour Antigravity — Intégration des visuels

Tu travailles sur le MVP e-commerce **Les Trois Lumières Boréales**, portail split-screen avec deux boutiques distinctes : **Douceur Boréale** (literie) et **Saveurs Lumière** (épicerie africaine).

Le ZIP fourni contient 47 images de concepts générées, chacune dans un fichier individuel, avec versions WebP optimisées, et un catalogue `catalogue_visuels.csv` / `.json`.

1. Importe de préférence les versions WebP situées dans `WebP_optimises/` et conserve les JPG comme sources de secours. Copie les images individuelles dans `public/images/douceur-boreale/` et `public/images/saveurs-lumiere/`, en conservant leurs noms et le regroupement par catégorie.
2. Ne traite JAMAIS une ligne du CSV comme un produit commercial confirmé. Crée une galerie de démonstration pour les contenus non encore validés.
3. Pour Douceur Boréale, utilise une architecture de variantes : couleur, taille (Simple, Double, Queen, King), ensemble avec/sans couette. N'invente ni dimensions ni matière exacte. Ajoute les ensembles bébé dans une catégorie indépendante.
4. Pour Saveurs Lumière, crée les catégories : Farines & céréales, Huiles & condiments, Épices & aromates, Graines & légumineuses, Produits séchés, Produits vivriers. Les noms visibles sont des pistes de catégories, pas un stock réel.
5. Dans les fiches de démonstration, indique discrètement `Visuel d'illustration`. Ne simule pas des prix, des stocks, des conditionnements exacts, des certifications, des avis ni des marques fournisseurs.
6. Après validation des catalogues fournisseurs, remplacer les images générées par les véritables photos autorisées, en conservant la structure des variantes.
7. Responsive, chargement différé des images, `object-fit: cover`, textes alternatifs pertinents, optimisation WebP/AVIF à la compilation.
8. Ne modifie pas l'architecture, les routes, les contenus métier ni les autres fonctionnalités existantes sans nécessité. Respecte les univers visuels propres à chaque marque.

Avant d'implémenter, présente la liste des fichiers et un mapping par catégorie; après intégration, vérifie l'affichage sur ordinateur et mobile.
