/**
 * Trending Supplements / Featured Drops Component
 * Exactly matches the layout, dimensions, and typography from Ghost Lifestyle screenshot:
 * - Crisp white canvas background
 * - Top header with "TRENDING SUPPLEMENTS" & navigation arrows (← / →)
 * - 4-column product cards with light grey image containers (#f4f4f4)
 * - Real authentic products from Adem Nutrition DZ
 * - Prices formatted in Algerian Dinars (DA)
 */

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  badge?: string;
  collabLogo?: string;
  image: string;
}

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'adem-creatine-on-634g',
    name: 'OPTIMUM NUTRITION® CRÉATINE 634G',
    subtitle: 'CREATINE  •  UNFLAVORED 114 SERVINGS',
    price: 9500,
    badge: 'BESTSELLER',
    collabLogo: 'ON® 100% PURE',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794409036229-f71eee2e-8554-4d75-91ec-a651c500a5fe.webp'
  },
  {
    id: 'adem-iso-whey-zero-dubai',
    name: 'BIOTECHUSA® ISO WHEY ZERO 908G',
    subtitle: 'PROTEIN  •  DUBAI CHOCOLATE STYLE',
    price: 17500,
    badge: 'LIMITED EDITION',
    collabLogo: 'BIOTECHUSA®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791897584487-a10b3fbf-344b-47fa-bc6f-723e8f6a35dd.webp'
  },
  {
    id: 'adem-100-pure-whey-matcha',
    name: 'BIOTECHUSA® 100% PURE WHEY 900G',
    subtitle: 'PROTEIN  •  STRAWBERRY-MATCHA LATTE',
    price: 14000,
    badge: 'NEW FLAVOR',
    collabLogo: 'BIOTECHUSA®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1791926410612-a8fcc6c1-7070-47af-b941-90a387ce559f.webp'
  },
  {
    id: 'adem-mass-gainer-neo-3kg',
    name: 'NEO LABS® MASS GAINER 3KG',
    subtitle: 'GAINER  •  DOUBLE RICH CHOCOLATE',
    price: 8500,
    badge: 'VALUE BULK',
    collabLogo: 'NEO LABS®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1792429524760-52e041ea-b38c-4afa-8d19-79ccdfa68214.webp'
  },
  {
    id: 'adem-ashwagandha-ksm66',
    name: 'BIOTECHUSA® ASHWAGANDHA KSM-66®',
    subtitle: 'WELLNESS  •  60 VEG CAPSULES',
    price: 5900,
    badge: 'KSM-66® GOLD',
    collabLogo: 'BIOTECHUSA®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794171661241-1aa129cc-09d3-435b-9bf7-942503fd73e1.webp'
  },
  {
    id: 'adem-creapure-nutriforce-1kg',
    name: 'NUTRIFORCE® CREAPURE 1KG',
    subtitle: 'CREATINE  •  100% GERMAN CREAPURE®',
    price: 13500,
    badge: 'CREAPURE®',
    collabLogo: 'NUTRIFORCE®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1793297932868-6867b56a-1dbf-4b59-b13d-c735e7cfc10b.webp'
  },
  {
    id: 'adem-bodyfuel-isolate-18kg',
    name: 'BODYFUEL® PROTEIN ISOLATE 1.8KG',
    subtitle: 'PROTEIN  •  HYDROLYZED CFM ISOLATE',
    price: 28000,
    badge: 'PRO GRADE',
    collabLogo: 'BODYFUEL®',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1792270454813-e7a285b2-f5a5-4c86-84da-a362648a586a.webp'
  },
  {
    id: 'adem-pack-mycreatine-mass-gainer',
    name: 'ADEM® PACK MYCREATINE + GAINER',
    subtitle: 'BUNDLES  •  GAINER 3KG + CREATINE',
    price: 8600,
    badge: 'SAVE 15%',
    collabLogo: 'ADEM BUNDLES™',
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794511169751-28e2340b-40fd-4e14-acb3-ea52f400c47b.webp'
  }
];

