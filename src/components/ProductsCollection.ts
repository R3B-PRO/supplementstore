export interface CollectionProduct {
  id: string;
  name: string;
  category: string;
  flavor: string;
  type: string;
  goal: string;
  price: number;
  badge?: string;
  collabLogo?: string;
  image: string;
  tags: string[];
}

export interface CollectionFilterState {
  activeTag: string;
  types: string[];
  categories: string[];
  goals: string[];
  priceRanges: string[];
  subscribeAndSave: boolean;
  sortBy: string;
  isSortDropdownOpen: boolean;
  isFilterDrawerOpen: boolean;
  mobileColumns?: 1 | 2;
}

export const defaultFilterState: CollectionFilterState = {
  activeTag: 'ALL',
  types: [],
  categories: [],
  goals: [],
  priceRanges: [],
  subscribeAndSave: false,
  sortBy: 'featured',
  isSortDropdownOpen: false,
  isFilterDrawerOpen: false,
  mobileColumns: 2
};

export const FILTER_TYPES = [
  'SUPPLEMENTS',
  'BUNDLES',
  'SAMPLES'
];

export const FILTER_CATEGORIES = [
  'PROTEIN',
  'ENERGY',
  'PRE-WORKOUT',
  'INTRA-WORKOUT / AMINOS',
  'WEIGHT MANAGEMENT',
  'WELLNESS',
  'CREATINE'
];

export const FILTER_PRICE_RANGES = [
  { id: 'under-5000', label: 'UNDER 5,000 DA' },
  { id: '5000-10000', label: '5,000 DA - 10,000 DA' },
  { id: '10000-18000', label: '10,000 DA - 18,000 DA' },
  { id: 'over-18000', label: 'OVER 18,000 DA' }
];

export const SORT_OPTIONS = [
  { id: 'featured', label: 'FEATURED' },
  { id: 'relevant', label: 'MOST RELEVANT' },
  { id: 'bestselling', label: 'BEST SELLING' },
  { id: 'title-asc', label: 'ALPHABETICALLY, A-Z' },
  { id: 'title-desc', label: 'ALPHABETICALLY, Z-A' },
  { id: 'price-asc', label: 'PRICE, LOW TO HIGH' },
  { id: 'price-desc', label: 'PRICE, HIGH TO LOW' }
];

