import { COLLECTION_PRODUCTS } from './ProductsCollection';

/**
 * Shared Black Friday Diagonal Dark Metallic + Streetwear Typography Background
 * Matches the sleek diagonal-beam & halftone-dot reference style.
 */
export const BLACK_FRIDAY_GRAFFITI_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640">
  <defs>
    <linearGradient id="bfBase" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b0b0d"/>
      <stop offset="50%" stop-color="#070709"/>
      <stop offset="100%" stop-color="#0d0d10"/>
    </linearGradient>
    <linearGradient id="diagBeam1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="48%" stop-color="#ffffff" stop-opacity="0.06"/>
      <stop offset="52%" stop-color="#ffffff" stop-opacity="0.015"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="diagBeam2" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0.045"/>
      <stop offset="55%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Deep Matte Black Base -->
  <rect width="640" height="640" fill="url(#bfBase)"/>

  <!-- Sleek Diagonal Metallic Light Beams -->
  <polygon points="-100,220 280,-100 410,-100 -100,350" fill="url(#diagBeam1)"/>
  <polygon points="120,640 640,120 640,260 260,640" fill="url(#diagBeam1)"/>
  <polygon points="0,480 480,0 560,0 0,560" fill="url(#diagBeam2)"/>
  <line x1="-20" y1="240" x2="260" y2="-40" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5"/>
  <line x1="180" y1="660" x2="660" y2="180" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1.5"/>
  <line x1="40" y1="660" x2="660" y2="40" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/>

  <!-- Halftone Dot Clusters -->
  <g fill="#ffffff" fill-opacity="0.16">
    <circle cx="24" cy="24" r="1.6"/><circle cx="36" cy="24" r="1.6"/><circle cx="48" cy="24" r="1.6"/><circle cx="60" cy="24" r="1.6"/>
    <circle cx="24" cy="36" r="1.6"/><circle cx="36" cy="36" r="1.6"/><circle cx="48" cy="36" r="1.6"/><circle cx="60" cy="36" r="1.6"/>
    <circle cx="24" cy="48" r="1.6"/><circle cx="36" cy="48" r="1.6"/><circle cx="48" cy="48" r="1.6"/><circle cx="60" cy="48" r="1.6"/>
    <circle cx="24" cy="60" r="1.6"/><circle cx="36" cy="60" r="1.6"/><circle cx="48" cy="60" r="1.6"/><circle cx="60" cy="60" r="1.6"/>

    <circle cx="570" cy="220" r="1.5"/><circle cx="582" cy="220" r="1.5"/><circle cx="594" cy="220" r="1.5"/><circle cx="606" cy="220" r="1.5"/>
    <circle cx="570" cy="232" r="1.5"/><circle cx="582" cy="232" r="1.5"/><circle cx="594" cy="232" r="1.5"/><circle cx="606" cy="232" r="1.5"/>
    <circle cx="570" cy="244" r="1.5"/><circle cx="582" cy="244" r="1.5"/><circle cx="594" cy="244" r="1.5"/><circle cx="606" cy="244" r="1.5"/>

    <circle cx="20" cy="360" r="1.5"/><circle cx="32" cy="360" r="1.5"/><circle cx="44" cy="360" r="1.5"/>
    <circle cx="20" cy="372" r="1.5"/><circle cx="32" cy="372" r="1.5"/><circle cx="44" cy="372" r="1.5"/>
    <circle cx="20" cy="384" r="1.5"/><circle cx="32" cy="384" r="1.5"/><circle cx="44" cy="384" r="1.5"/>
  </g>

  <!-- Crisp Thin Circles & Triangles -->
  <g fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.6">
    <circle cx="410" cy="105" r="28"/>
    <circle cx="515" cy="410" r="24"/>
    <circle cx="55" cy="595" r="26"/>
    <polygon points="155,65 168,72 158,83"/>
    <polygon points="130,175 144,180 134,191"/>
    <polygon points="480,382 493,389 482,400"/>
    <polygon points="155,585 169,593 156,605"/>
    <polygon points="465,570 478,577 467,588"/>
  </g>

  <!-- Stacked Streetwear Typography (Matte Fill + Crisp Outline Variants) -->
  <g font-family="Impact, 'Barlow Condensed', Arial Black, sans-serif" font-weight="900" font-style="italic">
    <!-- BE SEEN (Outlined) -->
    <text x="235" y="42" font-size="26" transform="rotate(-6 235 42)" fill="none" stroke="#2c2c34" stroke-width="1.6" letter-spacing="1">BE SEEN</text>

    <!-- ADEM (Solid Dark Charcoal) -->
    <text x="16" y="102" font-size="48" transform="rotate(-8 16 102)" fill="#1d1d22" letter-spacing="1">ADEM</text>
    <text x="235" y="155" font-size="38" transform="rotate(-9 235 155)" fill="#1a1a20" letter-spacing="1">ADEM</text>
    <text x="530" y="145" font-size="42" transform="rotate(-7 530 145)" fill="#1c1c22" letter-spacing="1">ADEM</text>

    <!-- BLACK / FRIDAY (Stacked 2-line) -->
    <g transform="translate(465, 34) rotate(-8)">
      <text x="0" y="22" font-size="34" fill="#1e1e24" letter-spacing="0.5">BLACK</text>
      <text x="0" y="52" font-size="34" fill="#1e1e24" letter-spacing="0.5">FRIDAY</text>
    </g>
    <g transform="translate(12, 178) rotate(-8)">
      <text x="0" y="20" font-size="28" fill="#1a1a20" letter-spacing="0.5">BLACK</text>
      <text x="0" y="46" font-size="28" fill="#1a1a20" letter-spacing="0.5">FRIDAY</text>
    </g>
    <g transform="translate(365, 305) rotate(-8)">
      <text x="0" y="20" font-size="28" fill="#1b1b21" letter-spacing="0.5">BLACK</text>
      <text x="0" y="46" font-size="28" fill="#1b1b21" letter-spacing="0.5">FRIDAY</text>
    </g>
    <g transform="translate(555, 325) rotate(-8)">
      <text x="0" y="20" font-size="26" fill="#1b1b21" letter-spacing="0.5">BLACK</text>
      <text x="0" y="44" font-size="26" fill="#1b1b21" letter-spacing="0.5">FRIDAY</text>
    </g>
    <g transform="translate(22, 525) rotate(-8)">
      <text x="0" y="24" font-size="34" fill="#1d1d23" letter-spacing="0.5">BLACK</text>
      <text x="0" y="54" font-size="34" fill="#1d1d23" letter-spacing="0.5">FRIDAY</text>
    </g>
    <g transform="translate(535, 540) rotate(-8)">
      <text x="0" y="22" font-size="30" fill="#1d1d23" letter-spacing="0.5">BLACK</text>
      <text x="0" y="48" font-size="30" fill="#1d1d23" letter-spacing="0.5">FRIDAY</text>
    </g>

    <!-- LEGEND (Outlined) -->
    <text x="12" y="286" font-size="30" transform="rotate(-7 12 286)" fill="none" stroke="#2c2c34" stroke-width="1.6" letter-spacing="1">LEGEND</text>
    <text x="535" y="255" font-size="30" transform="rotate(-7 535 255)" fill="none" stroke="#2b2b33" stroke-width="1.6" letter-spacing="1">LEGEND</text>
    <text x="215" y="485" font-size="28" transform="rotate(-7 215 485)" fill="none" stroke="#2b2b33" stroke-width="1.6" letter-spacing="1">LEGEND</text>
    <text x="435" y="635" font-size="28" transform="rotate(-7 435 635)" fill="none" stroke="#2b2b33" stroke-width="1.6" letter-spacing="1">LEGEND</text>

    <!-- Lower ADEM Marks -->
    <text x="38" y="438" font-size="40" transform="rotate(-8 38 438)" fill="#1b1b21" letter-spacing="1">ADEM</text>
    <text x="200" y="575" font-size="36" transform="rotate(-8 200 575)" fill="#1b1b21" letter-spacing="1">ADEM</text>
    <text x="380" y="535" font-size="32" transform="rotate(-8 380 535)" fill="#1c1c22" letter-spacing="1">ADEM</text>
    <text x="280" y="638" font-size="38" transform="rotate(-8 280 638)" fill="#1a1a20" letter-spacing="1">ADEM</text>
  </g>
