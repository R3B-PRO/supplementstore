export interface PromoModalState {
  isOpen: boolean;
  email: string;
  isSubscribed: boolean;
  isCopied: boolean;
  promoCode: string;
}

export const defaultPromoModalState: PromoModalState = {
  isOpen: true,
  email: '',
  isSubscribed: false,
  isCopied: false,
  promoCode: 'ADEM30'
};

// Subtle dark streetwear graffiti SVG pattern matching Ghost Black Friday aesthetic
const GRAFFITI_BG_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" viewBox="0 0 420 420">
  <rect width="420" height="420" fill="#0c0c0e"/>
  <g fill="none" stroke="#1e1e24" stroke-width="2" font-family="Impact, Arial Black, sans-serif" font-weight="900">
    <text x="15" y="55" font-size="34" transform="rotate(-12 15 55)" fill="#16161b" stroke="none">LEGENDARY</text>
    <text x="210" y="75" font-size="28" transform="rotate(8 210 75)" stroke="#1d1d23">BE SEEN</text>
    <text x="30" y="140" font-size="44" transform="rotate(-5 30 140)" fill="#15151a" stroke="none">ADEM</text>
    <text x="180" y="165" font-size="24" transform="rotate(-18 180 165)" fill="#17171d" stroke="none">WORK HARDER</text>
    <text x="20" y="235" font-size="26" transform="rotate(6 20 235)" stroke="#1c1c22">PLAY HARDER</text>
    <text x="200" y="250" font-size="38" transform="rotate(-8 200 250)" fill="#15151a" stroke="none">LEGEND</text>
    <text x="35" y="320" font-size="30" transform="rotate(-10 35 320)" stroke="#1e1e24">NO EXCUSES</text>
    <text x="215" y="340" font-size="32" transform="rotate(11 215 340)" fill="#16161b" stroke="none">69 WILAYAS</text>
    <text x="60" y="395" font-size="24" transform="rotate(-4 60 395)" fill="#18181e" stroke="none">SEIZE THE DAY</text>
    <circle cx="350" cy="120" r="24" stroke="#1b1b21" stroke-width="2"/>
    <path d="M135 80 L150 95 L130 105 Z" stroke="#1c1c22"/>
  </g>
