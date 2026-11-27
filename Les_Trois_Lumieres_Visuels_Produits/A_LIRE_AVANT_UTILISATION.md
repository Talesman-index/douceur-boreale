# Les Trois Lumières Boréales — Pack de visuels pour le MVP

**47 images conceptuelles séparées : 43 visuels exportés en 1000 × 1000 px et 4 images natives en 1254 × 1254 px**

- **Douceur Boréale :** 25 visuels de literie, couleurs et détails.
- **Saveurs Lumière :** 22 visuels d'épicerie africaine et de produits vivriers.
- Les scènes ont été **générées pour cette maquette** ; aucune photo de boutique concurrente ni logo concurrent n'a été inclus dans le ZIP.
- **Attention : les produits, emballages, étiquettes, contenus et apparences ne correspondent pas à un stock réel confirmé.** Les visuels sont adaptés à un prototype, à des maquettes et à l'exploration visuelle. Pour une boutique commerciale réelle, remplacer chaque image par une photo fidèle au produit réellement vendu, prise avec l'accord du fournisseur ou par la marque.
- 43 images source étaient des planches générées puis recadrées. L’export 1000 × 1000 pixels **n'augmente pas le niveau de détail natif** des recadrages. Les 4 autres ont été générées individuellement en 1254 × 1254 pixels (voir `catalogue_visuels.csv`, colonnes `largeur_source_px`, `hauteur_source_px`).
- Ne pas publier de fausses allégations : matière exacte, grammage, pays d'origine, santé, certification et performance saisonnière à confirmer.
- Respecter l'étiquetage réglementaire (Canada/Québec) et les mentions obligatoires pour les produits alimentaires.

## Dossier

- `Douceur_Boreale/` : images individuelles de draps, couettes, bébé et détails.
- `Saveurs_Lumiere/` : images individuelles de produits vivriers, farines, graines, huiles et épices.
- `WebP_optimises/` : les mêmes 47 images en format WebP pour l’intégration web.
- `catalogue_visuels.csv` / `.json` : registre des images et éventuelles réserves.
- `benchmark_prix_concurrents.csv` : prix relevés, unités, liens des concurrents.
- `SOURCES_ET_DROITS.md` : références de veille et limites de droits d’utilisation.
- `analyse_concurrentielle.html` : analyse de marché avec sources cliquables.

## Intégration web

1. Importer les images en tant que placeholders, ne pas les lier à de faux prix.
2. Utiliser un objet produit unique avec variantes de taille/couleur pour les draps (Simple, Double, Queen, King), et non un produit distinct par taille.
3. Ne pas créer automatiquement un catalogue commercial à partir de tous les noms des fichiers : ce sont des pistes à valider.
4. Déclencher le remplacement des images par de vraies photos fournisseur avant la mise en production.
