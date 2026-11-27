import type { Brand, Category, Product } from '../../../shared/types/commerce'

export const BRANDS_DATA: Record<string, Brand> = {
  'douceur-boreale': {
    id: 'douceur-boreale',
    slug: 'douceur-boreale',
    name: 'Douceur Boréale',
    tagline: 'Une douceur, quatre saisons.',
    subtitle: 'Literie en textile dérivé du bambou, pensée pour envelopper vos nuits au fil des saisons québécoises.',
    status: 'draft_mvp',
    currency: 'CAD',
    locale: 'fr-CA',
    theme: {
      bg: '#F7F4EF',
      surface: '#E9EFF2',
      primary: '#32475A',
      accent: '#AFC7D6',
      text: '#293440'
    }
  },
  'saveurs-lumiere': {
    id: 'saveurs-lumiere',
    slug: 'saveurs-lumiere',
    name: 'Saveurs Lumière',
    tagline: 'Les saveurs de chez nous, près de vous.',
    subtitle: 'Épicerie spécialisée dans les produits alimentaires et vivriers africains au Québec.',
    status: 'draft_mvp',
    currency: 'CAD',
    locale: 'fr-CA',
    theme: {
      bg: '#FFF6E8',
      surface: '#F3E4CB',
      primary: '#115A37',
      accent: '#F4A21B',
      text: '#163329'
    }
  }
}

export const CATEGORIES_DATA: Category[] = [
  // Douceur Boréale Categories
  {
    id: 'cat-db-ensembles',
    brandId: 'douceur-boreale',
    slug: 'draps-et-ensembles',
    title: 'Draps & Ensembles',
    description: 'Ensembles complets (drap plat, drap-housse et taies) en tailles Simple, Double, Queen et King.',
    order: 1,
    heroImage: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp',
    itemCount: 3,
    isConceptCategory: true
  },
  {
    id: 'cat-db-couettes',
    brandId: 'douceur-boreale',
    slug: 'couettes-et-housses',
    title: 'Couettes & Housses',
    description: 'Housses de couette soyeuses et ensembles coordonnés pour habiller votre lit toute l’année.',
    order: 2,
    heroImage: '/images/douceur-boreale/Couettes_et_housses/DB-004_literie_ivoire_avec_housse_de_couette.webp',
    itemCount: 2,
    isConceptCategory: true
  },
  {
    id: 'cat-db-bebe',
    brandId: 'douceur-boreale',
    slug: 'literie-bebe',
    title: 'Literie Bébé',
    description: 'Draps-housses ajustés pour matelas de lit de bébé standard, illustrés selon les règles de sécurité du sommeil.',
    order: 3,
    heroImage: '/images/douceur-boreale/Literie_bebe/DB-024_drap_housse_bebe_ivoire_chambre.webp',
    itemCount: 1,
    isConceptCategory: true
  },

  // Saveurs Lumière Categories (les 6 catégories exigées par PROMPT_INTEGRATION_ANTIGRAVITY.md)
  {
    id: 'cat-sl-farines',
    brandId: 'saveurs-lumiere',
    slug: 'farines-et-cereales',
    title: 'Farines & céréales',
    description: 'Semoules de manioc (gari), farines fermentées ou blanches et céréales traditionnelles.',
    order: 1,
    heroImage: '/images/saveurs-lumiere/Farines_cereales/SL-001_gari_et_racine_de_manioc.webp',
    itemCount: 2,
    isConceptCategory: true
  },
  {
    id: 'cat-sl-huiles',
    brandId: 'saveurs-lumiere',
    slug: 'huiles-et-condiments',
    title: 'Huiles & condiments',
    description: 'Huiles de palme rouge, bases culinaires et condiments essentiels pour vos sauces.',
    order: 2,
    heroImage: '/images/saveurs-lumiere/Huiles_condiments/SL-016_huile_de_palme_en_bouteille.webp',
    itemCount: 1,
    isConceptCategory: true
  },
  {
    id: 'cat-sl-epices',
    brandId: 'saveurs-lumiere',
    slug: 'epices-et-aromates',
    title: 'Épices & aromates',
    description: 'Piments rouges séchés, mélanges d’épices parfumés et fleurs d’hibiscus (bissap).',
    order: 3,
    heroImage: '/images/saveurs-lumiere/Epices_et_aromates/SL-019_assortiment_epices_en_bols.webp',
    itemCount: 3,
    isConceptCategory: true
  },
  {
    id: 'cat-sl-graines',
    brandId: 'saveurs-lumiere',
    slug: 'graines-et-legumineuses',
    title: 'Graines & légumineuses',
    description: 'Graines de courge (egusi), haricots cornille, haricots blancs et rouges pour plats mijotés.',
    order: 4,
    heroImage: '/images/saveurs-lumiere/Legumineuses_graines/SL-031_haricots_cornille_et_rouges.webp',
    itemCount: 2,
    isConceptCategory: true
  },
  {
    id: 'cat-sl-seches',
    brandId: 'saveurs-lumiere',
    slug: 'produits-seches',
    title: 'Produits séchés',
    description: 'Poissons fumés et crevettes séchées apportant le caractère umami authentique aux bouillons.',
    order: 5,
    heroImage: '/images/saveurs-lumiere/Produits_seches/SL-017_poissons_fumes_en_panier.webp',
    itemCount: 2,
    isConceptCategory: true
  },
  {
    id: 'cat-sl-vivriers',
    brandId: 'saveurs-lumiere',
    slug: 'produits-vivriers',
    title: 'Produits vivriers',
    description: 'Bananes plantain vertes ou mûres, racines et bases vivrières du quotidien familial.',
    order: 6,
    heroImage: '/images/saveurs-lumiere/Produits_vivriers/SL-021_bananes_plantain_et_rondelles.webp',
    itemCount: 1,
    isConceptCategory: true
  }
]

const BEDDING_COLORS = [
  {
    name: 'Ivoire Coton',
    hex: '#F2EDE4',
    imageCode: 'DB-025',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.jpg'
  },
  {
    name: 'Vert Sauge',
    hex: '#A7B6A7',
    imageCode: 'DB-023',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.jpg'
  },
  {
    name: 'Bleu Nuit Doux',
    hex: '#32475A',
    imageCode: 'DB-022',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.jpg'
  },
  {
    name: 'Sable Boréal',
    hex: '#D6C5B2',
    imageCode: 'DB-003',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.jpg'
  },
  {
    name: 'Gris Perle',
    hex: '#C4C9CE',
    imageCode: 'DB-011',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-011_draps_gris_perle.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-011_draps_gris_perle.jpg'
  },
  {
    name: 'Gris Anthracite',
    hex: '#4A5158',
    imageCode: 'DB-020',
    webp: '/images/douceur-boreale/Draps_et_ensembles/DB-020_draps_gris_anthracite.webp',
    jpg: '/images/douceur-boreale/Draps_et_ensembles/DB-020_draps_gris_anthracite.jpg'
  }
]

const BEDDING_SIZES: Array<{
  size: 'Simple' | 'Double' | 'Queen' | 'King'
  baseDemoPrice: number
  duvetAddonDemoPrice: number
}> = [
  { size: 'Simple', baseDemoPrice: 129, duvetAddonDemoPrice: 199 },
  { size: 'Double', baseDemoPrice: 139, duvetAddonDemoPrice: 219 },
  { size: 'Queen', baseDemoPrice: 149, duvetAddonDemoPrice: 239 },
  { size: 'King', baseDemoPrice: 169, duvetAddonDemoPrice: 259 }
]

