export interface ProductDetailState {
  productId: string;
  selectedFlavor: string;
  quantity: number;
  activeImageTab: 'front' | 'back';
  isSuggestedUseOpen: boolean;
  isNutritionFactsOpen: boolean;
  isBuyNowModalOpen: boolean;
}

export const defaultPDPState: ProductDetailState = {
  productId: 'adem-legend-preworkout',
  selectedFlavor: 'SOUR STRIPS® APPLEBERRY',
  quantity: 1,
  activeImageTab: 'front',
  isSuggestedUseOpen: false,
  isNutritionFactsOpen: true,
  isBuyNowModalOpen: false
};

export const ALGERIAN_WILAYAS = [
  '01 - Adrar', '02 - Chlef', '03 - Laghouat', '04 - Oum El Bouaghi', '05 - Batna',
  '06 - Béjaïa', '07 - Biskra', '08 - Béchar', '09 - Blida', '10 - Bouira',
  '11 - Tamanrasset', '12 - Tébessa', '13 - Tlemcen', '14 - Tiaret', '15 - Tizi Ouzou',
  '16 - Alger', '17 - Djelfa', '18 - Jijel', '19 - Sétif', '20 - Saïda',
  '21 - Skikda', '22 - Sidi Bel Abbès', '23 - Annaba', '24 - Guelma', '25 - Constantine',
  '26 - Médéa', '27 - Mostaganem', '28 - M\'Sila', '29 - Mascara', '30 - Ouargla',
  '31 - Oran', '32 - El Bayadh', '33 - Illizi', '34 - Bordj Bou Arreridj', '35 - Boumerdès',
  '36 - El Tarf', '37 - Tindouf', '38 - Tissemsilt', '39 - El Oued', '40 - Khenchela',
  '41 - Souk Ahras', '42 - Tipaza', '43 - Mila', '44 - Aïn Defla', '45 - Naâma',
  '46 - Aïn Témouchent', '47 - Ghardaïa', '48 - Relizane', '49 - Timimoun', '50 - Bordj Badji Mokhtar',
  '51 - Ouled Djellal', '52 - Béni Abbès', '53 - In Salah', '54 - In Guezzam', '55 - Touggourt',
  '56 - Djanet', '57 - El M\'Ghair', '58 - El Meniaa'
];

