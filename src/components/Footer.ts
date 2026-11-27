export function renderFooter(): string {
  return `
    <!-- Official Delivery Partner Strip: LIVRAISON ASSURÉE PAR NOEST-DZ -->
    <div class="w-full bg-white border-t border-neutral-200 py-5 px-4 select-none">
      <div class="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        <span class="font-headline font-bold text-[11px] sm:text-xs uppercase tracking-[0.18em] text-neutral-500">
          LIVRAISON ASSURÉE PAR
        </span>

        <div class="inline-flex items-center gap-3.5 px-5 py-2.5 rounded-xl bg-[#FAFAFA] border border-neutral-200/90 shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
          <!-- NOEST Emblem + Wordmark -->
          <div class="flex items-center gap-2">
            <svg class="w-7 h-7 shrink-0" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="18" cy="18" r="16" fill="#1E3A8A"/>
              <path d="M8 25C12 18 19 13 29 12" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M11 27C15 21 21 17 28 16.5" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M18 10L22.5 14.5L18 19" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="flex flex-col leading-none">
              <span class="font-headline font-black text-sm tracking-tight text-[#1E3A8A]">NOEST</span>
              <span class="text-[7px] font-bold uppercase tracking-wider text-red-600">COURRIER &amp; COLIS EXPRESS</span>
            </div>
          </div>

          <span class="h-5 w-px bg-neutral-300"></span>

          <span class="font-headline font-black text-sm sm:text-base tracking-[0.06em] text-neutral-900">
            NOEST-DZ
          </span>
        </div>
      </div>
    </div>

    <!-- Main Dark Editorial Footer: AdemNutrition Algérie -->
    <footer id="main-footer" class="w-full bg-[#0A0A0B] text-white pt-14 sm:pt-16 pb-10 select-none">
      <div class="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">

        <!-- Brand Header -->
        <div class="pb-10 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <a href="#hero-section" class="inline-block font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-white hover:opacity-90 transition-opacity">
              AdemNutrition
            </a>
            <p class="mt-2 font-headline text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-neutral-400">
              FUEL YOUR AMBITION &mdash; ALGÉRIE
            </p>
          </div>

          <!-- Social Media Icons -->
          <div class="flex items-center gap-4">
            <a href="https://instagram.com/adem_nutrition" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 transition-all" aria-label="Instagram">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 transition-all" aria-label="Facebook">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 transition-all" aria-label="TikTok">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.5 6.26 6.26 0 0 0 1.93-4.49V8.69a8.18 8.18 0 0 0 4.79 1.52V6.75a4.85 4.85 0 0 1-.95-.06z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Contact, Stores & Quick Navigation Grid -->
        <div class="py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 border-b border-white/10">
          
          <!-- CONTACT -->
          <div>
            <h3 class="font-headline text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-4">
              CONTACT
            </h3>
            <div class="flex flex-col gap-2.5 text-sm sm:text-[15px] font-medium text-neutral-200">
              <a href="tel:+213541368216" class="inline-flex items-center gap-2.5 hover:text-[#e5ff00] transition-colors w-fit">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span dir="ltr">+213 541 36 82 16</span>
              </a>
              <a href="tel:+213791765369" class="inline-flex items-center gap-2.5 hover:text-[#e5ff00] transition-colors w-fit">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span dir="ltr">+213 791 76 53 69</span>
              </a>
            </div>
          </div>

          <!-- NOS MAGASINS -->
          <div>
            <h3 class="font-headline text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-4">
              NOS MAGASINS
            </h3>
            <div class="flex flex-col gap-2.5 text-sm sm:text-[15px] font-medium text-neutral-200">
              <div class="inline-flex items-center gap-2.5">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Dar El Beida, Alger</span>
              </div>
              <div class="inline-flex items-center gap-2.5">
                <svg class="w-4 h-4 text-neutral-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>Sidi Yahia, Alger</span>
              </div>
            </div>
          </div>

          <!-- BOUTIQUE -->
          <div>
            <h3 class="font-headline text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-4">
              BOUTIQUE
            </h3>
            <ul class="flex flex-col gap-2 text-sm text-neutral-300">
              <li><a href="#trending-supplements" class="hover:text-white transition-colors">Trending Supplements</a></li>
              <li><a href="#trending-bundles" class="hover:text-white transition-colors">Bundles &amp; Packs</a></li>
              <li><a href="#nutrition-blog" class="hover:text-white transition-colors">Science Journal</a></li>
            </ul>
          </div>

          <!-- LIVRAISON & PAIEMENT -->
          <div>
            <h3 class="font-headline text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-4">
              LIVRAISON &amp; GARANTIE
            </h3>
            <ul class="flex flex-col gap-2 text-sm text-neutral-300">
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>69 Wilayas via NOEST-DZ</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Paiement à la livraison (COD)</span>
              </li>
              <li class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>100% Authentique &amp; Scellé</span>
              </li>
            </ul>
          </div>

        </div>

        <!-- Bottom Copyright Row -->
        <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>&copy; 2026 AdemNutrition &mdash; Algérie. Tous droits réservés.</p>
          <div class="flex items-center gap-4">
            <a href="#terms" class="hover:text-neutral-300 transition-colors">Conditions</a>
            <span class="text-neutral-700">|</span>
            <a href="#privacy" class="hover:text-neutral-300 transition-colors">Confidentialité</a>
          </div>
        </div>

        <!-- Studio Signature Card (tahat.) -->
        <div class="mt-8 rounded-2xl bg-[#111114] border border-white/10 px-6 py-6 sm:px-8 sm:py-7 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          <!-- Top Recognition Line -->
          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-[13px] font-medium text-neutral-300 pb-5 border-b border-white/10">
            <span class="inline-flex items-center gap-1.5">
              <span aria-hidden="true">🏆</span>
              <span>Award-Winning Design</span>
            </span>
            <span class="text-neutral-600 hidden sm:inline">|</span>
            <span class="inline-flex items-center gap-1.5">
              <span aria-hidden="true">🇩🇿</span>
              <span>Made in Algeria</span>
            </span>
          </div>

          <!-- Studio Identity & WhatsApp CTA -->
          <div class="pt-5 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <div class="flex flex-col sm:flex-row items-center gap-4">
              <div class="bg-black rounded-xl px-3.5 py-2 border border-white/10 flex items-center justify-center shrink-0">
                <img
                  src="/images/tahat-logo.jpg"
                  alt="tahat. Studio Logo"
                  class="h-8 sm:h-9 w-auto object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <div class="font-headline font-bold text-base text-white tracking-tight flex items-center justify-center sm:justify-start gap-1">
                  <span>tahat.</span>
                  <span class="text-[11px] font-sans font-medium text-neutral-400">Studio</span>
                </div>
                <p class="text-xs text-neutral-400 mt-0.5">
                  Premium Web Experiences Since 2023
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/213552864430"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black hover:bg-[#1D4ED8] hover:text-white font-headline font-bold text-xs uppercase tracking-wider transition-colors duration-200 shrink-0"
            >
              <span>Visit Studio</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

      </div>
    </footer>
  `;
}