</svg>
`);

/**
 * Homepage Black Friday Banner (Placed directly above Trending Supplements)
 */
export function renderBlackFridayBanner(): string {
  return `
    <section 
      id="black-friday-banner" 
      class="relative w-full py-14 sm:py-20 lg:py-24 bg-[#08080a] text-white overflow-hidden select-none border-b border-neutral-800"
      style="background-image: url('/images/black-friday-bg.svg'); background-size: 460px 460px; background-repeat: repeat;"
    >
      <!-- Subtle soft center shadow behind headline only -->
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,8,10,0.45)_0%,rgba(8,8,10,0)_65%)] pointer-events-none"></div>

      <div class="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        <span class="inline-block px-3.5 py-1 bg-[#ff2e4c] text-white font-headline font-black text-[11px] sm:text-xs uppercase tracking-[0.22em] -rotate-1 shadow-lg mb-4">
          ADEM NUTRITION® • BLACK FRIDAY EVENT
        </span>

        <h2 class="font-headline font-black text-4xl xs:text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-white leading-[0.9] mb-4 drop-shadow-[0_6px_24px_rgba(0,0,0,0.9)]">
          BLACK FRIDAY<br/>
          <span class="text-[#e5ff00]">GET 30% OFF</span>
        </h2>

        <p class="font-condensed font-bold text-xs sm:text-sm md:text-base uppercase tracking-[0.18em] text-neutral-200 max-w-xl mb-7 sm:mb-9">
          LIMITED TIME DEALS ACROSS SUPPLEMENTS &amp; BUNDLES • USE CODE <span class="text-[#e5ff00] font-black">ADEM30</span> • SHIPPING TO ALL 69 WILAYAS
        </p>

        <button 
          id="bf-shop-now-btn" 
          class="px-9 sm:px-14 py-3.5 sm:py-4.5 bg-white text-black font-headline font-black text-xs sm:text-base uppercase tracking-[0.2em] hover:bg-[#ff2e4c] hover:text-white border-2 border-white hover:border-[#ff2e4c] transition-all duration-200 shadow-2xl cursor-pointer"
        >
          SHOP NOW
        </button>

      </div>
    </section>
  `;
}

/**
 * Dedicated Black Friday Deals Page (Triggered by clicking SHOP NOW in the Black Friday Banner)
 * Uses the exact same Black Friday Graffiti Background!
 */
export function renderBlackFridayPage(): string {
  return `
    <section 
      id="black-friday-page" 
      class="relative w-full min-h-screen bg-[#08080a] text-white pt-32 sm:pt-36 pb-24 select-none"
      style="background-image: url('/images/black-friday-bg.svg'); background-size: 460px 460px; background-repeat: repeat;"
    >
      <!-- Ambient Overlay -->
      <div class="fixed inset-0 bg-black/15 pointer-events-none z-0"></div>

      <div class="relative z-10 max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Top Back & Promo Code Header -->
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/15">
          <div>
            <button 
              id="bf-back-home-btn" 
              class="inline-flex items-center gap-1.5 text-xs font-condensed font-bold uppercase tracking-widest text-neutral-300 hover:text-[#e5ff00] transition-colors mb-3 cursor-pointer"
            >
              <span>← BACK TO HOME</span>
            </button>
            <div class="flex items-center gap-3 mb-2">
              <span class="px-2.5 py-0.5 bg-[#ff2e4c] text-white font-headline font-black text-[10px] sm:text-xs uppercase tracking-widest">
                BLACK FRIDAY 30% OFF
              </span>
              <span class="text-xs font-condensed font-bold uppercase tracking-widest text-[#e5ff00]">
                CODE: ADEM30
              </span>
            </div>
            <h1 class="font-headline font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-none">
              BLACK FRIDAY DEALS
            </h1>
          </div>

          <div class="text-xs font-condensed font-bold uppercase tracking-widest text-neutral-300">
            ${COLLECTION_PRODUCTS.length} DISCOUNTED DROPS • ALL 69 WILAYAS
          </div>
        </div>

        <!-- Discounted Products Grid (2-col Mobile, 4-col Desktop) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          ${COLLECTION_PRODUCTS.map(product => {
            const discountedPrice = Math.round(product.price * 0.7);
            return `
              <div class="product-item-card bg-white text-black p-2.5 sm:p-4 flex flex-col justify-between group cursor-pointer shadow-xl border border-neutral-800" data-id="${product.id}">
                <div>
                  <div class="relative w-full aspect-[4/5] bg-[#f4f4f4] p-2 sm:p-3 flex items-center justify-center overflow-hidden mb-3">
                    <span class="absolute top-2 left-2 z-10 px-1.5 py-0.5 sm:px-2 bg-[#ff2e4c] text-white font-condensed font-black text-[8px] sm:text-[10px] uppercase tracking-wider">
                      -30% BFCM
                    </span>
                    <img 
                      src="${product.image}" 
                      alt="${product.name}" 
                      loading="lazy"
                      class="w-full h-full object-contain scale-[0.98] sm:scale-100 group-hover:scale-[1.04] transition-transform duration-300 mix-blend-multiply drop-shadow-[0_10px_18px_rgba(0,0,0,0.12)]"
                    />
                  </div>
                  <h3 class="font-headline font-black text-xs sm:text-sm uppercase text-black leading-tight line-clamp-2">
                    ${product.name}
                  </h3>
                  <p class="text-[9px] sm:text-xs font-condensed font-bold uppercase text-neutral-500 mt-1 truncate">
                    ${product.category} • ${product.flavor}
                  </p>
                </div>

                <div class="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between gap-2">
                  <div class="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                    <span class="font-headline font-black text-xs sm:text-base text-[#ff2e4c]">
                      ${discountedPrice.toLocaleString()} DA
                    </span>
                    <span class="font-condensed font-bold text-[10px] sm:text-xs text-neutral-400 line-through">
                      ${product.price.toLocaleString()} DA
                    </span>
                  </div>

                  <button 
                    class="quick-add-btn px-2.5 py-1.5 bg-black text-white hover:bg-[#ff2e4c] font-headline font-black text-[9px] sm:text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    data-product-id="${product.id}"
                    data-product-name="${product.name}"
                    data-product-price="${discountedPrice}"
                    data-product-flavor="${product.flavor}"
                    data-product-image="${product.image}"
                  >
                    ADD +
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

      </div>
    </section>
  `;
}