function buildSignatureBeddingVariants() {
  const variants: Product['variants'] = []
  const configs: Array<'Ensemble de draps' | 'Ensemble avec housse de couette'> = [
    'Ensemble de draps',
    'Ensemble avec housse de couette'
  ]

  for (const color of BEDDING_COLORS) {
    for (const s of BEDDING_SIZES) {
      for (const config of configs) {
        const isDuvet = config === 'Ensemble avec housse de couette'
        const amount = isDuvet ? s.duvetAddonDemoPrice : s.baseDemoPrice
        const slugColor = color.name.toLowerCase().replace(/\s+/g, '-')
        const slugConfig = isDuvet ? 'avec-housse' : 'draps'
        const isOut = color.name === 'Gris Anthracite' && s.size === 'Simple' && isDuvet

        variants.push({
          id: `DEMO_VAR_DB_SIG_${s.size.toUpperCase()}_${slugColor}_${slugConfig}`,
          productId: 'DEMO_DB_ENSEMBLE_SIGNATURE',
          sku: `DEMO-DB-${s.size.substring(0, 2).toUpperCase()}-${color.imageCode}-${isDuvet ? 'HC' : 'DR'}`,
          title: `${s.size} · ${color.name} · ${config}`,
          options: {
            taille: s.size,
            couleur: color.name,
            colorHex: color.hex,
            configuration: config
          },
          price: {
            amount,
            currency: 'CAD',
            isDemoBenchmark: true,
            formattedLabel: `${amount},00 $ CAD (DÉMO)`,
            benchmarkNote: 'Tarif indicatif de démonstration inspiré du benchmark québécois — à confirmer avant mise en production.'
          },
          inventoryStatus: isOut ? 'out_of_stock' : 'demo_available',
          stockQuantity: isOut ? 0 : 8,
          imageCode: color.imageCode,
          dimensionsLabel: 'Dimensions exactes à confirmer selon la fiche technique fournisseur (TODO: VALIDATION CLIENT)'
        })
      }
    }
  }
  return variants
}

function buildFlagshipVariants(
  productId: string,
  skuPrefix: string,
  colorName: string,
  colorHex: string,
  basePrice: number,
  altColors?: Array<{ name: string; hex: string }>
) {
  const sizes: Array<{ size: 'Simple' | 'Double' | 'Queen' | 'King'; delta: number }> = [
    { size: 'Simple', delta: -30 },
    { size: 'Double', delta: -10 },
    { size: 'Queen', delta: 0 },
    { size: 'King', delta: 30 }
  ]
  const allColors = [{ name: colorName, hex: colorHex }, ...(altColors || [])]
  const configs: Array<'Ensemble de draps'> = [
    'Ensemble de draps'
  ]
  const variants: ProductVariant[] = []
  for (const c of allColors) {
    for (const s of sizes) {
      for (const conf of configs) {
        const isDuvet = conf === 'Ensemble avec housse de couette'
        const amount = basePrice + s.delta + (isDuvet ? 70 : 0)
        const slugCol = c.name.toLowerCase().replace(/\s+/g, '-')
        variants.push({
          id: `DEMO_VAR_${skuPrefix}_${s.size.toUpperCase()}_${slugCol}_${isDuvet ? 'HC' : 'DR'}`,
          productId,
          sku: `DB-${skuPrefix}-${s.size.substring(0, 2).toUpperCase()}-${isDuvet ? 'HC' : 'DR'}`,
          title: `${s.size} · ${c.name} · ${conf}`,
          options: {
            taille: s.size,
            couleur: c.name,
            colorHex: c.hex,
            configuration: conf
          },
          price: {
            amount,
            currency: 'CAD',
            isDemoBenchmark: true,
            formattedLabel: `${amount},00 CAD`,
            benchmarkNote: 'Tissage satin 300 fils en pure viscose de bambou certifiée OEKO-TEX®.'
          },
          inventoryStatus: 'demo_available',
          stockQuantity: 12,
          dimensionsLabel: 'Drap plat + Drap-housse bonnet 16" (40 cm) élastiqué 360° + 2 Taies d\'oreiller'
        })
      }
    }
  }
  return variants
}