export function renderFeaturedProducts(offset: number = 0): string {
  const visibleProducts = PRODUCTS_LIST.slice(offset, offset + 4);
  const canGoPrev = offset > 0;
  const canGoNext = offset + 4 < PRODUCTS_LIST.length;

  return `
    <section id="trending-supplements" class="w-full bg-white text-black py-12 sm:py-16 select-none border-t border-neutral-200">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header (Exact match to Ghost screenshot) -->
        <div class="flex items-center justify-between mb-6 sm:mb-8 pb-4">
          <div>
            <h2 class="font-headline text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-black">
              TRENDING SUPPLEMENTS
            </h2>
            <p class="text-xs font-condensed font-bold uppercase tracking-widest text-neutral-500 mt-1">
              OFFICIAL DROPS FROM ADEM NUTRITION DZ
            </p>
          </div>

          <!-- Navigation Arrow Controls (← and →) -->
          <div class="flex items-center space-x-2">
            <button 
              id="slider-prev-btn" 
              class="w-9 h-9 flex items-center justify-center transition-colors ${canGoPrev ? 'text-black hover:text-neutral-600 cursor-pointer' : 'text-neutral-300 opacity-40 cursor-not-allowed'}" 
              aria-label="Previous Products"
              ${!canGoPrev ? 'disabled' : ''}
            >
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
              </svg>
            </button>
            <button 
              id="slider-next-btn" 
              class="w-9 h-9 flex items-center justify-center transition-colors ${canGoNext ? 'text-black hover:text-neutral-600 cursor-pointer' : 'text-neutral-300 opacity-40 cursor-not-allowed'}" 
              aria-label="Next Products"
              ${!canGoNext ? 'disabled' : ''}
            >
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 2-Column on Mobile, 4-Column on Desktop (Matches Ghost Mobile Reference 2) -->
        <div 
          id="products-track" 
          class="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6"
        >
          ${visibleProducts.map((product, idx) => `
            <div class="product-item-card product-card stagger-${(idx % 4) + 1} group flex flex-col justify-between">
              
              <!-- Light Grey Top Image Container (#f4f4f4, aspect-[4/5]) -->
              <div class="relative bg-[#f4f4f4] aspect-[4/5] sm:h-[400px] w-full flex items-center justify-center p-3 sm:p-4 overflow-hidden cursor-pointer border border-neutral-200/60 group-hover:border-neutral-300 transition-colors">
                
                <!-- Top-Left Pill Badge -->
                ${product.badge ? `
                  <span class="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-white text-[8px] sm:text-[11px] font-condensed font-black tracking-widest text-black border border-neutral-200 uppercase">
                    ${product.badge}
                  </span>
                ` : ''}

                <!-- Top-Right Collab Logo / Sticker -->
                ${product.collabLogo ? `
                  <span class="hidden sm:block absolute top-2 right-2 sm:top-4 sm:right-4 z-20 font-condensed font-black text-[9px] sm:text-xs uppercase tracking-wider text-neutral-800">
                    ${product.collabLogo}
                  </span>
                ` : ''}

                <!-- 3D Product Visual with Optimal Proportions (Never Cut Off) -->
                <div class="relative z-10 w-full h-full flex items-center justify-center p-1 sm:p-2">
                  <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    loading="lazy"
                    class="w-full h-full object-contain scale-[0.98] sm:scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.04] drop-shadow-[0_14px_24px_rgba(0,0,0,0.12)] mix-blend-multiply"
                  />
                </div>

                <!-- Quick Add to Bag Action on Hover (Desktop) -->
                <div class="absolute inset-x-0 bottom-0 p-2 sm:p-4 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30 hidden sm:flex justify-center">
                  <button 
                    class="quick-add-btn w-full py-3 bg-black text-white font-condensed font-black text-xs uppercase tracking-[0.16em] hover:bg-[#e5ff00] hover:text-black transition-colors cursor-pointer shadow-lg"
                    data-product-id="${product.id}"
                    data-product-name="${product.name}"
                    data-product-price="${product.price}"
                    data-product-image="${product.image}"
                    data-product-flavor="${product.subtitle.split('•')[1]?.trim() || 'Official'}"
                  >
                    ADD TO BAG • ${product.price.toLocaleString()} DA
                  </button>
                </div>

              </div>

              <!-- Product Info Underneath Image Box -->
              <div class="pt-2 sm:pt-3.5 flex flex-col justify-between flex-1">
                <div>
                  <h3 class="font-headline text-xs xs:text-sm sm:text-lg font-black uppercase text-black tracking-wide leading-tight group-hover:text-neutral-700 transition-colors cursor-pointer">
                    ${product.name}
                  </h3>
                  <p class="text-[9px] sm:text-xs font-condensed font-bold uppercase tracking-wider text-neutral-500 mt-1 truncate">
                    ${product.subtitle}
                  </p>
                </div>
                
                <div class="mt-1 sm:mt-1.5 flex items-center justify-between">
                  <p class="font-headline text-xs xs:text-sm sm:text-lg font-black text-black tracking-wider">
                    ${product.price.toLocaleString()} DA
                  </p>
                  
                  <button 
                    class="quick-add-btn sm:hidden px-2 py-0.5 bg-black text-white font-headline font-black text-[9px] tracking-wider uppercase hover:bg-[#e5ff00] hover:text-black transition-colors cursor-pointer"
                    data-product-id="${product.id}"
                    data-product-name="${product.name}"
                    data-product-price="${product.price}"
                    data-product-image="${product.image}"
                    data-product-flavor="${product.subtitle.split('•')[1]?.trim() || 'Official'}"
                    title="Add to Bag"
                  >
                    ADD +
                  </button>
                </div>
              </div>

            </div>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}
