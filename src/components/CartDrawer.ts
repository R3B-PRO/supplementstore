export interface CartItem {
  id: string;
  name: string;
  flavor: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartDrawerState {
  isOpen: boolean;
  items: CartItem[];
  freeShippingThreshold: number;
}

export const RECOMMENDED_PRODUCTS = [
  {
    id: 'adem-creatine-on-634g',
    name: 'ON® CRÉATINE 634G',
    subtitle: '100% PURE MICRONIZED',
    flavor: 'UNFLAVORED',
    price: 9500,
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794409036229-f71eee2e-8554-4d75-91ec-a651c500a5fe.webp',
    dots: ['#000000', '#2563eb', '#10b981']
  },
  {
    id: 'adem-ashwagandha-ksm66',
    name: 'ASHWAGANDHA KSM-66®',
    subtitle: '60 VEG CAPSULES',
    flavor: 'KSM-66 ROOT EXTRACT',
    price: 5900,
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794171661241-1aa129cc-09d3-435b-9bf7-942503fd73e1.webp',
    dots: ['#f59e0b', '#10b981', '#3b82f6']
  },
  {
    id: 'adem-mass-gainer-neo-15kg',
    name: 'NEO LABS® GAINER 1.5KG',
    subtitle: 'HYPERCALORIC BULK',
    flavor: 'TRIPLE CHOCOLATE',
    price: 4800,
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794160923205-066d4c03-3e83-429f-88cd-82d8371587d0.webp',
    dots: ['#6d4c41', '#f59e0b', '#000000']
  },
  {
    id: 'adem-zinc-galvanize-20mg',
    name: 'GALVANIZE® ZINC 20MG',
    subtitle: '100 HIGH POTENCY TABS',
    flavor: 'IMMUNITY & T-BOOST',
    price: 4500,
    image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1792435183603-623bf2d9-4b2a-4e25-8e05-efc8abb478ad.webp',
    dots: ['#06b6d4', '#ef4444', '#7c3aed']
  }
];

export function renderCartDrawer(state: CartDrawerState): string {
  const subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, state.freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / state.freeShippingThreshold) * 100);

  return `
    <!-- Cart Backdrop Overlay -->
    <div 
      id="cart-drawer-overlay" 
      class="fixed inset-0 bg-black/65 backdrop-blur-[3px] z-50 transition-opacity duration-300 ${state.isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}"
    >
      <!-- White Minimalist Side Drawer Panel -->
      <div 
        id="cart-drawer-panel"
        class="fixed top-0 right-0 bottom-0 w-full max-w-[420px] sm:max-w-[440px] bg-white text-neutral-900 border-l border-neutral-200 flex flex-col justify-between transition-transform duration-300 ease-out transform ${state.isOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl z-50"
      >
        
        <!-- 1. Header: MY CART & Close Button -->
        <div class="px-5 py-4 border-b border-neutral-200 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <h3 class="font-headline font-black text-lg sm:text-xl tracking-wider uppercase text-black">
              MY CART
            </h3>
            ${state.items.length > 0 ? `
              <span class="text-xs font-condensed font-bold bg-black text-white px-2 py-0.5 rounded-full">
                ${state.items.reduce((acc, i) => acc + i.quantity, 0)} ITEMS
              </span>
            ` : ''}
          </div>
          <button id="cart-drawer-close" class="p-1.5 text-neutral-800 hover:text-black transition-colors cursor-pointer" aria-label="Close Cart">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
            </svg>
          </button>
        </div>

        <!-- 2. Free Shipping Progress Bar Banner -->
        <div class="bg-neutral-50 px-5 py-3 border-b border-neutral-200">
          <div class="flex items-center justify-between text-xs font-condensed font-bold tracking-wider mb-1.5">
            <span class="uppercase text-neutral-800 text-[11px] sm:text-xs">
              ${remainingForFreeShipping > 0 
                ? `ADD ${remainingForFreeShipping.toLocaleString()} DA FOR FREE DELIVERY IN ALGERIA ⚡` 
                : 'YOU UNLOCKED FREE DELIVERY ACROSS 58 WILAYAS! 🎉'}
            </span>
            <span class="text-black font-sans font-bold text-[11px]">${Math.round(freeShippingProgress)}%</span>
          </div>
          <div class="w-full h-1.5 bg-neutral-200 overflow-hidden rounded-none">
            <div class="h-full bg-black transition-all duration-500" style="width: ${freeShippingProgress}%"></div>
          </div>
        </div>

        <!-- 3. Scrollable Body: Cart Items + WE RECOMMEND THESE -->
        <div class="flex-1 overflow-y-auto px-5 py-3 divide-y divide-neutral-200">
          
          <!-- Items List / Empty State -->
          <div class="pb-4">
            ${state.items.length === 0 ? `
              <div class="py-10 text-center">
                <p class="font-bold text-black text-base mb-1">Your cart is empty!</p>
                <a href="#trending-supplements" class="font-bold text-black underline text-sm tracking-wide hover:text-[#ff4757] transition-colors" onclick="document.getElementById('cart-drawer-close')?.click();">
                  Shop Now
                </a>
              </div>
            ` : `
              <div class="space-y-4 pt-1">
                ${state.items.map(item => `
                  <div class="cart-item-card flex gap-3.5 items-center justify-between py-2">
                    <!-- Thumbnail with clean light background -->
                    <div class="w-16 h-16 sm:w-18 sm:h-18 bg-neutral-50 border border-neutral-200 flex-shrink-0 flex items-center justify-center p-1 overflow-hidden">
                      <img src="${item.image}" alt="${item.name}" class="w-full h-full object-contain"/>
                    </div>

                    <!-- Item Info -->
                    <div class="flex-1 min-w-0 pr-2">
                      <div class="flex items-start justify-between gap-1">
                        <h5 class="font-headline font-black text-sm tracking-wide text-black uppercase leading-tight truncate">
                          ${item.name}
                        </h5>
                        <button class="cart-item-remove text-neutral-400 hover:text-black text-xs p-0.5 cursor-pointer flex-shrink-0" data-id="${item.id}" title="Remove Item">
                          ✕
                        </button>
                      </div>
                      <p class="text-[11px] font-condensed tracking-wide text-neutral-500 uppercase mt-0.5 truncate">
                        ${item.flavor}
                      </p>

                      <div class="flex items-center justify-between mt-2">
                        <!-- Minimalist Quantity Selector matching Ghost -->
                        <div class="flex items-center border border-neutral-300 bg-white">
                          <button class="cart-qty-btn px-2 py-0.5 text-xs text-neutral-600 hover:text-black font-bold cursor-pointer" data-id="${item.id}" data-action="decrease">-</button>
                          <span class="px-2 py-0.5 text-xs font-condensed font-bold text-black min-w-[16px] text-center">${item.quantity}</span>
                          <button class="cart-qty-btn px-2 py-0.5 text-xs text-neutral-600 hover:text-black font-bold cursor-pointer" data-id="${item.id}" data-action="increase">+</button>
                        </div>
                        <span class="font-condensed font-black text-sm text-black tracking-wider">
                          ${(item.price * item.quantity).toLocaleString()} DA
                        </span>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>

          <!-- 4. Ghost Style Recommendations: "WE RECOMMEND THESE" -->
          <div class="pt-5 pb-4">
            <h4 class="font-headline font-black text-sm tracking-[0.08em] uppercase text-black mb-3.5">
              WE RECOMMEND THESE
            </h4>
            
            <div class="space-y-3.5">
              ${RECOMMENDED_PRODUCTS.map(rec => `
                <div class="flex items-center justify-between gap-3 p-2 hover:bg-neutral-50/80 transition-colors">
                  <!-- Product Image -->
                  <div class="w-14 h-14 bg-neutral-50 border border-neutral-150 flex-shrink-0 flex items-center justify-center p-1">
                    <img src="${rec.image}" alt="${rec.name}" class="w-full h-full object-contain" />
                  </div>

                  <!-- Details -->
                  <div class="flex-1 min-w-0">
                    <h5 class="font-headline font-black text-xs sm:text-[13px] tracking-wide text-black uppercase leading-tight truncate">
                      ${rec.name}
                    </h5>
                    ${rec.subtitle ? `
                      <p class="text-[10px] font-condensed font-bold text-neutral-500 uppercase tracking-tight">${rec.subtitle}</p>
                    ` : ''}
                    <p class="text-xs font-condensed font-bold text-black mt-0.5">
                      ${rec.price.toLocaleString()} DA
                    </p>
                    <!-- Flavor Dots Matching Ghost Screenshot -->
                    <div class="flex items-center gap-1.5 mt-1.5">
                      ${rec.dots.map(color => `
                        <span class="w-2.5 h-2.5 rounded-full border border-black/10 inline-block" style="background-color: ${color};"></span>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Ghost Electric Highlighter Neon Yellow "ADD +" Button -->
                  <button 
                    class="rec-add-btn px-4 py-2 bg-[#e5ff00] text-black font-headline font-black text-xs tracking-wider uppercase rounded-none hover:bg-black hover:text-[#e5ff00] transition-colors flex-shrink-0 shadow-sm cursor-pointer"
                    data-rec-id="${rec.id}"
                    data-rec-name="${rec.name}"
                    data-rec-price="${rec.price}"
                    data-rec-flavor="${rec.flavor}"
                    data-rec-image="${rec.image}"
                  >
                    ADD +
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

        <!-- 5. Footer / Checkout Area (When Cart Has Items) -->
        ${state.items.length > 0 ? `
          <div class="p-5 border-t border-neutral-200 bg-white space-y-3">
            <div class="flex items-center justify-between text-neutral-600 text-xs font-condensed tracking-wider">
              <span class="font-bold text-black uppercase">SUBTOTAL</span>
              <span class="text-black font-headline font-black text-xl tracking-wider">${subtotal.toLocaleString()} DA</span>
            </div>
            <p class="text-[10px] text-neutral-400 uppercase tracking-widest text-center font-condensed">
              TAXES & DELIVERY CALCULATED AT CHECKOUT • PAYMENT ON DELIVERY (COD)
            </p>
            <button 
              id="checkout-btn"
              class="w-full py-4 bg-black text-white font-headline font-black tracking-[0.16em] text-base uppercase rounded-none hover:bg-[#e5ff00] hover:text-black transition-all duration-200 shadow-md cursor-pointer"
            >
              CHECKOUT NOW • ${subtotal.toLocaleString()} DA
            </button>
          </div>
        ` : `
          <div class="p-4 border-t border-neutral-200 bg-neutral-50 text-center">
            <p class="text-xs font-condensed font-bold text-neutral-500 uppercase tracking-wider">
              FREE DELIVERY APPLIES TO ORDERS OVER ${state.freeShippingThreshold.toLocaleString()} DA
            </p>
          </div>
        `}

      </div>
    </div>
  `;
}
