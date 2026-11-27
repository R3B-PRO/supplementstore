import type { ProductItem } from './FeaturedProducts';

export const BUNDLES_LIST: ProductItem[] = [
  {
    id: 'adem-pack-mycreatine-mass-gainer',
    name: 'ADEM® PACK MYCREATINE + GAINER NEO',
    subtitle: 'BUNDLES  •  MASS GAINER 3KG + CREATINE',
    price: 8600,
    badge: 'SAVE 15%',
    collabLogo: 'ADEM BUNDLES™',
    image: '/images/bundles/bundle1.webp'
  },
  {
    id: 'adem-pack-bulk-triple-stack',
    name: 'ADEM® PACK GAINER + CREATINE + RICE',
    subtitle: 'BUNDLES  •  GAINER 3KG + NUTRIFORCE + RICE',
    price: 12500,
    badge: '3-IN-1 STACK',
    collabLogo: 'ADEM BUNDLES™',
    image: '/images/bundles/bundle2.webp'
  },
  {
    id: 'adem-pack-creatine-whey-vitobest',
    name: 'ADEM® PACK CRÉATINE + WHEY VITOBEST',
    subtitle: 'BUNDLES  •  WHEY CFM + PURE CREATINE',
    price: 18000,
    badge: 'PRO BUNDLE',
    collabLogo: 'VITOBEST® x ADEM',
    image: '/images/bundles/bundle3.webp'
  },
  {
    id: 'adem-pack-prise-masse-extreme',
    name: 'ADEM® PACK PRISE DE MASSE EXTRÊME',
    subtitle: 'BUNDLES  •  GAINER 3KG + CREATINE + SHAKER',
    price: 14000,
    badge: 'SPECIAL SALE',
    collabLogo: 'ADEM BUNDLES™',
    image: '/images/bundles/bundle4.webp'
  },
  {
    id: 'adem-pack-lean-shred-stack',
    name: 'ADEM® PACK LEAN ISOLATE + ON CREATINE',
    subtitle: 'BUNDLES  •  ISO WHEY ZERO 908G + ON 634G',
    price: 26000,
    badge: 'SAVE 20%',
    collabLogo: 'ON® x BIOTECHUSA',
    image: '/images/bundles/bundle5.webp'
  },
  {
    id: 'adem-pack-pure-wellness-combo',
    name: 'ADEM® PACK RECOVERY & DAILY HEALTH',
    subtitle: 'BUNDLES  •  KSM-66® + ZINC + EAA 800G',
    price: 16500,
    badge: 'HEALTH STACK',
    collabLogo: 'ADEM WELLNESS™',
    image: '/images/bundles/bundle6.webp'
  }
];

export function renderFeaturedBundles(offset: number = 0): string {
  const visibleBundles = BUNDLES_LIST.slice(offset, offset + 4);
  const canGoPrev = offset > 0;
  const canGoNext = offset + 4 < BUNDLES_LIST.length;

  return `
    <section id="trending-bundles" class="w-full bg-white text-black py-12 sm:py-16 select-none border-t border-neutral-200">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Header (Identical Ghost Lifestyle layout) -->
        <div class="flex items-center justify-between mb-6 sm:mb-8 pb-4">
          <div>
            <h2 class="font-headline text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-wider text-black">
              TRENDING BUNDLES
            </h2>
            <p class="text-xs font-condensed font-bold uppercase tracking-widest text-neutral-500 mt-1">
              CURATED PACKS & STACKS • SAVE UP TO 25% ON OFFICIAL ADEM DROPS
            </p>
          </div>

          <!-- Navigation Arrow Controls (← and →) -->
          <div class="flex items-center space-x-2">
            <button 
              id="slider-bundles-prev-btn" 
              class="w-9 h-9 flex items-center justify-center transition-colors ${canGoPrev ? 'text-black hover:text-neutral-600 cursor-pointer' : 'text-neutral-300 opacity-40 cursor-not-allowed'}" 
              aria-label="Previous Bundles"
              ${!canGoPrev ? 'disabled' : ''}
            >
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>
              </svg>
            </button>
            <button 
              id="slider-bundles-next-btn" 
              class="w-9 h-9 flex items-center justify-center transition-colors ${canGoNext ? 'text-black hover:text-neutral-600 cursor-pointer' : 'text-neutral-300 opacity-40 cursor-not-allowed'}" 
              aria-label="Next Bundles"
              ${!canGoNext ? 'disabled' : ''}
            >
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 2-Column on Mobile, 4-Column on Desktop (Exact Match to Trending Supplements) -->
        <div 
          id="bundles-track" 
          class="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6"
        >
          ${visibleBundles.map((product, idx) => `
            <div class="product-item-card product-card stagger-${(idx % 4) + 1} group flex flex-col justify-between">
              
              <!-- Light Grey Top Image Container (#f4f4f4) with 1:1 Aspect Ratio tailored for Bundles -->
              <div class="relative bg-[#f4f4f4] aspect-square w-full flex items-center justify-center p-2 sm:p-4 overflow-hidden cursor-pointer border border-neutral-200/60 group-hover:border-neutral-300 transition-colors">
                
                <!-- Top-Left Pill Badge -->
                ${product.badge ? `
                  <span class="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 px-1.5 py-0.5 sm:px-2.5 sm:py-1 bg-white text-[8px] sm:text-[11px] font-condensed font-black tracking-widest text-black border border-neutral-200 uppercase shadow-xs">
                    ${product.badge}
                  </span>
                ` : ''}

                <!-- Top-Right Collab Logo / Sticker (Hidden on mobile to avoid overlapping badge) -->
                ${product.collabLogo ? `
                  <span class="hidden sm:block absolute top-2 right-2 sm:top-3 sm:right-3 z-20 font-condensed font-black text-[9px] sm:text-xs uppercase tracking-wider text-neutral-800">
                    ${product.collabLogo}
                  </span>
                ` : ''}

                <!-- 3D Product Visual with Normalized 1:1 Scale & Realistic Floating Shadow -->
                <div class="relative z-10 w-full h-full flex items-center justify-center p-1 sm:p-2">
                  <img 
                    src="${product.image}" 
                    alt="${product.name}" 
                    loading="lazy"
                    class="w-full h-full object-contain scale-[1.04] sm:scale-[1.08] transition-transform duration-500 ease-out group-hover:scale-[1.14] drop-shadow-[0_12px_24px_rgba(0,0,0,0.12)]"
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
                    data-product-flavor="${product.subtitle.split('•')[1]?.trim() || 'Bundle Pack'}"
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
                    data-product-flavor="${product.subtitle.split('•')[1]?.trim() || 'Bundle Pack'}"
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