export function renderProductDetail(state: ProductDetailState): string {
  const price = 4800;
  const originalPrice = 6200;
  const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

  const flavors = [
    { id: 'sour-strips', name: 'SOUR STRIPS® APPLEBERRY', badge: 'AUTHENTIC COLLAB', color: '#2ed573' },
    { id: 'blue-raspberry', name: 'BLUE RASPBERRY ICE', badge: 'BEST SELLER', color: '#3867d6' },
    { id: 'watermelon', name: 'WARHEADS® SOUR WATERMELON', badge: 'FAN FAVORITE', color: '#ff4757' }
  ];

  return `
    <div id="product-detail-view" class="w-full bg-white text-black min-h-screen pt-28 sm:pt-32 pb-20 select-none">
      
      <!-- Top Breadcrumbs Navigation -->
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 border-b border-neutral-100 flex items-center justify-between text-xs font-condensed font-bold tracking-widest uppercase text-neutral-500">
        <div class="flex items-center space-x-2">
          <button id="pdp-back-home" class="hover:text-black transition-colors cursor-pointer">HOME</button>
          <span>/</span>
          <button id="pdp-back-collection" class="hover:text-black transition-colors cursor-pointer">SUPPLEMENTS</button>
          <span>/</span>
          <span class="text-black font-black">ADEM LEGEND® PRE-WORKOUT</span>
        </div>
        <div class="hidden sm:flex items-center gap-1.5 text-emerald-600 font-black">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          IN STOCK • DISPATCHES WITHIN 24H
        </div>
      </div>

      <!-- Main Product Display Grid -->
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          
          <!-- ============================================================== -->
          <!-- LEFT COLUMN: Dual Gallery Panels & Story Copy (Matches Ghost) -->
          <!-- ============================================================== -->
          <div class="lg:col-span-7 flex flex-col space-y-10 sm:space-y-14">
            
            <!-- Dual Visual Panels (Front & Back Views Side-by-Side on Desktop) -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              
              <!-- PANEL 1: FRONT OF TUB -->
              <div class="relative bg-[#f4f4f4] aspect-[4/5] w-full flex items-center justify-center p-4 sm:p-6 overflow-hidden border border-neutral-200/70 group">
                <!-- Top-Left Pill Badge -->
                <span class="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 py-1 bg-white text-[9px] sm:text-[11px] font-condensed font-black tracking-widest text-black border border-neutral-200 uppercase shadow-xs">
                  LIMITED TIME ONLY
                </span>

                <!-- Top-Right Collab Logo -->
                <span class="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 font-headline font-black text-xs sm:text-sm uppercase tracking-wider text-neutral-900 bg-white/80 px-2 py-0.5 border border-neutral-200">
                  SOUR STRIPS®
                </span>

                <!-- Tub Visual (Perfect Proportion, Never Cut Off) -->
                <div class="relative z-10 w-full h-full flex items-center justify-center p-2 sm:p-4">
                  <img 
                    src="/images/product-legend.svg" 
                    alt="ADEM LEGEND® Front" 
                    class="w-full h-full object-contain scale-[0.98] sm:scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <!-- PANEL 2: BACK OF TUB (SUPPLEMENT FACTS) -->
              <div class="relative bg-[#f4f4f4] aspect-[4/5] w-full flex items-center justify-center p-4 sm:p-6 overflow-hidden border border-neutral-200/70 group">
                <!-- Top-Left Pill Badge -->
                <span class="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 py-1 bg-white text-[9px] sm:text-[11px] font-condensed font-black tracking-widest text-black border border-neutral-200 uppercase shadow-xs">
                  100% TRANSPARENT LABEL
                </span>

                <!-- Top-Right Collab Logo -->
                <span class="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 font-condensed font-black text-[10px] sm:text-xs uppercase tracking-wider text-neutral-600">
                  FACTS & INGREDIENTS
                </span>

                <!-- Back Tub Visual -->
                <div class="relative z-10 w-full h-full flex items-center justify-center p-2 sm:p-4">
                  <img 
                    src="/images/product-legend-back.svg" 
                    alt="ADEM LEGEND® Supplement Facts" 
                    class="w-full h-full object-contain scale-[0.98] sm:scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>

            </div>

            <!-- Left Story Section (Matching Image 2: "DON'T BE SOUR.") -->
            <div class="pt-4 sm:pt-6 border-t border-neutral-200">
              <h2 class="font-headline text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-black leading-none mb-4 sm:mb-6">
                DON'T BE SOUR.
              </h2>
              <p class="font-body text-base sm:text-lg text-neutral-700 leading-relaxed font-medium max-w-2xl">
                <span class="font-bold text-black">ADEM LEGEND®</span> is stacked with stand out ingredients to help you work out harder, longer.* Take before your workouts to get you feeling like a legend whenever you need it most.
              </p>
              <p class="font-body text-sm sm:text-base text-neutral-500 leading-relaxed mt-3 max-w-2xl">
                Formulated with 4g pure fermented L-Citrulline, 3.2g Beta-Alanine, 2.5g Betaine Anhydrous, and 250mg Natural Caffeine from clean coffee bean extract with zero crashes. 100% label transparency with zero proprietary blends.
              </p>

              <!-- Secondary Lifestyle Highlight Grid -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-neutral-100">
                <div class="p-4 bg-[#f8f8f8] border border-neutral-200">
                  <div class="font-headline text-2xl font-black text-black">4,000 MG</div>
                  <div class="text-[10px] font-condensed font-bold uppercase tracking-wider text-neutral-500 mt-1">L-CITRULLINE (PUMP)</div>
                </div>
                <div class="p-4 bg-[#f8f8f8] border border-neutral-200">
                  <div class="font-headline text-2xl font-black text-black">3,200 MG</div>
                  <div class="text-[10px] font-condensed font-bold uppercase tracking-wider text-neutral-500 mt-1">BETA-ALANINE (ENDURANCE)</div>
                </div>
                <div class="p-4 bg-[#f8f8f8] border border-neutral-200">
                  <div class="font-headline text-2xl font-black text-black">2,500 MG</div>
                  <div class="text-[10px] font-condensed font-bold uppercase tracking-wider text-neutral-500 mt-1">BETAINE (POWER)</div>
                </div>
                <div class="p-4 bg-[#f8f8f8] border border-neutral-200">
                  <div class="font-headline text-2xl font-black text-black">250 MG</div>
                  <div class="text-[10px] font-condensed font-bold uppercase tracking-wider text-neutral-500 mt-1">NATURAL CAFFEINE (ENERGY)</div>
                </div>
              </div>
            </div>

          </div>

          <!-- ============================================================== -->
          <!-- RIGHT COLUMN: Product Configuration & Actions (Exact Match) -->
          <!-- ============================================================== -->
          <div class="lg:col-span-5">
            <div class="sticky top-24 sm:top-28 space-y-6 sm:space-y-7">
              
              <!-- Product Header & Pricing (Matching Image 1) -->
              <div>
                <p class="text-xs font-condensed font-bold tracking-widest uppercase text-neutral-500 mb-1">
                  HOME • OFFICIAL PRE-WORKOUT
                </p>
                
                <div class="flex items-start justify-between gap-4">
                  <h1 class="font-headline text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-black tracking-wider leading-none">
                    ADEM LEGEND®
                  </h1>
                  
                  <div class="flex items-baseline space-x-2 flex-shrink-0">
                    <span class="font-headline text-2xl sm:text-3xl font-black text-[#ea2132] tracking-wider">
                      ${price.toLocaleString()} DA
                    </span>
                    <span class="font-headline text-lg sm:text-xl font-bold text-neutral-400 line-through tracking-wider">
                      ${originalPrice.toLocaleString()} DA
                    </span>
                  </div>
                </div>

                <div class="flex items-center gap-2 mt-2">
                  <span class="px-2 py-0.5 bg-[#ea2132] text-white text-[10px] font-condensed font-black tracking-widest uppercase">
                    SAVE ${discountPercent}%
                  </span>
                  <span class="text-xs font-condensed font-bold uppercase tracking-wider text-neutral-600">
                    SPECIAL LAUNCH PRICE • ALL 58 WILAYAS
                  </span>
                </div>
              </div>

              <!-- Flavor Selector (Matching Image 1: "FLAVOR (2)" + "20 Servings") -->
              <div class="pt-4 border-t border-neutral-200">
                <div class="flex items-center justify-between mb-3 text-xs font-condensed font-bold uppercase tracking-wider text-neutral-800">
                  <span class="font-black text-sm text-black">FLAVOR (3)</span>
                  <span class="text-neutral-500 font-bold">20 SERVINGS PER TUB</span>
                </div>

                <!-- Flavor Options Grid -->
                <div class="space-y-2">
                  ${flavors.map(flavor => {
                    const isSelected = state.selectedFlavor === flavor.name;
                    return `
                      <button 
                        class="pdp-flavor-btn w-full p-3 flex items-center justify-between border transition-all cursor-pointer text-left ${isSelected ? 'border-black bg-neutral-50 ring-1 ring-black' : 'border-neutral-200 hover:border-neutral-400 bg-white'}"
                        data-flavor="${flavor.name}"
                      >
                        <div class="flex items-center space-x-3">
                          <span class="w-3.5 h-3.5 rounded-full flex items-center justify-center border ${isSelected ? 'border-black' : 'border-neutral-300'}">
                            ${isSelected ? '<span class="w-2 h-2 rounded-full bg-black"></span>' : ''}
                          </span>
                          <div>
                            <span class="font-headline text-sm font-black uppercase tracking-wider text-black block">
                              ${flavor.name}
                            </span>
                            <span class="text-[10px] font-condensed font-bold uppercase tracking-widest text-neutral-500">
                              ${flavor.badge}
                            </span>
                          </div>
                        </div>

                        <span class="w-3 h-3 rounded-full" style="background-color: ${flavor.color};" title="${flavor.name}"></span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Quantity Selector -->
              <div class="pt-4 border-t border-neutral-200 flex items-center justify-between">
                <span class="text-xs font-condensed font-black uppercase tracking-wider text-black">QUANTITY</span>
                <div class="flex items-center border border-neutral-300 bg-white">
                  <button 
                    id="pdp-qty-minus" 
                    class="w-10 h-10 flex items-center justify-center text-lg font-bold text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                    ${state.quantity <= 1 ? 'disabled opacity-30 cursor-not-allowed' : ''}
                  >
                    -
                  </button>
                  <span id="pdp-qty-value" class="w-12 text-center font-headline font-black text-base text-black">
                    ${state.quantity}
                  </span>
                  <button 
                    id="pdp-qty-plus" 
                    class="w-10 h-10 flex items-center justify-center text-lg font-bold text-black hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <!-- ============================================================== -->
              <!-- ACTION BUTTONS: BUY NOW & ADD TO CART (User's Exact Request) -->
              <!-- ============================================================== -->
              <div class="space-y-3 pt-2">
                
                <!-- 1. BUY NOW (Instant Direct Order across 58 Wilayas) -->
                <button 
                  id="pdp-buy-now-btn" 
                  class="w-full py-4 bg-[#e5ff00] text-black border-2 border-black font-headline font-black text-base uppercase tracking-[0.18em] hover:bg-black hover:text-[#e5ff00] transition-all cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                  </svg>
                  <span>BUY NOW • اشتري الآن (${(price * state.quantity).toLocaleString()} DA)</span>
                </button>

                <!-- 2. ADD TO CART (Adds to Slide-out Cart Drawer) -->
                <button 
                  id="pdp-add-to-cart-btn" 
                  class="w-full py-4 bg-black text-white font-headline font-black text-base uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                  </svg>
                  <span>ADD TO CART</span>
                </button>

              </div>

              <!-- Fast Shipping & Payment Trust Badges (Algerian 58 Wilayas) -->
              <div class="p-3.5 bg-neutral-50 border border-neutral-200/80 rounded-none space-y-2 text-xs font-condensed">
                <div class="flex items-center gap-2 text-neutral-800 font-bold">
                  <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="16" height="13" x="1" y="3" rx="2"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  <span>التوصيل متوفر لجميع الـ 58 ولاية (24 - 48 ساعة حتى باب منزلك)</span>
                </div>
                <div class="flex items-center gap-2 text-neutral-800 font-bold">
                  <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                  <span>الدفع عند الاستلام بعد معاينة طلبك (Paiement à la livraison)</span>
                </div>
                <div class="flex items-center gap-2 text-neutral-800 font-bold">
                  <svg class="w-4 h-4 text-emerald-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span>ضمان أصالة المنتجات 100% مع الباركود وتاريخ الصلاحية الرسمي</span>
                </div>
              </div>

              <!-- Accordions (Matching Image 2: Suggested Use & Supplement Facts) -->
              <div class="border-t border-neutral-200 divide-y divide-neutral-200 pt-2">
                
                <!-- ACCORDION 1: SUGGESTED USE -->
                <div>
                  <button 
                    id="pdp-toggle-suggested" 
                    class="w-full py-4 flex items-center justify-between text-left font-headline font-black text-sm tracking-wider uppercase text-black hover:text-neutral-600 transition-colors cursor-pointer"
                  >
                    <span>SUGGESTED USE</span>
                    <svg class="w-4 h-4 transition-transform ${state.isSuggestedUseOpen ? 'rotate-90' : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </button>
                  ${state.isSuggestedUseOpen ? `
                    <div class="pb-4 text-xs font-body text-neutral-600 leading-relaxed space-y-2">
                      <p>Mix 1 scoop of ADEM LEGEND® with 250ml - 300ml of cold water or your favorite beverage 20 to 30 minutes prior to training.</p>
                      <p class="font-bold text-neutral-800">Beginners:</p>
                      <p>Start with 1/2 scoop to assess individual tolerance before advancing to a full scoop. Do not exceed 2 scoops per 24-hour period. Stay hydrated during workouts.</p>
                    </div>
                  ` : ''}
                </div>

                <!-- ACCORDION 2: SUPPLEMENT FACTS -->
                <div>
                  <button 
                    id="pdp-toggle-nutrition" 
                    class="w-full py-4 flex items-center justify-between text-left font-headline font-black text-sm tracking-wider uppercase text-black hover:text-neutral-600 transition-colors cursor-pointer"
                  >
                    <span>SUPPLEMENT FACTS</span>
                    <span class="text-lg font-bold">${state.isNutritionFactsOpen ? '−' : '+'}</span>
                  </button>
                  ${state.isNutritionFactsOpen ? `
                    <div class="pb-4">
                      <div class="p-4 bg-neutral-50 border border-neutral-200 text-xs">
                        <div class="font-headline font-black text-sm border-b-2 border-black pb-1 mb-2">
                          SUPPLEMENT FACTS • 1 SCOOP (14.5G)
                        </div>
                        <div class="text-[10px] text-neutral-500 mb-2">Servings Per Container: 20</div>
                        
                        <table class="w-full text-left font-condensed">
                          <thead>
                            <tr class="border-b border-black text-[10px] font-black uppercase text-neutral-700">
                              <th class="py-1">ACTIVE MATRIX</th>
                              <th class="py-1 text-right">AMOUNT</th>
                              <th class="py-1 text-right">% DV*</th>
                            </tr>
                          </thead>
                          <tbody class="divide-y divide-neutral-200 text-xs">
                            <tr><td class="py-1 font-bold">Vitamin C (Ascorbic Acid)</td><td class="text-right py-1">500 mg</td><td class="text-right py-1">556%</td></tr>
                            <tr class="bg-neutral-100/60"><td class="py-1 font-black">L-Citrulline (Fermented)</td><td class="text-right py-1 font-bold">4,000 mg</td><td class="text-right py-1">†</td></tr>
                            <tr><td class="py-1 font-black">Beta-Alanine</td><td class="text-right py-1 font-bold">3,200 mg</td><td class="text-right py-1">†</td></tr>
                            <tr><td class="py-1">Betaine Anhydrous</td><td class="text-right py-1">2,500 mg</td><td class="text-right py-1">†</td></tr>
                            <tr><td class="py-1">L-Tyrosine</td><td class="text-right py-1">1,000 mg</td><td class="text-right py-1">†</td></tr>
                            <tr class="bg-neutral-100/60"><td class="py-1 font-black">Natural Caffeine (Coffee Bean)</td><td class="text-right py-1 font-bold">250 mg</td><td class="text-right py-1">†</td></tr>
                            <tr><td class="py-1">AstraGin® Root Extract</td><td class="text-right py-1">50 mg</td><td class="text-right py-1">†</td></tr>
                          </tbody>
                        </table>
                        <div class="text-[9px] text-neutral-400 mt-2">* % Daily Value based on 2,000 calorie diet. † Daily Value not established.</div>
                      </div>
                    </div>
                  ` : ''}
                </div>

              </div>

              <!-- Dietary Tags (Matching Image 2 footer) -->
              <div class="flex flex-wrap items-center gap-3 pt-3 text-[10px] sm:text-xs font-condensed font-black tracking-wider text-neutral-700 uppercase">
                <span class="flex items-center gap-1"><span class="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center text-[8px]">✔</span> VEGAN FRIENDLY</span>
                <span class="flex items-center gap-1"><span class="px-1 bg-black text-white text-[8px] font-bold">SF</span> SOY FREE</span>
                <span class="flex items-center gap-1"><span class="px-1 bg-black text-white text-[8px] font-bold">GF</span> GLUTEN FREE</span>
                <span class="flex items-center gap-1"><span class="w-4 h-4 rounded-full border border-black text-black flex items-center justify-center text-[9px] font-bold">0</span> SUGAR FREE</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <!-- Quick Checkout / Buy Now Modal (Fast Order across 58 Wilayas) -->
      ${state.isBuyNowModalOpen ? `
        <div id="buy-now-modal-overlay" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div class="bg-white text-black max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-black relative max-h-[90vh] overflow-y-auto">
            
            <button id="buy-now-close-btn" class="absolute top-4 right-4 text-neutral-400 hover:text-black transition-colors cursor-pointer">
              <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            <div class="flex items-center gap-2 mb-4">
              <span class="px-2 py-0.5 bg-[#e5ff00] text-black font-headline font-black text-xs uppercase tracking-wider">⚡ FAST CHECKOUT</span>
              <span class="text-xs font-condensed font-bold text-neutral-500 uppercase">الدفع عند الاستلام</span>
            </div>

            <h3 class="font-headline text-2xl font-black uppercase tracking-wide mb-2">
              CONFIRM YOUR ORDER • تأكيد طلبك
            </h3>

            <!-- Item summary -->
            <div class="p-3 bg-neutral-100 border border-neutral-200 flex items-center gap-3 mb-5">
              <img src="/images/product-legend.svg" alt="Product" class="w-14 h-14 object-contain bg-white p-1 border border-neutral-200 flex-shrink-0" />
              <div class="flex-1">
                <div class="font-headline font-black text-sm uppercase">ADEM LEGEND® PRE-WORKOUT</div>
                <div class="text-xs font-condensed text-neutral-600 font-bold">${state.selectedFlavor} • QTY: ${state.quantity}</div>
                <div class="font-headline font-black text-sm text-[#ea2132] mt-0.5">${(price * state.quantity).toLocaleString()} DA</div>
              </div>
            </div>

            <!-- Customer Details Form -->
            <form id="pdp-order-form" class="space-y-4">
              <div>
                <label class="block text-xs font-condensed font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  FULL NAME / الاسم الكامل *
                </label>
                <input 
                  type="text" 
                  id="order-name" 
                  required 
                  placeholder="محمد بن علي" 
                  class="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 focus:border-black focus:outline-none text-sm font-medium"
                />
              </div>

              <div>
                <label class="block text-xs font-condensed font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  PHONE NUMBER / رقم الهاتف *
                </label>
                <input 
                  type="tel" 
                  id="order-phone" 
                  required 
                  placeholder="06 / 07 / 05 XX XX XX XX" 
                  class="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 focus:border-black focus:outline-none text-sm font-medium font-mono"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-condensed font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    WILAYA / الولاية (58 ولاية) *
                  </label>
                  <select 
                    id="order-wilaya" 
                    required 
                    class="w-full px-3 py-2.5 bg-neutral-50 border border-neutral-300 focus:border-black focus:outline-none text-sm font-medium cursor-pointer"
                  >
                    ${ALGERIAN_WILAYAS.map(w => `<option value="${w}">${w}</option>`).join('')}
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-condensed font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    COMMUNE / البلدية *
                  </label>
                  <input 
                    type="text" 
                    id="order-commune" 
                    required 
                    placeholder="مثال: باب الزوار / الحراش" 
                    class="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 focus:border-black focus:outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <!-- Price Breakdown -->
              <div class="pt-3 border-t border-neutral-200 space-y-1.5 text-xs font-condensed">
                <div class="flex justify-between text-neutral-600 font-bold">
                  <span>سعر المنتج (Subtotal):</span>
                  <span>${(price * state.quantity).toLocaleString()} DA</span>
                </div>
                <div class="flex justify-between text-neutral-600 font-bold">
                  <span>سعر التوصيل (Shipping):</span>
                  <span>600 DA (جميع الولايات)</span>
                </div>
                <div class="flex justify-between text-sm font-headline font-black text-black pt-1 border-t border-neutral-200">
                  <span>المجموع النهائي (Total Cash on Delivery):</span>
                  <span class="text-[#ea2132]">${(price * state.quantity + 600).toLocaleString()} DA</span>
                </div>
              </div>

              <button 
                type="submit" 
                class="w-full py-4 bg-black text-[#e5ff00] hover:bg-[#e5ff00] hover:text-black border-2 border-black font-headline font-black text-base uppercase tracking-[0.16em] transition-colors cursor-pointer shadow-lg mt-4"
              >
                CONFIRM ORDER • تأكيد الطلب
              </button>
            </form>

          </div>
        </div>
      ` : ''}

    </div>
  `;
}