export const COLLECTION_PRODUCTS: CollectionProduct[] = [
  {
    "id": "adem-creatine-on-634g",
    "name": "OPTIMUM NUTRITION® CRÉATINE 634G",
    "category": "CREATINE",
    "flavor": "UNFLAVORED • 114 SERVINGS",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 9500,
    "badge": "BESTSELLER",
    "collabLogo": "ON® 100% PURE",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794409036229-f71eee2e-8554-4d75-91ec-a651c500a5fe.webp",
    "tags": ["ALL", "CREATINE", "POST-WORKOUT", "STIM-FREE", "VEGAN"]
  },
  {
    "id": "adem-iso-whey-zero-dubai",
    "name": "BIOTECHUSA® ISO WHEY ZERO 908G",
    "category": "PROTEIN",
    "flavor": "DUBAI CHOCOLATE STYLE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 17500,
    "badge": "LIMITED EDITION",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791897584487-a10b3fbf-344b-47fa-bc6f-723e8f6a35dd.webp",
    "tags": ["ALL", "PROTEIN", "POST-WORKOUT", "GLUTEN-FREE"]
  },
  {
    "id": "adem-100-pure-whey-matcha",
    "name": "BIOTECHUSA® 100% PURE WHEY 900G",
    "category": "PROTEIN",
    "flavor": "STRAWBERRY-MATCHA LATTE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 14000,
    "badge": "NEW FLAVOR",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791926410612-a8fcc6c1-7070-47af-b941-90a387ce559f.webp",
    "tags": ["ALL", "PROTEIN", "POST-WORKOUT", "GLUTEN-FREE"]
  },
  {
    "id": "adem-bodyfuel-isolate-18kg",
    "name": "BODYFUEL® PROTEIN ISOLATE 1.8KG",
    "category": "PROTEIN",
    "flavor": "PURE HYDROLYZED ISOLATE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 28000,
    "badge": "PRO GRADE",
    "collabLogo": "BODYFUEL®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1792270454813-e7a285b2-f5a5-4c86-84da-a362648a586a.webp",
    "tags": ["ALL", "PROTEIN", "POST-WORKOUT", "GLUTEN-FREE"]
  },
  {
    "id": "adem-whey-shake-1kg",
    "name": "BIOTECHUSA® WHEY SHAKE 1KG",
    "category": "PROTEIN",
    "flavor": "GOURMET CHOCOLATE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 13500,
    "badge": "POPULAR",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791926671762-d035d083-756d-4f4f-8014-9e5c95421ebc.webp",
    "tags": ["ALL", "PROTEIN", "POST-WORKOUT", "GLUTEN-FREE"]
  },
  {
    "id": "adem-whey-vitobest-18kg",
    "name": "VITOBEST® WHEY PROTÉINE 1.8KG",
    "category": "PROTEIN",
    "flavor": "FRAISE SAUVAGE (STRAWBERRY)",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 24000,
    "badge": "PRO FORMULA",
    "collabLogo": "VITOBEST®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790867975798-Pot-de-whey-chocolat-1,8-kg.webp",
    "tags": ["ALL", "PROTEIN", "GLUTEN-FREE"]
  },
  {
    "id": "adem-whey-matrix-vitobest-25kg",
    "name": "VITOBEST® WHEY MATRIX 50/50 2.5KG",
    "category": "PROTEIN",
    "flavor": "TRIPLE CHOCOLATE FUSION",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 22000,
    "badge": "SPECIAL VALUE",
    "collabLogo": "VITOBEST®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790867834836-Pot-de-complÃ©ment-alimentaire-WHEY-Matrix-50_50.webp",
    "tags": ["ALL", "PROTEIN"]
  },
  {
    "id": "adem-creapure-nutriforce-1kg",
    "name": "NUTRIFORCE® CREAPURE 1KG",
    "category": "CREATINE",
    "flavor": "100% GERMAN CREAPURE® POWDER",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 13500,
    "badge": "CREAPURE® GOLD",
    "collabLogo": "NUTRIFORCE®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1793297932868-6867b56a-1dbf-4b59-b13d-c735e7cfc10b.webp",
    "tags": ["ALL", "CREATINE", "POST-WORKOUT", "VEGAN"]
  },
  {
    "id": "adem-creatine-black-neo-500g",
    "name": "NEO PRO LINE® CRÉATINE BLACK 500G",
    "category": "CREATINE",
    "flavor": "PURE MICRONIZED CREATINE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 6500,
    "badge": "BEST VALUE",
    "collabLogo": "NEO LABS®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790939168353-Pot-de-crÃ©atine-NEO-LABS-noir-et-vert-nÃ©on.webp",
    "tags": ["ALL", "CREATINE", "VEGAN"]
  },
  {
    "id": "adem-creatine-phospho-vitobest-300g",
    "name": "VITOBEST® CRÉATINE + PHOSPHO 300G",
    "category": "CREATINE",
    "flavor": "ADVANCED PHOSPHATE COMPLEX",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 5500,
    "badge": "POWER STACK",
    "collabLogo": "VITOBEST®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790874236236-Pot-de-crÃ©atine-VitOBest-rouge-et-blanc.webp",
    "tags": ["ALL", "CREATINE", "ENERGY"]
  },
  {
    "id": "adem-creatine-hmb-applied",
    "name": "APPLIED NUTRITION® CREATINE + HMB 300G",
    "category": "CREATINE",
    "flavor": "ANABOLIC RECOVERY MATRIX",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 7500,
    "badge": "ANABOLIC",
    "collabLogo": "APPLIED NUTRITION®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791837424859-9ae5fc10-b1d6-44ea-8314-cf2a9aa7d025.webp",
    "tags": ["ALL", "CREATINE", "PROTEIN"]
  },
  {
    "id": "adem-creatine-mg-vitobest-300g",
    "name": "VITOBEST® CRÉATINE + MAGNÉSIUM 300G",
    "category": "CREATINE",
    "flavor": "CITRATE BUFFERED CREATINE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 5000,
    "badge": "ZERO CRAMPS",
    "collabLogo": "VITOBEST®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790939109033-Pot-de-crÃ©atine-VitOBest-rouge-et-noir.webp",
    "tags": ["ALL", "CREATINE", "WELLNESS"]
  },
  {
    "id": "adem-legend-preworkout",
    "name": "ADEM LEGEND® PRE-WORKOUT 380G",
    "category": "PRE-WORKOUT",
    "flavor": "SOUR STRIPS® APPLEBERRY",
    "type": "SUPPLEMENTS",
    "goal": "ENERGY",
    "price": 4800,
    "badge": "LIMITED TIME ONLY",
    "collabLogo": "SOUR STRIPS®",
    "image": "/images/product-legend.svg",
    "tags": ["ALL", "PRE-WORKOUT", "ENERGY", "VEGAN"]
  },
  {
    "id": "adem-citrulline-malate-biotech",
    "name": "BIOTECHUSA® CITRULLINE MALATE 300G",
    "category": "PRE-WORKOUT",
    "flavor": "100% PURE 2:1 CITRULLINE MALATE",
    "type": "SUPPLEMENTS",
    "goal": "ENERGY",
    "price": 7500,
    "badge": "MAX PUMP",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791564941887-02cf2c70-8512-4592-91a3-62783228c5ea.webp",
    "tags": ["ALL", "PRE-WORKOUT", "ENERGY", "VEGAN"]
  },
  {
    "id": "adem-eaa-golden-body-800g",
    "name": "GOLDEN BODY® EAA+ 800G",
    "category": "INTRA-WORKOUT / AMINOS",
    "flavor": "SOUR GREEN APPLE",
    "type": "SUPPLEMENTS",
    "goal": "ENERGY",
    "price": 6900,
    "badge": "FULL SPECTRUM",
    "collabLogo": "GOLDEN BODY®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791837462655-e9bdd0ce-6fa7-4ce8-a1c9-49908465b511.webp",
    "tags": ["ALL", "INTRA-WORKOUT / AMINOS", "PRE-WORKOUT", "VEGAN"]
  },
  {
    "id": "adem-mass-gainer-neo-15kg",
    "name": "NEO LABS® MASS GAINER 1.5KG",
    "category": "PROTEIN",
    "flavor": "VANILLE GOURMANDE",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 6500,
    "badge": "MASS DROPS",
    "collabLogo": "NEO LABS®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790939223709-Pot-de-mass-gainer-NEO-LABS-jaune-et-vert.webp",
    "tags": ["ALL", "PROTEIN"]
  },
  {
    "id": "adem-mass-gainer-neo-3kg",
    "name": "NEO LABS® MASS GAINER 3KG",
    "category": "PROTEIN",
    "flavor": "CHOCOLAT INTENSE XXL",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 9500,
    "badge": "BULK KING",
    "collabLogo": "NEO LABS®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1790868129037-Pot-de-mass-gainer-NEO-LABS-vert-et-jaune-nÃ©on.webp",
    "tags": ["ALL", "PROTEIN"]
  },
  {
    "id": "adem-gold-sauvage-3kg",
    "name": "GOLDEN BODY® GOLD SAUVAGE 3KG",
    "category": "PROTEIN",
    "flavor": "CARAMEL BEURRE SALÉ",
    "type": "SUPPLEMENTS",
    "goal": "BUILD MUSCLE",
    "price": 10500,
    "badge": "EXTREME MASS",
    "collabLogo": "GOLDEN BODY®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791565150968-3e5f483c-6878-4ea7-8b02-6014fa2db194.webp",
    "tags": ["ALL", "PROTEIN"]
  },
  {
    "id": "adem-pack-mycreatine-mass-gainer",
    "name": "ADEM® PACK MYCREATINE + GAINER NEO",
    "category": "BUNDLES",
    "flavor": "MASS GAINER 3KG + CREATINE",
    "type": "BUNDLES",
    "goal": "BUILD MUSCLE",
    "price": 8600,
    "badge": "SAVE 15%",
    "collabLogo": "ADEM BUNDLES™",
    "image": "/images/bundles/bundle1.webp",
    "tags": ["ALL", "BUNDLES", "CREATINE", "PROTEIN"]
  },
  {
    "id": "adem-pack-bulk-triple-stack",
    "name": "ADEM® PACK GAINER + CREATINE + RICE",
    "category": "BUNDLES",
    "flavor": "GAINER 3KG + NUTRIFORCE + RICE",
    "type": "BUNDLES",
    "goal": "BUILD MUSCLE",
    "price": 12500,
    "badge": "3-IN-1 STACK",
    "collabLogo": "ADEM BUNDLES™",
    "image": "/images/bundles/bundle2.webp",
    "tags": ["ALL", "BUNDLES", "CREATINE"]
  },
  {
    "id": "adem-pack-creatine-whey-vitobest",
    "name": "ADEM® PACK CRÉATINE + WHEY VITOBEST",
    "category": "BUNDLES",
    "flavor": "WHEY CFM + PURE CREATINE",
    "type": "BUNDLES",
    "goal": "BUILD MUSCLE",
    "price": 18000,
    "badge": "PRO BUNDLE",
    "collabLogo": "VITOBEST® x ADEM",
    "image": "/images/bundles/bundle3.webp",
    "tags": ["ALL", "BUNDLES", "PROTEIN", "CREATINE"]
  },
  {
    "id": "adem-ashwagandha-ksm66",
    "name": "BIOTECHUSA® ASHWAGANDHA KSM-66®",
    "category": "WELLNESS",
    "flavor": "60 VEG CAPSULES",
    "type": "SUPPLEMENTS",
    "goal": "WELLNESS",
    "price": 5900,
    "badge": "KSM-66® GOLD",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794171661241-1aa129cc-09d3-435b-9bf7-942503fd73e1.webp",
    "tags": ["ALL", "WELLNESS", "VEGAN"]
  },
  {
    "id": "adem-zinc-galvanize-20mg",
    "name": "GALVANIZE® ZINC 20MG 100 TABS",
    "category": "WELLNESS",
    "flavor": "HIGH ABSORPTION GLUCONATE",
    "type": "SAMPLES",
    "goal": "WELLNESS",
    "price": 4500,
    "badge": "IMMUNITY",
    "collabLogo": "GALVANIZE®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1792435183603-623bf2d9-4b2a-4e25-8e05-efc8abb478ad.webp",
    "tags": ["ALL", "WELLNESS", "VEGAN"]
  },
  {
    "id": "adem-collagen-biotech-300g",
    "name": "BIOTECHUSA® COLLAGEN 300G",
    "category": "WELLNESS",
    "flavor": "HYDROLYZED BOVINE PEPTIDES",
    "type": "SUPPLEMENTS",
    "goal": "WELLNESS",
    "price": 8000,
    "badge": "JOINT HEALTH",
    "collabLogo": "BIOTECHUSA®",
    "image": "https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791564989410-3b7cde60-8939-4428-964a-9b84e5c79685.webp",
    "tags": ["ALL", "WELLNESS", "GLUTEN-FREE"]
  }
];