</svg>
`);

export function renderPromoModal(state: PromoModalState): string {
  if (!state.isOpen) return '';

  return `
    <div 
      id="promo-modal-overlay" 
      class="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 animate-fade-in select-none"
    >
      <div 
        class="relative w-full h-full sm:h-auto sm:max-w-[460px] sm:min-h-[580px] bg-[#0c0c0e] text-white flex flex-col items-center justify-center px-6 py-12 sm:p-10 shadow-2xl border-0 sm:border border-neutral-800 overflow-hidden"
        style="background-image: url('data:image/svg+xml,${GRAFFITI_BG_SVG}'); background-size: 360px 360px;"
      >
        <!-- Subtle radial vignette so center content pops cleanly -->
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(12,12,14,0.88)_0%,rgba(12,12,14,0.45)_75%,rgba(12,12,14,0.85)_100%)] pointer-events-none"></div>

        <!-- Close Button (Top-Right) -->
        <button 
          id="promo-modal-close" 
          class="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-9 h-9 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
          aria-label="Close promotion"
        >
          <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <!-- Modal Inner Content -->
        <div class="relative z-10 w-full max-w-[360px] flex flex-col items-center text-center">
          
          <!-- Custom Streetwear Logo Badge (Matching Black Friday Ghost style) -->
          <div class="mb-4 flex flex-col items-center">
            <span class="inline-block px-3 py-1 bg-white text-black font-headline font-black text-xs sm:text-sm uppercase tracking-[0.2em] -rotate-2 shadow-lg">
              ADEM NUTRITION®
            </span>
            <span class="font-headline font-black text-2xl sm:text-3xl italic uppercase tracking-tight text-white mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              SPECIAL DROP
            </span>
          </div>

          ${!state.isSubscribed ? `
            <!-- STEP 1: EMAIL CAPTURE FORM -->
            <h2 class="font-headline font-black text-4xl sm:text-5xl uppercase tracking-tight text-white leading-none mb-3">
              GET 30% OFF
            </h2>

            <p class="font-headline font-bold text-xs sm:text-sm uppercase tracking-[0.12em] text-white/95 leading-snug mb-3 max-w-[310px]">
              KEEP UP WITH THE LATEST ADEM NEWS AND HOTTEST PRODUCT DROPS!
            </p>

            <p class="text-[10px] leading-relaxed text-neutral-400 mb-6 max-w-[320px]">
              *By entering your email and clicking the button, you unlock an exclusive 30% promo code valid across all 69 Wilayas of Algeria. View our <span class="text-[#ff2e4c] underline">Terms</span> & <span class="text-[#ff2e4c] underline">Privacy Policy</span>.
            </p>

            <form id="promo-modal-form" class="w-full space-y-3">
              <!-- White Email Input with Algerian Flag -->
              <div class="w-full bg-white text-black flex items-center px-3.5 py-3 shadow-lg border border-white focus-within:ring-2 focus-within:ring-[#ff2e4c]">
                <!-- Algerian Flag Icon (SVG for crisp cross-platform rendering) -->
                <div class="flex items-center gap-1.5 pr-3 mr-3 border-r border-neutral-200 flex-shrink-0" title="Algeria (DZ)">
                  <svg class="w-6 h-4 rounded-[2px] shadow-xs border border-neutral-200" viewBox="0 0 36 24">
                    <rect width="18" height="24" x="0" y="0" fill="#006233"/>
                    <rect width="18" height="24" x="18" y="0" fill="#ffffff"/>
                    <path d="M20.8 7.5a5.2 5.2 0 1 0 0 9 4.2 4.2 0 1 1 0-9z" fill="#d21034"/>
                    <polygon points="21.5,10.2 22.1,11.8 23.8,11.8 22.4,12.8 23,14.4 21.5,13.4 20,14.4 20.6,12.8 19.2,11.8 20.9,11.8" fill="#d21034"/>
                  </svg>
                  <span class="text-[10px] font-condensed font-black text-neutral-500">DZ</span>
                </div>

                <input 
                  type="email" 
                  id="promo-email-input" 
                  required 
                  value="${state.email}"
                  placeholder="Enter your email / البريد الإلكتروني" 
                  class="w-full bg-transparent text-black placeholder-neutral-400 text-sm font-medium focus:outline-none"
                />
              </div>

              <!-- Coral/Red Subscribe Button -->
              <button 
                type="submit" 
                class="w-full py-3.5 bg-[#ff2e4c] hover:bg-[#e61e3c] text-white font-headline font-black text-sm sm:text-base uppercase tracking-[0.18em] transition-colors cursor-pointer shadow-lg"
              >
                SUBSCRIBE • احصل على الكود
              </button>
            </form>
          ` : `
            <!-- STEP 2: PROMO CODE REVEAL & COPY -->
            <h2 class="font-headline font-black text-3xl sm:text-4xl uppercase tracking-tight text-[#e5ff00] leading-none mb-2">
              30% OFF UNLOCKED!
            </h2>
            <p class="text-xs sm:text-sm font-body text-neutral-200 mb-6">
              تم تفعيل كود الخصم الخاص بك! انسخ الكود واستخدمه عند إتمام الطلب:
            </p>

            <!-- Promo Code Copy Box -->
            <div class="w-full bg-neutral-900/95 border-2 border-dashed border-[#e5ff00] p-4 mb-5 flex items-center justify-between gap-3">
              <div class="text-left">
                <div class="text-[10px] font-condensed font-bold uppercase tracking-widest text-neutral-400">
                  YOUR PROMO CODE
                </div>
                <div id="promo-code-text" class="font-headline font-black text-2xl sm:text-3xl tracking-[0.18em] text-white">
                  ${state.promoCode}
                </div>
              </div>

              <button 
                id="promo-copy-btn" 
                class="px-4 py-2.5 ${state.isCopied ? 'bg-emerald-500 text-white' : 'bg-[#e5ff00] text-black hover:bg-white'} font-headline font-black text-xs uppercase tracking-widest transition-colors cursor-pointer flex-shrink-0"
              >
                ${state.isCopied ? 'COPIED ✓' : 'COPY CODE'}
              </button>
            </div>

            <button 
              id="promo-continue-btn" 
              class="w-full py-3.5 bg-[#ff2e4c] hover:bg-[#e61e3c] text-white font-headline font-black text-sm uppercase tracking-[0.18em] transition-colors cursor-pointer shadow-lg"
            >
              CONTINUE SHOPPING • أكمل التسوق
            </button>
          `}

        </div>
      </div>
    </div>
  `;
}
