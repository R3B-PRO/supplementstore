/**
 * Category Grid Component
 * Exactly matches Ghost Lifestyle layout with custom user titles:
 * - BEST SELLERS
 * - BUNDLES
 * - SHOP BY GOAL
 * - NEW ARRIVALS
 * - Crisp white background behind cards (bg-white)
 */

export interface CategoryCard {
  id: string;
  title: string;
  subtext: string;
  link: string;
  image: string;
  disclaimer?: string;
  tag?: string;
}

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'supplements',
    title: 'SUPPLEMENTS',
    subtext: 'SHOP NOW',
    link: '#supplements',
    image: '/images/cat-supplements.jpg'
  },
  {
    id: 'bundles',
    title: 'BUNDLES',
    subtext: 'SHOP NOW',
    link: '#bundles',
    image: '/images/cat-bundles.jpg',
    disclaimer: '*These statements have not been evaluated by the FDA. This product is not intended to diagnose, treat, cure, or prevent any disease.'
  },
  {
    id: 'promo',
    title: 'PROMO',
    subtext: 'SHOP NOW',
    link: '#promo',
    image: '/images/cat-promo.jpg'
  },
  {
    id: 'your-goals',
    title: 'YOUR GOALS',
    subtext: 'SHOP NOW',
    link: '#your-goals',
    image: '/images/cat-your-goals.jpg'
  }
];

export function renderCategoryGrid(): string {
  return `
    <section id="categories-section" class="w-full bg-white pt-[2px] pb-[2px] select-none">
      <div class="w-full px-[2px] sm:px-2">
        
        <!-- 2-Column on Mobile, 4-Column on Desktop (True Squares 'aspect-square' matching Ghost Mobile Reference 1:1) -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-[2px] sm:gap-2">
          ${CATEGORIES.map((cat, idx) => `
            <a 
              href="${cat.link}" 
              class="category-card stagger-${idx + 1} group relative block aspect-square sm:aspect-auto sm:h-[360px] md:h-[480px] lg:h-[620px] overflow-hidden bg-neutral-900 cursor-pointer shadow-none hover:shadow-xl transition-shadow duration-300"
              data-category="${cat.id}"
            >
              <!-- Card Background Image with Smooth Zoom Hover Effect -->
              <div 
                class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                style="background-image: url('${cat.image}');"
              >
              </div>

              <!-- Clean Vignette Gradient for Text Contrast matching Ghost Screenshot 2 -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10 transition-opacity duration-300 group-hover:from-black/95"></div>

              <!-- Centered Text Bottom Content (1:1 with Ghost reference image 2) -->
              <div class="absolute inset-x-0 bottom-0 z-20 p-2.5 sm:p-5 flex flex-col items-center justify-end text-center">
                
                <!-- Category Title in Ultra-Bold Condensed Font (Prominent, crisp, drop-shadow) -->
                <h3 class="font-headline text-[20px] xs:text-[23px] sm:text-3xl lg:text-4xl xl:text-5xl font-black uppercase text-white tracking-wide leading-none transition-transform duration-300 group-hover:-translate-y-1 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  ${cat.title}
                </h3>

                <!-- Subtext Link: SHOP NOW with clean underline (No clutter, exact match to Ghost Image 2) -->
                <div class="mt-1 sm:mt-2 flex items-center justify-center text-white/95 group-hover:text-white transition-colors">
                  <span class="font-headline font-bold text-[10px] sm:text-xs md:text-sm tracking-[0.16em] sm:tracking-[0.2em] uppercase border-b border-white pb-0.5">
                    ${cat.subtext}
                  </span>
                </div>

                <!-- FDA Disclaimer for Bundles (Subtle on tablet/desktop, clean on mobile) -->
                ${cat.disclaimer ? `
                  <p class="hidden sm:block mt-2.5 text-[8px] sm:text-[9px] text-neutral-400/80 leading-tight max-w-[260px] text-center font-sans tracking-tight">
                    ${cat.disclaimer}
                  </p>
                ` : ''}

              </div>
            </a>
          `).join('')}
        </div>

      </div>
    </section>
  `;
}