export function renderProductsCollection(state: CollectionFilterState): string {
  // 1. Filter products according to active filters
  let filtered = COLLECTION_PRODUCTS.filter(p => {
    // 1.1 Type filter (Checkboxes)
    if (state.types.length > 0) {
      if (!state.types.includes(p.type.toUpperCase())) return false;
    }
    // 1.2 Category filter (Checkboxes)
    if (state.categories.length > 0) {
      if (!state.categories.includes(p.category.toUpperCase())) return false;
    }
    // 1.3 Price range filter (Checkboxes)
    if (state.priceRanges.length > 0) {
      const matchesPrice = state.priceRanges.some(range => {
        if (range === 'under-5000') return p.price < 5000;
        if (range === '5000-10000') return p.price >= 5000 && p.price <= 10000;
        if (range === '10000-18000') return p.price > 10000 && p.price <= 18000;
        if (range === 'over-18000') return p.price > 18000;
        return true;
      });
      if (!matchesPrice) return false;
    }
    // 1.4 Tag filter
    if (state.activeTag !== 'ALL') {
      if (!p.tags.includes(state.activeTag)) return false;
    }
    return true;
  });

  // 2. Sort products according to active sortBy
  filtered = filtered.sort((a, b) => {
    switch (state.sortBy) {
      case 'bestselling':
        const aBest = a.badge?.includes('BEST') || a.badge?.includes('POPULAR') ? 1 : 0;
        const bBest = b.badge?.includes('BEST') || b.badge?.includes('POPULAR') ? 1 : 0;
        return bBest - aBest;
      case 'title-asc':
        return a.name.localeCompare(b.name);
      case 'title-desc':
        return b.name.localeCompare(a.name);
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'featured':
      case 'relevant':
      default:
        return 0;
    }
  });

  const activeSortObj = SORT_OPTIONS.find(o => o.id === state.sortBy) || SORT_OPTIONS[0];
  const hasActiveFilters = state.types.length > 0 || state.categories.length > 0 || state.priceRanges.length > 0 || state.activeTag !== 'ALL';

  return `
    <section id="collection-page" class="w-full bg-white text-black pt-32 sm:pt-36 pb-24 select-none min-h-screen">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- ============================================== -->
        <!-- 1. Header: Page Title + Mobile Grid Switcher (Matching Ghost Mobile) -->
        <!-- ============================================== -->
        <div class="mb-5 sm:mb-10 flex items-center justify-between gap-4">
          <h1 class="font-headline font-black text-4xl xs:text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-black leading-none">
            SUPPLEMENTS
          </h1>

          <!-- Mobile Grid Layout Toggle (2-col vs 1-col matching Ghost screenshot) -->
          <div class="flex lg:hidden items-center gap-2">
            <button 
              id="mobile-grid-2col-btn" 
              class="p-1.5 transition-colors cursor-pointer ${(state.mobileColumns ?? 2) === 2 ? 'text-black' : 'text-neutral-300'}"
              aria-label="2 Columns View"
            >
              <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <rect x="2" y="2" width="7" height="7" rx="0.5"/><rect x="11" y="2" width="7" height="7" rx="0.5"/>
                <rect x="2" y="11" width="7" height="7" rx="0.5"/><rect x="11" y="11" width="7" height="7" rx="0.5"/>
              </svg>
            </button>
            <button 
              id="mobile-grid-1col-btn" 
              class="p-1.5 transition-colors cursor-pointer ${state.mobileColumns === 1 ? 'text-black' : 'text-neutral-300'}"
              aria-label="1 Column View"
            >
              <svg class="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <rect x="3" y="3" width="14" height="14" rx="0.5"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Filters + Sort Row & Subscribe Toggle (Matches Ghost Mobile Reference) -->
        <div class="lg:hidden space-y-3 mb-5">
          <div class="grid grid-cols-2 gap-2.5">
            <button 
              id="open-filters-drawer-btn" 
              class="w-full py-2.5 bg-black text-white font-headline font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
                <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
                <line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/>
                <line x1="17" y1="16" x2="23" y2="16"/>
              </svg>
              <span>FILTERS ${hasActiveFilters ? `(${state.types.length + state.categories.length + state.priceRanges.length})` : ''}</span>
            </button>

            <div class="relative" id="mobile-sort-dropdown-container">
              <button 
                id="mobile-sort-dropdown-trigger" 
                class="w-full py-2.5 px-2.5 border border-neutral-300 bg-white text-black font-headline font-black text-[11px] uppercase tracking-wider flex items-center justify-between cursor-pointer"
              >
                <span class="flex items-center gap-1.5 truncate">
                  <svg class="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/>
                  </svg>
                  <span class="truncate">SORT: ${activeSortObj.label}</span>
                </span>
                <svg class="w-3 h-3 flex-shrink-0 transition-transform ${state.isSortDropdownOpen ? 'rotate-180' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="m6 9 6 6 6-6"/>
                </svg>
              </button>
              ${state.isSortDropdownOpen ? `
                <div class="absolute right-0 top-full mt-1 w-52 bg-white border-2 border-black shadow-2xl z-40 py-1 font-condensed font-black text-xs uppercase tracking-wider divide-y divide-neutral-100">
                  ${SORT_OPTIONS.map(opt => `
                    <button 
                      class="sort-option-btn w-full px-3.5 py-2.5 text-left flex items-center justify-between hover:bg-neutral-100 transition-colors cursor-pointer ${state.sortBy === opt.id ? 'bg-neutral-50 font-black text-black' : 'text-neutral-600'}"
                      data-sort="${opt.id}"
                    >
                      <span>${opt.label}</span>
                      ${state.sortBy === opt.id ? '<span class="text-xs">✔</span>' : ''}
                    </button>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        <!-- ============================================== -->
        <!-- 2. Main Layout: Left Sidebar + Right Products Grid -->
        <!-- ============================================== -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          <!-- ============================================== -->
          <!-- LEFT SIDEBAR FILTERS (Matches Ghost Screenshot 1:1) -->
          <!-- ============================================== -->
          <aside class="hidden lg:block lg:col-span-3 xl:col-span-3 border-r border-neutral-100 pr-6">

            <!-- Desktop Sticky Sidebar -->
            <div class="hidden lg:block space-y-6">
              
              <!-- Sidebar Header -->
              <div class="flex items-center justify-between pb-3 border-b border-neutral-200">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/>
                    <line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/>
                    <line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/>
                    <line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/>
                    <line x1="17" y1="16" x2="23" y2="16"/>
                  </svg>
                  <h2 class="font-headline font-black text-sm tracking-widest uppercase text-black">
                    FILTERS
                  </h2>
                </div>

                ${hasActiveFilters ? `
                  <button id="sidebar-clear-all-btn" class="text-[10px] font-condensed font-bold uppercase tracking-wider text-neutral-500 hover:text-black underline cursor-pointer">
                    CLEAR ALL
                  </button>
                ` : ''}
              </div>

              <!-- FILTER GROUP 1: TYPE (Matching Screenshot) -->
              <div class="space-y-3 pb-5 border-b border-neutral-200/80">
                <h3 class="font-headline font-black text-xs tracking-wider uppercase text-black">
                  TYPE
                </h3>
                <div class="space-y-2">
                  ${FILTER_TYPES.map(t => {
                    const isChecked = state.types.includes(t);
                    return `
                      <label class="flex items-center gap-2.5 text-xs font-condensed tracking-wider uppercase cursor-pointer hover:text-black select-none ${isChecked ? 'font-black text-black' : 'font-bold text-neutral-700'}">
                        <input 
                          type="checkbox" 
                          class="filter-checkbox-type form-checkbox w-4 h-4 rounded-none border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                          value="${t}"
                          ${isChecked ? 'checked' : ''}
                        />
                        <span>${t}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- FILTER GROUP 2: CATEGORY (Matching Screenshot) -->
              <div class="space-y-3 pb-5 border-b border-neutral-200/80">
                <h3 class="font-headline font-black text-xs tracking-wider uppercase text-black">
                  CATEGORY
                </h3>
                <div class="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                  ${FILTER_CATEGORIES.map(cat => {
                    const isChecked = state.categories.includes(cat);
                    return `
                      <label class="flex items-center gap-2.5 text-xs font-condensed tracking-wider uppercase cursor-pointer hover:text-black select-none ${isChecked ? 'font-black text-black' : 'font-bold text-neutral-700'}">
                        <input 
                          type="checkbox" 
                          class="filter-checkbox-cat form-checkbox w-4 h-4 rounded-none border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                          value="${cat}"
                          ${isChecked ? 'checked' : ''}
                        />
                        <span>${cat}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- FILTER GROUP 3: PRICE (in Algerian Dinars) -->
              <div class="space-y-3 pb-5">
                <h3 class="font-headline font-black text-xs tracking-wider uppercase text-black">
                  PRICE (DZD)
                </h3>
                <div class="space-y-2">
                  ${FILTER_PRICE_RANGES.map(pr => {
                    const isChecked = state.priceRanges.includes(pr.id);
                    return `
                      <label class="flex items-center gap-2.5 text-xs font-condensed tracking-wider uppercase cursor-pointer hover:text-black select-none ${isChecked ? 'font-black text-black' : 'font-bold text-neutral-700'}">
                        <input 
                          type="checkbox" 
                          class="filter-checkbox-price form-checkbox w-4 h-4 rounded-none border-neutral-300 text-black focus:ring-black accent-black cursor-pointer"
                          value="${pr.id}"
                          ${isChecked ? 'checked' : ''}
                        />
                        <span>${pr.label}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>

            </div>
          </aside>

          <!-- ============================================== -->
          <!-- RIGHT PRODUCTS COLUMN (Ghost 3-Column Grid) -->
          <!-- ============================================== -->
          <div class="lg:col-span-9 xl:col-span-9">
            
            <!-- Products Count + Sort Dropdown Top Bar (Desktop) -->
            <div class="hidden lg:flex items-center justify-between pb-4 mb-6 border-b border-neutral-200">
              <span class="font-headline font-black text-xs sm:text-sm uppercase tracking-wider text-black">
                ${filtered.length} PRODUCTS
              </span>

              <!-- SORT DROPDOWN -->
              <div class="relative" id="sort-dropdown-container">
                <button 
                  id="sort-dropdown-trigger" 
                  class="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 border border-black text-xs font-headline font-black uppercase tracking-wider bg-white hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/>
                  </svg>
                  <span>SORT: ${activeSortObj.label}</span>
                  <svg class="w-3.5 h-3.5 transition-transform ${state.isSortDropdownOpen ? 'rotate-180' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>

                <!-- Sort Menu Popup (Matches Ghost Screenshot 1:1) -->
                ${state.isSortDropdownOpen ? `
                  <div class="absolute right-0 top-full mt-1 w-56 bg-white border-2 border-black shadow-2xl z-40 py-1 font-condensed font-black text-xs uppercase tracking-wider divide-y divide-neutral-100">
                    ${SORT_OPTIONS.map(opt => `
                      <button 
                        class="sort-option-btn w-full px-4 py-2.5 text-left flex items-center justify-between hover:bg-neutral-100 transition-colors cursor-pointer ${state.sortBy === opt.id ? 'bg-neutral-50 font-black text-black' : 'text-neutral-600'}"
                        data-sort="${opt.id}"
                      >
                        <span>${opt.label}</span>
                        ${state.sortBy === opt.id ? '<span class="text-xs">✔</span>' : ''}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- Products Grid: Never Cut Off, Comfortable Margins, Realistic Floating Shadow -->
            ${filtered.length === 0 ? `
              <div class="py-24 text-center border border-dashed border-neutral-300 p-8">
                <p class="font-headline font-black text-2xl uppercase tracking-wider text-black mb-2">NO SUPPLEMENTS MATCHED YOUR FILTERS</p>
                <p class="text-xs font-condensed text-neutral-500 uppercase tracking-widest mb-6">Try clearing filters to explore all drops from Adem Nutrition.</p>
                <button id="empty-reset-filters-btn" class="px-8 py-3 bg-black text-white font-headline font-black text-xs tracking-widest uppercase hover:bg-[#e5ff00] hover:text-black transition-colors cursor-pointer">
                  RESET ALL FILTERS
                </button>
              </div>
            ` : `
              <div class="grid ${state.mobileColumns === 1 ? 'grid-cols-1' : 'grid-cols-2'} lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
                ${filtered.map((product, idx) => {
                  const numPrice = state.subscribeAndSave ? Math.round(product.price * 0.75) : product.price;
                  const displayPriceStr = numPrice.toLocaleString();
                  const origPriceStr = product.price.toLocaleString();

                  return `
                    <div class="product-grid-card product-item-card product-card stagger-${(idx % 3) + 1} group flex flex-col justify-between cursor-pointer" data-id="${product.id}">
                      
                      <!-- Image Card Tile (#f4f4f4 background matching Ghost, aspect-[4/5]) -->
                      <div class="relative w-full aspect-[4/5] bg-[#f4f4f4] border border-neutral-200/70 p-2 sm:p-4 flex flex-col justify-between items-center overflow-hidden transition-all duration-300 group-hover:border-neutral-300 group-hover:shadow-md">
                        
                        <!-- Top Badges Row -->
                        <div class="w-full flex items-center justify-between z-10 px-0.5 pt-0.5">
                          <!-- Left Badge -->
                          ${product.badge ? `
                            <span class="inline-block bg-white text-black font-condensed font-black text-[7px] sm:text-[10px] tracking-widest uppercase px-1.5 py-0.5 sm:px-2 border border-neutral-200 shadow-xs">
                              ${product.badge}
                            </span>
                          ` : '<span></span>'}

                          <!-- Right Collab Sticker (Hidden on narrow 2-col mobile to avoid collision) -->
                          ${product.collabLogo ? `
                            <span class="hidden sm:inline-block text-[10px] sm:text-xs font-condensed font-black text-neutral-800 tracking-wider uppercase">
                              ${product.collabLogo}
                            </span>
                          ` : ''}
                        </div>

                        <!-- 3D Floating Product Image (Perfect 4:5 Proportions, Fills 85-90% cleanly, Never Cut Off!) -->
                        <div class="relative w-full flex-1 flex items-center justify-center p-1 sm:p-2 my-auto">
                          <img 
                            src="${product.image}" 
                            alt="${product.name}" 
                            loading="lazy"
                            class="w-full h-full object-contain scale-[0.98] sm:scale-100 transform transition-transform duration-500 ease-out group-hover:scale-[1.04] drop-shadow-[0_12px_22px_rgba(0,0,0,0.12)] mix-blend-multiply"
                          />
                        </div>

                        <!-- Hover Quick Add Bar -->
                        <button 
                          class="product-quick-add-btn absolute bottom-0 inset-x-0 py-3 bg-black text-white font-headline font-black text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-200 hover:bg-[#e5ff00] hover:text-black cursor-pointer shadow-lg z-20"
                          data-product-id="${product.id}"
                          data-product-name="${product.name}"
                          data-product-price="${product.price}"
                          data-product-flavor="${product.flavor}"
                          data-product-image="${product.image}"
                        >
                          QUICK ADD • ${displayPriceStr} DA
                        </button>

                      </div>

                      <!-- Bottom Product Information -->
                      <div class="pt-3.5 flex flex-col items-start text-left">
                        <h3 class="font-headline font-black text-xs sm:text-sm tracking-wide uppercase text-black leading-tight group-hover:text-neutral-700 transition-colors">
                          ${product.name}
                        </h3>
                        <p class="font-condensed font-bold text-[11px] sm:text-xs text-neutral-500 uppercase tracking-wide mt-1">
                          ${product.category}  •  ${product.flavor}
                        </p>
                        <div class="mt-2 flex items-center gap-2">
                          ${state.subscribeAndSave ? `
                            <span class="font-condensed font-bold text-xs text-neutral-400 line-through">
                              ${origPriceStr} DA
                            </span>
                            <span class="font-condensed font-black text-sm text-[#ea2132]">
                              ${displayPriceStr} DA
                            </span>
                            <span class="text-[9px] font-condensed font-black bg-[#ea2132] text-white px-1.5 py-0.5 uppercase">
                              SAVE 25%
                            </span>
                          ` : `
                            <span class="font-condensed font-black text-sm text-black">
                              ${displayPriceStr} DA
                            </span>
                          `}
                        </div>
                      </div>

                    </div>
                  `;
                }).join('')}
              </div>
            `}

          </div>

        </div>

      </div>
    </section>

    <!-- ============================================== -->
    <!-- 3. MOBILE SLIDE-OUT FILTER DRAWER -->
    <!-- ============================================== -->
    <div 
      id="filters-drawer-overlay" 
      class="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-50 transition-opacity duration-300 ${state.isFilterDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}"
    >
      <div 
        id="filters-drawer-panel"
        class="fixed top-0 left-0 bottom-0 w-full max-w-[360px] bg-white text-black shadow-2xl z-50 flex flex-col justify-between transform transition-transform duration-300 ease-out ${state.isFilterDrawerOpen ? 'translate-x-0' : '-translate-x-full'}"
      >
        <div>
          <!-- Drawer Header -->
          <div class="p-5 border-b border-neutral-200 flex items-center justify-between">
            <h2 class="font-headline font-black text-lg tracking-wider uppercase text-black">
              FILTERS
            </h2>
            <button 
              id="close-filters-drawer-btn" 
              class="w-8 h-8 flex items-center justify-center text-neutral-500 hover:text-black transition-colors cursor-pointer"
            >
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>

          <!-- Drawer Content -->
          <div class="flex-1 overflow-y-auto p-5 space-y-6 max-h-[75vh]">
            
            <!-- Type Group -->
            <div>
              <h3 class="font-headline font-black text-xs uppercase tracking-wider text-black mb-2">TYPE</h3>
              <div class="space-y-2">
                ${FILTER_TYPES.map(t => {
                  const isChecked = state.types.includes(t);
                  return `
                    <label class="flex items-center gap-2 text-xs font-condensed font-bold uppercase text-neutral-700">
                      <input type="checkbox" class="filter-checkbox-type accent-black w-4 h-4" value="${t}" ${isChecked ? 'checked' : ''}/>
                      <span>${t}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Category Group -->
            <div>
              <h3 class="font-headline font-black text-xs uppercase tracking-wider text-black mb-2">CATEGORY</h3>
              <div class="space-y-2">
                ${FILTER_CATEGORIES.map(c => {
                  const isChecked = state.categories.includes(c);
                  return `
                    <label class="flex items-center gap-2 text-xs font-condensed font-bold uppercase text-neutral-700">
                      <input type="checkbox" class="filter-checkbox-cat accent-black w-4 h-4" value="${c}" ${isChecked ? 'checked' : ''}/>
                      <span>${c}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Price Group -->
            <div>
              <h3 class="font-headline font-black text-xs uppercase tracking-wider text-black mb-2">PRICE</h3>
              <div class="space-y-2">
                ${FILTER_PRICE_RANGES.map(pr => {
                  const isChecked = state.priceRanges.includes(pr.id);
                  return `
                    <label class="flex items-center gap-2 text-xs font-condensed font-bold uppercase text-neutral-700">
                      <input type="checkbox" class="filter-checkbox-price accent-black w-4 h-4" value="${pr.id}" ${isChecked ? 'checked' : ''}/>
                      <span>${pr.label}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

          </div>
        </div>

        <!-- Drawer Footer -->
        <div class="p-5 border-t border-neutral-200 flex items-center justify-between gap-3 bg-white">
          <button id="filter-drawer-reset-btn" class="font-headline font-black text-xs tracking-widest uppercase text-neutral-500 hover:text-black py-3">
            RESET
          </button>
          <button id="filter-drawer-save-btn" class="px-6 py-3 bg-black text-white font-headline font-black text-xs tracking-widest uppercase hover:bg-neutral-800">
            APPLY FILTERS
          </button>
        </div>

      </div>
    </div>
  `;
}