export const PRODUCTS_DATA: Product[] = [
  // =========================================================================
  // DOUCEUR BORÉALE — 4 PRODUITS PHARES NOUVEAU DESIGN (STUDIO MATTE)
  // =========================================================================
  {
    id: 'DEMO_DB_PARURE_BLANC_CRAIE',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'parure-satin-bambou-blanc-craie',
    name: 'Parure Satin Bambou Blanc Craie',
    shortDescription: '100% viscose issue de cellulose de bambou certifiée OEKO-TEX®, caresse soyeuse et éclat pur.',
    description:
      'Tissée dans un satin 300 fils d’une pureté incomparable, la Parure Blanc Craie illumine votre chambre d’une lumière boréale apaisante. Les micro-pores naturels de la viscose de bambou régulent la température corporelle toute la nuit, procurant une sensation de fraîcheur immédiate en été et un cocon tempéré et douillet en hiver.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-mock-craie',
        code: 'DB-MOCK-CRAIE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        alt: 'Parure Satin Bambou Blanc Craie sur lit studio — Douceur Boréale',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Craie'
      },
      {
        id: 'img-db-025-craie',
        code: 'DB-025',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.jpg',
        alt: 'Draps satin bambou craie en ambiance chambre',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Craie'
      },
      {
        id: 'img-db-001-craie',
        code: 'DB-001',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-001_ensemble_de_draps_ivoire_plies.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-001_ensemble_de_draps_ivoire_plies.jpg',
        alt: 'Ensemble de draps craie pliés studio',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Craie'
      },
      {
        id: 'img-db-mock-sauge-alt1',
        code: 'DB-MOCK-SAUGE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        alt: 'Variante Vert Sauge sur lit studio',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Sauge'
      },
      {
        id: 'img-db-003-sable-alt1',
        code: 'DB-003',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.jpg',
        alt: 'Variante Sable Boréal sur lit',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Sable'
      }
    ],
    variants: buildFlagshipVariants('DEMO_DB_PARURE_BLANC_CRAIE', 'CRAIE', 'Craie', '#FAF9F7', 219, [
      { name: 'Sauge', hex: '#A7B6A7' },
      { name: 'Sable', hex: '#D6C5B2' }
    ]),
    beddingMeta: {
      fibreDesignation: '100% Viscose issue de cellulose de bambou certifiée OEKO-TEX® Standard 100',
      compositionVerified: true,
      compositionNote: 'Tissage satin 300 fils/po² de haute densité. Zéro substance nocive, testé dermatologiquement.',
      seasonPositioning: 'Thermorégulation active 4 saisons : fraîcheur soyeuse l’été, douceur enveloppante l’hiver.',
      careInstructions: [
        'Lavage en machine à 30°C sur cycle délicat',
        'Lessive liquide douce sans chlore ni agents blanchissants',
        'Séchage rapide à l’air libre ou sèche-linge cycle délicat basse température',
        'Zéro repassage requis : le bambou conserve naturellement son drapé soyeux'
      ],
      piecesIncludedByConfig: {
        'Ensemble de draps': [
          '1 drap-housse élastiqué 360° (bonnet généreux 16" / 40 cm adapté aux surmatelas)',
          '1 drap plat soyeux avec surpiqûre boréale',
          '2 taies d’oreiller satinées avec rabat intérieur anti-glisse'
        ],
        'Ensemble avec housse de couette': [
          '1 drap-housse élastiqué 360° (bonnet 16" / 40 cm)',
          '1 drap plat soyeux',
          '1 housse de couette en satin de bambou avec 8 attaches intérieures d’angle',
          '2 taies d’oreiller coordonnées'
        ]
      },
      isBabyProduct: false
    },
    highlights: [
      'Tissage satin 300 fils pour une glisse fluide et anti-frisottis',
      'Évacue l’humidité 3 fois plus vite que le coton traditionnel',
      'Bonnet profond 16 pouces adapté à tous les matelas récents',
      'Confort soyeux et respirant certifié OEKO-TEX®'
    ]
  },

  {
    id: 'DEMO_DB_COLLECTION_BLEU_NUIT',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'collection-satin-bambou-bleu-nuit',
    name: 'Collection Satin Bambou Bleu Nuit',
    shortDescription: '100% viscose de bambou certifiée OEKO-TEX®, caresse soyeuse et fraîche.',
    description:
      'Inspirée des nuits boréales québécoises, cette parure Bleu Nuit profonde capte subtilement la pénombre de la chambre. Sa teinture végétale certifiée grand teint résiste aux lavages répétés tout en garantissant un soyeux protecteur pour l’épiderme et la chevelure.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-mock-bleu',
        code: 'DB-MOCK-BLEU',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_bambou_bleu_nuit.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_bambou_bleu_nuit.jpg',
        alt: 'Collection Satin Bambou Bleu Nuit sur lit contemporain — Douceur Boréale',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Bleu Nuit'
      },
      {
        id: 'img-db-022-bleu',
        code: 'DB-022',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.jpg',
        alt: 'Ensemble de draps Bleu Nuit pliés en studio',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Bleu Nuit'
      },
      {
        id: 'img-db-016-bleu',
        code: 'DB-016',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-016_draps_bleu_nuit_ambiance_chaude.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-016_draps_bleu_nuit_ambiance_chaude.jpg',
        alt: 'Draps Bleu Nuit ambiance chambre tamisée',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 386,
        nativeSourceHeight: 228,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Bleu Nuit'
      },
      {
        id: 'img-db-003-sable-alt2',
        code: 'DB-003',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.jpg',
        alt: 'Variante Sable Boréal sur lit',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Sable Boréal'
      },
      {
        id: 'img-db-mock-ivoire-alt2',
        code: 'DB-MOCK-CRAIE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        alt: 'Variante Ivoire sur lit studio',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire'
      }
    ],
    variants: buildFlagshipVariants('DEMO_DB_COLLECTION_BLEU_NUIT', 'BLEU', 'Bleu Nuit', '#32475A', 289, [
      { name: 'Sable Boréal', hex: '#D6C5B2' },
      { name: 'Ivoire', hex: '#F2EDE4' }
    ]),
    beddingMeta: {
      fibreDesignation: '100% Viscose issue de cellulose de bambou certifiée OEKO-TEX® Standard 100',
      compositionVerified: true,
      compositionNote: 'Teinture pigmentaire réactive écologique inaltérable, certifiée sans perturbateurs endocriniens.',
      seasonPositioning: 'Propriétés thermorégulatrices testées pour stabiliser la chaleur corporelle à 36,5°C.',
      careInstructions: [
        'Laver sur l’envers à l’eau tiède (30°C max) au cycle délicat',
        'Lessive sans agents de blanchiment optique',
        'Séchage à l’air libre recommandé pour conserver l’intensité de la teinte Bleu Nuit'
      ],
      piecesIncludedByConfig: {
        'Ensemble de draps': [
          '1 drap-housse bonnet 16" (40 cm) à maintien intégral',
          '1 drap plat en satin Bleu Nuit',
          '2 taies d’oreiller format Queen/King'
        ],
        'Ensemble avec housse de couette': [
          '1 drap-housse bonnet 16"',
          '1 drap plat',
          '1 housse de couette Bleu Nuit avec fermeture zippée dissimulée',
          '2 taies d’oreiller'
        ]
      },
      isBabyProduct: false
    },
    highlights: [
      'Notre best-seller absolu plébiscité par plus de 900 dormeurs',
      'Toucher fluide sensation apesanteur',
      'Teinte Bleu Nuit intense qui ne déteint pas',
      'Livraison offerte partout au Québec et au Canada dès 100 $ CAD'
    ]
  },

  {
    id: 'DEMO_DB_PARURE_VERT_SAUGE',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'parure-satin-bambou-vert-sauge',
    name: 'Parure Satin Bambou Vert Sauge',
    shortDescription: 'Viscose de bambou thermorégulatrice 4 saisons, souple, soyeuse et naturellement respirante.',
    description:
      'Une teinte végétale vivifiante qui évoque les mousses et forêts de conifères boréales. Cette parure en satin de bambou Vert Sauge diffuse une onde de sérénité dans votre chambre à coucher et enveloppe votre sommeil d’un cocon respirant et anti-acarien naturel.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-mock-sauge',
        code: 'DB-MOCK-SAUGE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        alt: 'Parure Satin Bambou Vert Sauge sur lit élégant — Douceur Boréale',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Sauge'
      },
      {
        id: 'img-db-023-sauge',
        code: 'DB-023',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.jpg',
        alt: 'Draps vert sauge dans une chambre lumineuse québécoise',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Sauge'
      },
      {
        id: 'img-db-015-sauge',
        code: 'DB-015',
        webpUrl: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.jpg',
        alt: 'Détail macro du tissage satin de bambou vert sauge',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Sauge'
      },
      {
        id: 'img-db-mock-ivoire-alt3',
        code: 'DB-MOCK-CRAIE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_coton_nuage.jpg',
        alt: 'Variante Ivoire sur lit studio',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire'
      }
    ],
    variants: buildFlagshipVariants('DEMO_DB_PARURE_VERT_SAUGE', 'SAUGE', 'Sauge', '#A7B6A7', 259, [
      { name: 'Ivoire', hex: '#F2EDE4' }
    ]),
    beddingMeta: {
      fibreDesignation: '100% Viscose issue de cellulose de bambou certifiée OEKO-TEX® Standard 100',
      compositionVerified: true,
      compositionNote: 'Propriétés naturellement hypoallergéniques et antibactériennes.',
      seasonPositioning: 'Idéal pour les dormeurs sujets aux sueurs nocturnes ou aux variations thermiques.',
      careInstructions: [
        'Lavage à 30°C cycle délicat',
        'Séchage modéré',
        'Ne pas javelliser'
      ],
      piecesIncludedByConfig: {
        'Ensemble de draps': [
          '1 drap-housse bonnet 16"',
          '1 drap plat Vert Sauge',
          '2 taies d’oreiller'
        ],
        'Ensemble avec housse de couette': [
          '1 drap-housse bonnet 16"',
          '1 drap plat',
          '1 housse de couette Vert Sauge',
          '2 taies d’oreiller'
        ]
      },
      isBabyProduct: false
    },
    highlights: [
      'Teinte végétale apaisante signature Douceur Boréale',
      'Naturellement antimicrobien et anti-odeur',
      'Matière soyeuse préservant la fraîcheur cutanée',
      'Toucher fluide respectueux de la peau et des cheveux'
    ]
  },

  {
    id: 'DEMO_DB_PARURE_BOTANIQUE_BOREAL',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'parure-botanique-bambou-boreal',
    name: 'Parure Botanique Bambou Boréal',
    shortDescription: 'Motifs floraux aquarelle boréale imprimés sur satin de bambou pur et hypoallergénique.',
    description:
      'Une édition studio exclusive qui marie la souplesse incomparable du satin de bambou à un motif floral d’inspiration nordique peint à l’aquarelle. Chaque fleur ambrée et feuille sauge s’épanouit sur un fond blanc craie lumineux pour transformer votre chambre en sanctuaire botanique.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-mock-botanique',
        code: 'DB-MOCK-BOTANIQUE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_botanique_boreale.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_botanique_boreale.jpg',
        alt: 'Parure Botanique Bambou Boréal avec motifs floraux — Édition Studio Douceur Boréale',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Fleur Ambre'
      },
      {
        id: 'img-db-025-bota',
        code: 'DB-025',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.jpg',
        alt: 'Draps satin de bambou finition craie',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Fond Craie'
      },
      {
        id: 'img-db-mock-sauge-bota',
        code: 'DB-MOCK-SAUGE',
        webpUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        fallbackJpgUrl: '/images/douceur-boreale/mockups/mockup_bed_lin_vert_sauge.jpg',
        alt: 'Variante Feuille Sauge sur lit studio',
        width: 1200,
        height: 1200,
        nativeSourceWidth: 1200,
        nativeSourceHeight: 1200,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Feuille Sauge'
      }
    ],
    variants: buildFlagshipVariants('DEMO_DB_PARURE_BOTANIQUE_BOREAL', 'BOTA', 'Fleur Ambre', '#E08E45', 269, [
      { name: 'Feuille Sauge', hex: '#7A9A78' },
      { name: 'Fond Craie', hex: '#FAF9F7' }
    ]),
    beddingMeta: {
      fibreDesignation: '100% Viscose issue de cellulose de bambou certifiée OEKO-TEX® Standard 100',
      compositionVerified: true,
      compositionNote: 'Impression numérique pigmentaire haute résolution à base d’eau sans solvant chimique.',
      seasonPositioning: 'Collection printemps-été et superposition 4 saisons.',
      careInstructions: [
        'Laver sur l’envers à 30°C pour préserver la vivacité des motifs aquarellés',
        'Séchage à basse température ou étendu à l’ombre',
        'Zéro repassage'
      ],
      piecesIncludedByConfig: {
        'Ensemble de draps': [
          '1 drap-housse uni Blanc Craie bonnet 16"',
          '1 drap plat imprimé Botanique Boréal',
          '2 taies d’oreiller réversibles imprimées'
        ],
        'Ensemble avec housse de couette': [
          '1 drap-housse uni Blanc Craie',
          '1 drap plat',
          '1 housse de couette imprimée Botanique Boréale',
          '2 taies d’oreiller réversibles'
        ]
      },
      isBabyProduct: false
    },
    highlights: [
      'Édition Studio limitée imprimée à base d’encres végétales certifiées',
      'Motif poétique exclusif inspiré de la flore québécoise',
      'Taies réversibles offrant 2 styles de décoration en un seul geste',
      'Finitions soignées et tombé fluide digne d’un hôtel'
    ]
  },

  // =========================================================================
  // DOUCEUR BORÉALE — PRODUITS DE BASE & HISTORIQUES
  // =========================================================================
  {
    id: 'DEMO_DB_ENSEMBLE_SIGNATURE',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'ensemble-literie-bambou-quatre-saisons',
    name: 'L’Ensemble Signature Quatre Saisons',
    shortDescription: 'Ensemble complet en textile dérivé du bambou, disponible en 6 nuances boréales, tailles Simple à King, avec ou sans housse de couette.',
    description:
      'Conçu comme la pièce maîtresse de Douceur Boréale, cet ensemble enveloppe le lit d’un tombé souple et d’un toucher soyeux. Sélectionnez votre taille (Simple, Double, Queen ou King), votre nuance boréale et choisissez entre l’ensemble de draps classique ou l’ensemble complet incluant la housse de couette coordonnée.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-025',
        code: 'DB-025',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-025_ensemble_de_draps_ivoire_sur_lit.jpg',
        alt: 'Ensemble de draps Ivoire Coton sur lit — Visuel d’illustration',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire Coton'
      },
      {
        id: 'img-db-023',
        code: 'DB-023',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-023_draps_vert_sauge_ambiance_chambre.jpg',
        alt: 'Ensemble de draps Vert Sauge en chambre lumineuse — Visuel d’illustration',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Vert Sauge'
      },
      {
        id: 'img-db-022',
        code: 'DB-022',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-022_ensemble_de_draps_bleu_nuit_studio.jpg',
        alt: 'Ensemble de draps Bleu Nuit Doux pliés en studio — Visuel d’illustration',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Bleu Nuit Doux'
      },
      {
        id: 'img-db-003',
        code: 'DB-003',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-003_draps_sable_sur_lit.jpg',
        alt: 'Ensemble de draps Sable Boréal sur lit — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Sable Boréal'
      },
      {
        id: 'img-db-011',
        code: 'DB-011',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-011_draps_gris_perle.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-011_draps_gris_perle.jpg',
        alt: 'Ensemble de draps Gris Perle — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Gris Perle'
      },
      {
        id: 'img-db-020',
        code: 'DB-020',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-020_draps_gris_anthracite.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-020_draps_gris_anthracite.jpg',
        alt: 'Ensemble de draps Gris Anthracite — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 386,
        nativeSourceHeight: 228,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Gris Anthracite'
      },
      {
        id: 'img-db-001',
        code: 'DB-001',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-001_ensemble_de_draps_ivoire_plies.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-001_ensemble_de_draps_ivoire_plies.jpg',
        alt: 'Ensemble de draps ivoire pliés — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire Coton'
      },
      {
        id: 'img-db-015',
        code: 'DB-015',
        webpUrl: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Details_textiles/DB-015_macro_tissu_vert_sauge.jpg',
        alt: 'Détail macro du tissage vert sauge — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Vert Sauge'
      }
    ],
    variants: buildSignatureBeddingVariants(),
    beddingMeta: {
      fibreDesignation: 'Textile dérivé du bambou (dénomination exacte viscose / rayonne de bambou et % à confirmer sur fiche fournisseur)',
      compositionVerified: false,
      compositionNote:
        'Conformément aux lignes directrices du Bureau de la concurrence du Canada, la dénomination générique exacte de la fibre (ex. rayonne ou viscose issue du bambou) et son pourcentage seront affichés dès réception des certificats fournisseur.',
      seasonPositioning: 'Une douceur, quatre saisons — confort pensé pour accompagner les nuits au fil de l’année.',
      careInstructions: [
        'Lavage en machine à l’eau froide, cycle délicat (à confirmer selon étiquette fabricant)',
        'Séchage à basse température ou à l’air libre pour préserver la souplesse des fibres',
        'Éviter les agents de blanchiment chlorés'
      ],
      piecesIncludedByConfig: {
        'Ensemble de draps': [
          '1 drap-housse à bonnet profond',
          '1 drap plat coordonné',
          '2 taies d’oreiller (1 taie pour format Simple — à confirmer)'
        ],
        'Ensemble avec housse de couette': [
          '1 drap-housse à bonnet profond',
          '1 drap plat coordonné',
          '1 housse de couette avec attaches intérieures',
          '2 taies d’oreiller coordonnées (1 taie pour format Simple — à confirmer)'
        ]
      },
      isBabyProduct: false
    },
    highlights: [
      'Objet produit unique regroupant les 4 tailles (Simple, Double, Queen, King)',
      'Option avec ou sans housse de couette directement sur la fiche',
      '6 nuances inspirées des paysages boréaux québécois',
      'Transparence textile conforme aux exigences canadiennes'
    ]
  },

  {
    id: 'DEMO_DB_DUVET_COUVERTURE',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-couettes',
    categorySlug: 'couettes-et-housses',
    slug: 'housse-de-couette-et-couette-nuage-boreal',
    name: 'Housse de Couette & Couette Nuage Boréal',
    shortDescription: 'Housse de couette fluide et option couette légère pour composer un lit enveloppant.',
    description:
      'Pensée pour compléter nos draps ou habiller votre couette actuelle, cette housse au toucher soyeux met en valeur la lumière naturelle de la chambre. Disponible en présentation seule ou accompagnée d’une couette coordonnée selon le catalogue fournisseur final.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-004',
        code: 'DB-004',
        webpUrl: '/images/douceur-boreale/Couettes_et_housses/DB-004_literie_ivoire_avec_housse_de_couette.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Couettes_et_housses/DB-004_literie_ivoire_avec_housse_de_couette.jpg',
        alt: 'Literie ivoire avec housse de couette — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire Coton'
      },
      {
        id: 'img-db-013',
        code: 'DB-013',
        webpUrl: '/images/douceur-boreale/Couettes_et_housses/DB-013_couette_blanche_roulee.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Couettes_et_housses/DB-013_couette_blanche_roulee.jpg',
        alt: 'Couette blanche roulée — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire Coton'
      },
      {
        id: 'img-db-005',
        code: 'DB-005',
        webpUrl: '/images/douceur-boreale/Details_textiles/DB-005_detail_drap_housse_gris_clair.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Details_textiles/DB-005_detail_drap_housse_gris_clair.jpg',
        alt: 'Détail finition textile gris clair — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Gris Perle'
      }
    ],
    variants: (['Simple', 'Double', 'Queen', 'King'] as const).map((taille, idx) => ({
      id: `DEMO_VAR_DB_DUVET_${taille.toUpperCase()}`,
      productId: 'DEMO_DB_DUVET_COUVERTURE',
      sku: `DEMO-DB-DUV-${taille.substring(0, 2).toUpperCase()}`,
      title: `${taille} · Ivoire Coton · Ensemble avec housse de couette`,
      options: {
        taille,
        couleur: 'Ivoire Coton',
        colorHex: '#F2EDE4',
        configuration: 'Ensemble avec housse de couette'
      },
      price: {
        amount: 149 + idx * 15,
        currency: 'CAD',
        isDemoBenchmark: true,
        formattedLabel: `${149 + idx * 15},00 $ CAD (DÉMO)`,
        benchmarkNote: 'Prix de démonstration basé sur le benchmark (ex. Douglas 149 $ CAD) — à confirmer.'
      },
      inventoryStatus: 'demo_available',
      stockQuantity: 5,
      imageCode: 'DB-004'
    })),
    beddingMeta: {
      fibreDesignation: 'Enveloppe en textile dérivé du bambou (composition exacte et grammage à valider)',
      compositionVerified: false,
      compositionNote: 'Fiches techniques et garnissage exact à valider auprès du fabricant avant publication commerciale.',
      seasonPositioning: 'Pensé pour la superposition quatre saisons.',
      careInstructions: ['Lavage délicat à froid', 'Séchage doux'],
      piecesIncludedByConfig: {
        'Ensemble avec housse de couette': ['1 housse de couette', '2 taies coordonnées (1 pour Simple)']
      },
      isBabyProduct: false
    },
    highlights: [
      'Tombé souple et esthétique épurée',
      'Fermeture discrète et attaches internes (à confirmer selon confection)',
      'Tailles Simple à King'
    ]
  },

  {
    id: 'DEMO_DB_BEBE_DRAP_HOUSSE',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-bebe',
    categorySlug: 'literie-bebe',
    slug: 'drap-housse-ajustable-lit-bebe',
    name: 'Drap-Housse Ajusté pour Lit de Bébé',
    shortDescription: 'Drap-housse doux à élastique intégral pour matelas de berceau standard, présenté dans un lit dégagé conforme aux recommandations de sécurité.',
    description:
      'La douceur tactile de notre collection adaptée aux tout-petits. Ce drap-housse est conçu pour épouser fermement le matelas de lit de bébé, sans pli ni relâchement. Conformément aux recommandations de Santé Canada sur la sécurité du sommeil, nos visuels de présentation principaux montrent exclusivement le drap-housse bien ajusté sur un matelas ferme, sans aucun objet mou dans le lit.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-db-024',
        code: 'DB-024',
        webpUrl: '/images/douceur-boreale/Literie_bebe/DB-024_drap_housse_bebe_ivoire_chambre.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Literie_bebe/DB-024_drap_housse_bebe_ivoire_chambre.jpg',
        alt: 'Drap-housse bébé Ivoire Coton bien ajusté sur le matelas dans un berceau vide — Conforme Santé Canada',
        width: 1254,
        height: 1254,
        nativeSourceWidth: 1254,
        nativeSourceHeight: 1254,
        isNativeHiRes: true,
        isIllustrativeDemo: true,
        colorKey: 'Ivoire Coton',
        safeSleepCompliant: true
      },
      {
        id: 'img-db-006',
        code: 'DB-006',
        webpUrl: '/images/douceur-boreale/Literie_bebe/DB-006_drap_housse_bebe_beige.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Literie_bebe/DB-006_drap_housse_bebe_beige.jpg',
        alt: 'Drap-housse bébé Beige Sable ajusté sans accessoire dans le berceau — Conforme Santé Canada',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        colorKey: 'Sable Boréal',
        safeSleepCompliant: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_DB_BEBE_IVOIRE',
        productId: 'DEMO_DB_BEBE_DRAP_HOUSSE',
        sku: 'DEMO-DB-BB-024',
        title: 'Lit de bébé · Ivoire Coton · Drap-housse seul',
        options: {
          taille: 'Lit de bébé',
          couleur: 'Ivoire Coton',
          colorHex: '#F2EDE4',
          configuration: 'Drap-housse seul'
        },
        price: {
          amount: 39.99,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: '39,99 $ CAD (DÉMO)',
          benchmarkNote: 'Prix indicatif de démonstration inspiré du benchmark québécois (ex. Perlimpinpin 39,99 $ CAD).'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 10,
        imageCode: 'DB-024',
        dimensionsLabel: 'Dimensions compatibles matelas de lit d’enfant standard canadien — mesures exactes à confirmer.'
      },
      {
        id: 'DEMO_VAR_DB_BEBE_SABLE',
        productId: 'DEMO_DB_BEBE_DRAP_HOUSSE',
        sku: 'DEMO-DB-BB-006',
        title: 'Lit de bébé · Sable Boréal · Drap-housse seul',
        options: {
          taille: 'Lit de bébé',
          couleur: 'Sable Boréal',
          colorHex: '#D6C5B2',
          configuration: 'Drap-housse seul'
        },
        price: {
          amount: 39.99,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: '39,99 $ CAD (DÉMO)',
          benchmarkNote: 'Prix indicatif de démonstration inspiré du benchmark québécois.'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 8,
        imageCode: 'DB-006',
        dimensionsLabel: 'Dimensions compatibles matelas de lit d’enfant standard canadien — mesures exactes à confirmer.'
      }
    ],
    beddingMeta: {
      fibreDesignation: 'Textile dérivé du bambou (composition exacte viscose/rayonne de bambou à confirmer)',
      compositionVerified: false,
      compositionNote: 'Étiquetage bilingue et normes de sécurité applicables aux articles de puériculture à vérifier avant mise en marché.',
      seasonPositioning: 'Douceur apaisante pour le sommeil des tout-petits.',
      careInstructions: [
        'Laver avant la première utilisation à l’eau froide avec une lessive douce',
        'Séchage basse température'
      ],
      piecesIncludedByConfig: {
        'Drap-housse seul': ['1 drap-housse à élastique périmétrique intégral (vendu à l’unité)']
      },
      isBabyProduct: true,
      safeSleepNotice:
        'Sécurité du sommeil (Santé Canada) : Pour un sommeil sécuritaire, le lit de bébé doit comporter uniquement un matelas ferme recouvert d’un drap-housse bien ajusté, sans oreiller, couette, tour de lit ni peluche dans le berceau. (Note : les visuels DB-014 et DB-018 du pack conceptuel comportant une peluche dans le lit ont été écartés de la galerie produit pour respecter cette directive).'
    },
    highlights: [
      'Mis en scène dans un berceau 100 % dégagé (conforme aux directives Santé Canada)',
      'Maintien ajusté par élastique intégral',
      'Catégorie indépendante dédiée aux parents'
    ]
  },

  {
    id: 'DEMO_DB_COLLECTION_ATOSPHERES',
    brandId: 'douceur-boreale',
    categoryId: 'cat-db-ensembles',
    categorySlug: 'draps-et-ensembles',
    slug: 'nuancier-et-ambiances-douceur-boreale',
    name: 'Palette & Nuancier Textile Boréal (Aperçu Concept)',
    shortDescription: 'Exploration complète des teintes et textures de la collection : Bleu Nuit, Sauge, Ivoire, Sable, Blanc et Anthracite.',
    description:
      'Cette fiche de démonstration rassemble les différentes études chromatiques et ambiances photographiques du pack visuel Douceur Boréale (DB-002, DB-007 à DB-010, DB-012, DB-016 à DB-019, DB-021) pour permettre à la fondatrice de valider les coloris retenus lors de la commande fournisseur.',
    isDemoConcept: true,
    publicationStatus: 'PENDING_VALIDATION',
    images: [
      {
        id: 'img-db-012',
        code: 'DB-012',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-012_palette_de_draps_plies.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-012_palette_de_draps_plies.jpg',
        alt: 'Palette de draps pliés — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-db-021',
        code: 'DB-021',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-021_pile_de_draps_colores.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-021_pile_de_draps_colores.jpg',
        alt: 'Pile de draps colorés — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 323,
        nativeSourceHeight: 293,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-db-002',
        code: 'DB-002',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-002_draps_vert_sauge_sur_lit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-002_draps_vert_sauge_sur_lit.jpg',
        alt: 'Draps vert sauge sur lit — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 506,
        nativeSourceHeight: 506,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-db-009',
        code: 'DB-009',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-009_draps_bleu_nuit.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-009_draps_bleu_nuit.jpg',
        alt: 'Draps bleu nuit — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-db-019',
        code: 'DB-019',
        webpUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-019_draps_ivoire_a_lumiere_douce.webp',
        fallbackJpgUrl: '/images/douceur-boreale/Draps_et_ensembles/DB-019_draps_ivoire_a_lumiere_douce.jpg',
        alt: 'Draps ivoire à lumière douce — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 392,
        nativeSourceHeight: 229,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_DB_NUANCIER_STD',
        productId: 'DEMO_DB_COLLECTION_ATOSPHERES',
        sku: 'DEMO-DB-NUANCIER',
        title: 'Sélection de teintes · Validation catalogue',
        options: {
          taille: 'Queen',
          couleur: 'Ivoire Coton',
          colorHex: '#F2EDE4',
          configuration: 'Ensemble de draps'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'pending_supplier',
        stockQuantity: null,
        imageCode: 'DB-012'
      }
    ],
    beddingMeta: {
      fibreDesignation: 'Échantillonnage de teintes — textile dérivé du bambou',
      compositionVerified: false,
      compositionNote: 'Piste visuelle pour sélection des coloris de lancement.',
      seasonPositioning: 'Collection quatre saisons',
      careInstructions: ['À définir selon le lot retenu'],
      piecesIncludedByConfig: {
        'Ensemble de draps': ['Nuancier de validation']
      },
      isBabyProduct: false
    },
    highlights: [
      'Regroupe les planches d’exploration chromatique du pack visuel',
      'Permet de comparer les ambiances studio et lumière naturelle'
    ]
  },

  // =========================================================================
  // SAVEURS LUMIÈRE — ÉPICERIE AFRICAINE & VIVRIERS
  // =========================================================================
  {
    id: 'DEMO_SL_GARI_MANIOC',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-farines',
    categorySlug: 'farines-et-cereales',
    slug: 'gari-semoule-et-farine-de-manioc',
    name: 'Gari & Farine de Manioc (Piste Catégorie)',
    shortDescription: 'Semoule de manioc fermentée et torréfiée (gari blanc ou jaune) et farine de manioc fine pour accompagnements traditionnels.',
    description:
      'Incontournable des tables d’Afrique de l’Ouest et d’Afrique centrale, le gari se déguste aussi bien en accompagnement salé (eba, pinon), saupoudré sur des haricots, ou simplement réhydraté. Cette fiche de démonstration présente les visuels conceptuels de la catégorie Farines & céréales en attente du référencement fournisseur définitif.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-001',
        code: 'SL-001',
        webpUrl: '/images/saveurs-lumiere/Farines_cereales/SL-001_gari_et_racine_de_manioc.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Farines_cereales/SL-001_gari_et_racine_de_manioc.jpg',
        alt: 'Gari en bol de bois et racines de manioc fraîches — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 459,
        nativeSourceHeight: 248,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-013',
        code: 'SL-013',
        webpUrl: '/images/saveurs-lumiere/Farines_cereales/SL-013_gari_en_bol_et_manioc.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Farines_cereales/SL-013_gari_en_bol_et_manioc.jpg',
        alt: 'Semoule de manioc en bol — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-024',
        code: 'SL-024',
        webpUrl: '/images/saveurs-lumiere/Farines_cereales/SL-024_farine_de_manioc_blanche.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Farines_cereales/SL-024_farine_de_manioc_blanche.jpg',
        alt: 'Farine de manioc blanche — Packaging conceptuel à remplacer',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 293,
        nativeSourceHeight: 239,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        remark: 'Packaging conceptuel à remplacer par la photo du vrai sachet fournisseur.'
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_GARI_1KG',
        productId: 'DEMO_SL_GARI_MANIOC',
        sku: 'DEMO-SL-FAR-001',
        title: 'Gari fin · Format indicatif 1 kg (DÉMO)',
        options: {
          format: 'Format 1 kg (à confirmer)'
        },
        price: {
          amount: 6.5,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: '6,50 $ CAD (DÉMO)',
          benchmarkNote: 'Prix indicatif de démonstration basé sur le benchmark québécois — à confirmer.'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 15,
        imageCode: 'SL-001'
      },
      {
        id: 'DEMO_VAR_SL_FARINE_MANIOC',
        productId: 'DEMO_SL_GARI_MANIOC',
        sku: 'DEMO-SL-FAR-024',
        title: 'Farine de manioc blanche · Format à confirmer',
        options: {
          format: 'Sachet (poids net à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'pending_supplier',
        stockQuantity: null,
        imageCode: 'SL-024'
      }
    ],
    groceryMeta: {
      family: 'Farines & céréales',
      ingredientsLabel: 'Manioc (liste exacte des ingrédients à confirmer selon l’emballage officiel du fournisseur)',
      allergensLabel: 'Déclaration d’allergènes et mentions de traces éventuelles à confirmer par lot (conformité ACIA)',
      netWeightLabel: 'Poids net à confirmer selon conditionnement fournisseur',
      originVerified: false,
      originLabel: 'Pays d’origine et fournisseur à confirmer avant mise en vente',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Étiquetage nutritionnel et liste d’ingrédients bilingues (français / anglais) requis pour la vente au Québec/Canada.'
    },
    highlights: [
      'Texture croquante et dorée traditionnelle',
      'Idéal pour eba, accompagnements ou préparations sucrées-salées',
      'Conditionnement réel et origine vérifiée à intégrer'
    ]
  },

  {
    id: 'DEMO_SL_HUILE_PALME_ROUGE',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-huiles',
    categorySlug: 'huiles-et-condiments',
    slug: 'huile-de-palme-rouge-traditionnelle',
    name: 'Huile de Palme Rouge (Piste Catégorie)',
    shortDescription: 'Huile culinaire traditionnelle non raffinée, riche en couleur ambrée pour sauces graine, feuilles, gombo et haricots.',
    description:
      'Pilier aromatique et visuel de nombreuses cuisines africaines, l’huile de palme rouge apporte sa couleur solaire et sa rondeur aux plats mijotés. Les bouteilles affichées ci-dessous sont des visuels conceptuels de maquette qui seront remplacés par les références réellement importées et conformes aux normes ACIA.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-016',
        code: 'SL-016',
        webpUrl: '/images/saveurs-lumiere/Huiles_condiments/SL-016_huile_de_palme_en_bouteille.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Huiles_condiments/SL-016_huile_de_palme_en_bouteille.jpg',
        alt: 'Huile de palme rouge en bouteille — Packaging conceptuel à remplacer',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        remark: 'Packaging conceptuel à remplacer'
      },
      {
        id: 'img-sl-022',
        code: 'SL-022',
        webpUrl: '/images/saveurs-lumiere/Huiles_condiments/SL-022_huile_de_palme_rouge_alternative.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Huiles_condiments/SL-022_huile_de_palme_rouge_alternative.jpg',
        alt: 'Huile de palme rouge présentation alternative — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 297,
        nativeSourceHeight: 239,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        remark: 'Packaging conceptuel à remplacer'
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_HUILE_1L',
        productId: 'DEMO_SL_HUILE_PALME_ROUGE',
        sku: 'DEMO-SL-HUI-016',
        title: 'Bouteille format indicatif 1 L (DÉMO)',
        options: {
          format: '1 L (format indicatif)'
        },
        price: {
          amount: 10.0,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: '10,00 $ CAD (DÉMO)',
          benchmarkNote: 'Prix de démonstration issu du benchmark (8,99 $ à 13,49 $ CAD au Québec) — à confirmer.'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 12,
        imageCode: 'SL-016'
      }
    ],
    groceryMeta: {
      family: 'Huiles & condiments',
      ingredientsLabel: 'Huile de palme rouge (composition exacte à confirmer sur étiquette fournisseur)',
      allergensLabel: 'À confirmer selon conditionnement',
      netWeightLabel: 'Volume net à confirmer (ex. 1 L)',
      originVerified: false,
      originLabel: 'Origine et marque fournisseur à confirmer',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Tableau de la valeur nutritive et mentions obligatoires Canada à valider.'
    },
    highlights: [
      'Couleur rubis naturelle et arôme authentique',
      'Indispensable pour sauces traditionnelles et plats mijotés'
    ]
  },

  {
    id: 'DEMO_SL_EPICES_PIMENTS',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-epices',
    categorySlug: 'epices-et-aromates',
    slug: 'piments-rouges-seches-et-epices-du-terroir',
    name: 'Piments Rouges Séchés & Épices de Cuisine',
    shortDescription: 'Sélection d’épices en grains ou moulues et piments rouges séchés entiers pour relever grillades, bouillons et marinades.',
    description:
      'Du piquant franc des piments rouges séchés à la chaleur aromatique des épices entières ou moulues, cette catégorie rassemble les indispensables qui signent le goût des plats familiaux. Les visuels ci-dessous illustrent la fraîcheur et la richesse chromatique recherchées pour la sélection Saveurs Lumière.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-019',
        code: 'SL-019',
        webpUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-019_assortiment_epices_en_bols.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-019_assortiment_epices_en_bols.jpg',
        alt: 'Assortiment d’épices africaines en bols de bois — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-018',
        code: 'SL-018',
        webpUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-018_piments_rouges_seches.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-018_piments_rouges_seches.jpg',
        alt: 'Piments rouges séchés entiers — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-027',
        code: 'SL-027',
        webpUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-027_piments_et_epices_traditionnelles.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-027_piments_et_epices_traditionnelles.jpg',
        alt: 'Piments et épices traditionnelles — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 296,
        nativeSourceHeight: 241,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_PIMENTS_150G',
        productId: 'DEMO_SL_EPICES_PIMENTS',
        sku: 'DEMO-SL-EPI-018',
        title: 'Piments rouges séchés · Sachet indicatif 150 g (DÉMO)',
        options: {
          format: '150 g (indicatif)'
        },
        price: {
          amount: 7.0,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: '7,00 $ CAD (DÉMO)',
          benchmarkNote: 'Tarif indicatif de démonstration — à confirmer selon l’épice et le poids réel.'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 20,
        imageCode: 'SL-018'
      },
      {
        id: 'DEMO_VAR_SL_ASSORT_EPICES',
        productId: 'DEMO_SL_EPICES_PIMENTS',
        sku: 'DEMO-SL-EPI-019',
        title: 'Épices moulues / en grains · Référence à confirmer',
        options: {
          format: 'Format à confirmer'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'pending_supplier',
        stockQuantity: null,
        imageCode: 'SL-019'
      }
    ],
    groceryMeta: {
      family: 'Épices & aromates',
      ingredientsLabel: 'Épices ou piments séchés à 100 % (dénomination botanique et liste exacte à confirmer par référence)',
      allergensLabel: 'À vérifier selon l’atelier de conditionnement (moutarde, sésame, arachides, etc.)',
      netWeightLabel: 'Poids net à confirmer',
      originVerified: false,
      originLabel: 'Origine géographique précise à confirmer par lot',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Étiquetage conforme aux exigences canadiennes à valider.'
    },
    highlights: [
      'Sélection d’aromates entiers et moulus',
      'Conservation à l’abri de la lumière et de l’humidité'
    ]
  },

  {
    id: 'DEMO_SL_BISSAP_HIBISCUS',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-epices',
    categorySlug: 'epices-et-aromates',
    slug: 'fleurs-de-bissap-hibiscus-sechees',
    name: 'Fleurs de Bissap Séchées (Hibiscus)',
    shortDescription: 'Calices d’hibiscus séchés pour préparer le jus de bissap maison, infusions glacées ou chaudes.',
    description:
      'Apprécié à travers tout le continent et dans la diaspora pour sa robe pourpre profonde et ses notes acidulées rafraîchissantes, le bissap se prépare en infusion avec une touche de menthe, de fleur d’oranger ou de gingembre.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-030',
        code: 'SL-030',
        webpUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-030_bissap_et_boisson_rouge.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Epices_et_aromates/SL-030_bissap_et_boisson_rouge.jpg',
        alt: 'Fleurs de bissap séchées et carafe de boisson rouge — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 292,
        nativeSourceHeight: 241,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_BISSAP_SACHET',
        productId: 'DEMO_SL_BISSAP_HIBISCUS',
        sku: 'DEMO-SL-EPI-030',
        title: 'Fleurs séchées · Format à confirmer',
        options: {
          format: 'Sachet (poids à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 10,
        imageCode: 'SL-030'
      }
    ],
    groceryMeta: {
      family: 'Épices & aromates',
      ingredientsLabel: 'Fleurs d’hibiscus sabdariffa séchées (à confirmer selon fournisseur)',
      allergensLabel: 'Aucun allergène majeur intrinsèque — traces éventuelles à vérifier sur emballage',
      netWeightLabel: 'À confirmer',
      originVerified: false,
      originLabel: 'Origine à confirmer avec le fournisseur',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Mentions bilingues requises.'
    },
    highlights: [
      'Infusion traditionnelle chaude ou glacée',
      'Couleur rubis intense'
    ]
  },

  {
    id: 'DEMO_SL_HARICOTS_CORNILLE',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-graines',
    categorySlug: 'graines-et-legumineuses',
    slug: 'haricots-cornille-rouges-et-blancs',
    name: 'Haricots Cornille (Niébé), Blancs & Rouges',
    shortDescription: 'Légumineuses sèches essentielles pour les plats familiaux, ragoûts, waakye et accompagnements riches en protéines végétales.',
    description:
      'Qu’il s’agisse du haricot cornille (niébé à œil noir), des haricots rouges ou blancs, les légumineuses occupent une place centrale dans la cuisine quotidienne. Cette fiche présente les visuels conceptuels SL-031 et SL-015 pour structurer le rayon Graines & légumineuses.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-031',
        code: 'SL-031',
        webpUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-031_haricots_cornille_et_rouges.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-031_haricots_cornille_et_rouges.jpg',
        alt: 'Haricots cornille et haricots rouges en bols — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 241,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-015',
        code: 'SL-015',
        webpUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-015_haricots_blancs.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-015_haricots_blancs.jpg',
        alt: 'Haricots blancs — Packaging conceptuel à remplacer',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 301,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        remark: 'Packaging conceptuel à remplacer'
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_CORNILLE',
        productId: 'DEMO_SL_HARICOTS_CORNILLE',
        sku: 'DEMO-SL-LEG-031',
        title: 'Haricots cornille & rouges · Format à confirmer',
        options: {
          format: 'Sachet sec (poids à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 14,
        imageCode: 'SL-031'
      }
    ],
    groceryMeta: {
      family: 'Graines & légumineuses',
      ingredientsLabel: 'Haricots secs (variété exacte à préciser sur chaque fiche finale)',
      allergensLabel: 'Vérifier mentions de conditionnement',
      netWeightLabel: 'À confirmer',
      originVerified: false,
      originLabel: 'Origine à confirmer',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Étiquetage bilingue réglementaire.'
    },
    highlights: [
      'Base nourrissante pour plats mijotés et purées de haricots',
      'Longue conservation au sec'
    ]
  },

  {
    id: 'DEMO_SL_GRAINES_EGUSI',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-graines',
    categorySlug: 'graines-et-legumineuses',
    slug: 'graines-de-courge-egusi-pistaches-africaines',
    name: 'Graines d’Egusi (Courge / Pistache Africaine)',
    shortDescription: 'Graines de courge décortiquées pour la préparation de la célèbre sauce egusi / sauce pistache.',
    description:
      'Une fois moulues, les graines d’egusi épaississent et enrichissent les sauces d’une saveur douce de noisette, parfaites avec les feuilles vertes, le poisson fumé et le fufu ou l’igname pilée.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-025',
        code: 'SL-025',
        webpUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-025_graines_egusi.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Legumineuses_graines/SL-025_graines_egusi.jpg',
        alt: 'Graines egusi — Packaging conceptuel à remplacer',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 291,
        nativeSourceHeight: 239,
        isNativeHiRes: false,
        isIllustrativeDemo: true,
        remark: 'Packaging conceptuel à remplacer'
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_EGUSI_STD',
        productId: 'DEMO_SL_GRAINES_EGUSI',
        sku: 'DEMO-SL-LEG-025',
        title: 'Graines entières ou moulues · Format à confirmer',
        options: {
          format: 'Format à confirmer'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'pending_supplier',
        stockQuantity: null,
        imageCode: 'SL-025'
      }
    ],
    groceryMeta: {
      family: 'Graines & légumineuses',
      ingredientsLabel: 'Graines de courge egusi décortiquées',
      allergensLabel: 'À vérifier (atelier manipulant arachides / fruits à coque)',
      netWeightLabel: 'À confirmer',
      originVerified: false,
      originLabel: 'Origine à confirmer',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Étiquetage bilingue Canada.'
    },
    highlights: [
      'Ingrédient phare de la sauce egusi / pistache',
      'Disponible entier ou moulu selon arrivage final'
    ]
  },

  {
    id: 'DEMO_SL_POISSONS_ET_CREVETTES_SECHES',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-seches',
    categorySlug: 'produits-seches',
    slug: 'poissons-fumes-et-crevettes-sechees',
    name: 'Poissons Fumés & Crevettes Séchées (Piste Catégorie)',
    shortDescription: 'Produits de la mer séchés et fumés apportant une profondeur umami authentique aux sauces et soupes traditionnelles.',
    description:
      'Les crevettes séchées (entières ou moulues) et le poisson fumé constituent la signature aromatique de nombreux plats mijotés. Toute importation et commercialisation au Québec fera l’objet d’une vérification stricte des exigences de l’ACIA et du MAPAQ.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-004',
        code: 'SL-004',
        webpUrl: '/images/saveurs-lumiere/Produits_seches/SL-004_crevettes_sechees_en_bol.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Produits_seches/SL-004_crevettes_sechees_en_bol.jpg',
        alt: 'Crevettes séchées en bol — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 300,
        nativeSourceHeight: 189,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-017',
        code: 'SL-017',
        webpUrl: '/images/saveurs-lumiere/Produits_seches/SL-017_poissons_fumes_en_panier.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Produits_seches/SL-017_poissons_fumes_en_panier.jpg',
        alt: 'Poissons fumés en panier — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-028',
        code: 'SL-028',
        webpUrl: '/images/saveurs-lumiere/Produits_seches/SL-028_crevettes_sechees_vrac.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Produits_seches/SL-028_crevettes_sechees_vrac.jpg',
        alt: 'Crevettes séchées — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 293,
        nativeSourceHeight: 241,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_CREVETTES',
        productId: 'DEMO_SL_POISSONS_ET_CREVETTES_SECHES',
        sku: 'DEMO-SL-SEC-004',
        title: 'Crevettes séchées · Format à confirmer',
        options: {
          format: 'Sachet scellé (poids à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 8,
        imageCode: 'SL-004'
      },
      {
        id: 'DEMO_VAR_SL_POISSON_FUME',
        productId: 'DEMO_SL_POISSONS_ET_CREVETTES_SECHES',
        sku: 'DEMO-SL-SEC-017',
        title: 'Poisson fumé séché · Espèce et format à confirmer',
        options: {
          format: 'Conditionnement sous vide (à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'pending_supplier',
        stockQuantity: null,
        imageCode: 'SL-017'
      }
    ],
    groceryMeta: {
      family: 'Produits séchés',
      ingredientsLabel: 'Crevettes séchées ou poisson fumé (espèce exacte à déclarer obligatoirement)',
      allergensLabel: 'ALLERGÈNES MAJEURS : Crustacés / Poissons (déclaration obligatoire sur l’étiquette et la fiche finale)',
      netWeightLabel: 'À confirmer',
      originVerified: false,
      originLabel: 'Importateur agréé ACIA et pays d’origine à confirmer',
      storageCondition: 'À confirmer',
      bilingualLabellingNote: 'Exigences strictes ACIA / MAPAQ pour les produits de la mer séchés et fumés.'
    },
    highlights: [
      'Déclaration claire des allergènes (Crustacés / Poissons)',
      'Conditionnement hermétique pour préserver les arômes'
    ]
  },

  {
    id: 'DEMO_SL_BANANES_PLANTAIN',
    brandId: 'saveurs-lumiere',
    categoryId: 'cat-sl-vivriers',
    categorySlug: 'produits-vivriers',
    slug: 'bananes-plantain-et-vivriers-frais',
    name: 'Bananes Plantain Vertes & Mûres (Piste Vivriers)',
    shortDescription: 'Bananes plantain pour alloco doré, chips croustillantes, foutou ou accompagnements bouillis.',
    description:
      'Qu’elle soit choisie verte pour des chips salées ou un foutou consistant, ou bien jaune et tachetée pour un alloco fondant et caramélisé, la banane plantain est au cœur de la convivialité culinaire. La commercialisation de produits frais dépendra des zones de livraison locales ou de retrait définies au Québec.',
    isDemoConcept: true,
    publicationStatus: 'DEMO_CONCEPT',
    images: [
      {
        id: 'img-sl-021',
        code: 'SL-021',
        webpUrl: '/images/saveurs-lumiere/Produits_vivriers/SL-021_bananes_plantain_et_rondelles.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Produits_vivriers/SL-021_bananes_plantain_et_rondelles.jpg',
        alt: 'Bananes plantain et rondelles fraîches — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 302,
        nativeSourceHeight: 250,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      },
      {
        id: 'img-sl-029',
        code: 'SL-029',
        webpUrl: '/images/saveurs-lumiere/Produits_vivriers/SL-029_bananes_plantain_jaunes_et_vertes.webp',
        fallbackJpgUrl: '/images/saveurs-lumiere/Produits_vivriers/SL-029_bananes_plantain_jaunes_et_vertes.jpg',
        alt: 'Régime de bananes plantain jaunes et vertes — Visuel d’illustration',
        width: 1000,
        height: 1000,
        nativeSourceWidth: 296,
        nativeSourceHeight: 241,
        isNativeHiRes: false,
        isIllustrativeDemo: true
      }
    ],
    variants: [
      {
        id: 'DEMO_VAR_SL_PLANTAIN_LOT',
        productId: 'DEMO_SL_BANANES_PLANTAIN',
        sku: 'DEMO-SL-VIV-021',
        title: 'Lot de bananes plantain · Zone locale à confirmer',
        options: {
          format: 'Vente au poids ou au lot (à confirmer)'
        },
        price: {
          amount: null,
          currency: 'CAD',
          isDemoBenchmark: true,
          formattedLabel: 'Prix à confirmer'
        },
        inventoryStatus: 'demo_available',
        stockQuantity: 10,
        imageCode: 'SL-021'
      }
    ],
    groceryMeta: {
      family: 'Produits vivriers',
      ingredientsLabel: 'Bananes plantain fraîches',
      allergensLabel: 'Aucun allergène majeur',
      netWeightLabel: 'Vendu au poids — à confirmer',
      originVerified: false,
      originLabel: 'Provenance selon arrivage grossiste à confirmer',
      storageCondition: 'Sec / Température ambiante',
      bilingualLabellingNote: 'Règle de disponibilité distincte pour les produits vivriers frais selon la zone de livraison au Québec.'
    },
    highlights: [
      'Disponibilité adaptée aux zones de livraison locale / retrait',
      'Idéal pour alloco, chips de plantain ou foutou'
    ]
  }
]
