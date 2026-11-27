/**
 * Instagram Reels Section ("Follow us @adem_nutrition")
 * Exact 1:1 visual match to Optimum Nutrition's clean 4-card 9:16 reel showcase:
 * - Clean full-bleed rounded-xl 9:16 cards (zero Instagram iframe chrome clutter on the card)
 * - Centered circular play button (▶) and floating white circular < / > arrows
 * - Clicking any card opens the official Instagram Reel embed player modal
 */

export interface ReelItem {
  id: string;
  shortcode: string;
  caption: string;
  thumbnail: string;
  instagramUrl: string;
}

export const ADEM_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    shortcode: 'DgN_DpXBPSL',
    caption: 'Adem Nutrition Official Reel • @adem_nutrition',
    thumbnail: '/images/reels/DgN_DpXBPSL.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DgN_DpXBPSL/'
  },
  {
    id: 'reel-2',
    shortcode: 'DgLdwvGtNso',
    caption: 'Adem Nutrition Official Reel • @adem_nutrition',
    thumbnail: '/images/reels/DgLdwvGtNso.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DgLdwvGtNso/'
  },
  {
    id: 'reel-3',
    shortcode: 'DgFapSANqUO',
    caption: 'Adem Nutrition Official Reel • @adem_nutrition',
    thumbnail: '/images/reels/DgFapSANqUO.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DgFapSANqUO/'
  },
  {
    id: 'reel-4',
    shortcode: 'DgF0-l3tRNH',
    caption: 'Adem Nutrition Official Reel • @adem_nutrition',
    thumbnail: '/images/reels/DgF0-l3tRNH.jpg',
    instagramUrl: 'https://www.instagram.com/reel/DgF0-l3tRNH/'
  }
];

export function renderInstagramReels(): string {
  return `
    <section id="instagram-reels" class="w-full bg-white text-black py-12 sm:py-16 border-t border-neutral-200 select-none">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <!-- Section Title -->
        <div class="mb-6 sm:mb-8">
          <a 
            href="https://www.instagram.com/adem_nutrition/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="font-body font-extrabold text-2xl sm:text-3xl tracking-tight text-[#111111] hover:opacity-75 transition-opacity inline-block"
          >
            Follow us @adem_nutrition
          </a>
        </div>

        <!-- Carousel Container with Floating Circular Arrows on Edges -->
        <div class="relative">
          
          <!-- Left Circular Arrow (<) -->
          <button 
            id="reels-prev-btn" 
            class="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.18)] border border-neutral-100 items-center justify-center hover:bg-neutral-50 transition-all cursor-pointer"
            aria-label="Previous Reels"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>

          <!-- Right Circular Arrow (>) -->
          <button 
            id="reels-next-btn" 
            class="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.18)] border border-neutral-100 items-center justify-center hover:bg-neutral-50 transition-all cursor-pointer"
            aria-label="Next Reels"
          >
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>

          <!-- Clean 9:16 Vertical Cards Row (4 Visible on Desktop, Scrollable to 5th) -->
          <div 
            id="reels-carousel-track" 
            class="flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth scrollbar-none snap-x"
          >
            ${ADEM_REELS.map((reel, idx) => `
              <div 
                class="ig-reel-card relative flex-shrink-0 w-[62%] xs:w-[46%] sm:w-[31%] lg:w-[calc(25%-12px)] aspect-[9/16] rounded-xl overflow-hidden bg-neutral-900 cursor-pointer group snap-start shadow-sm"
                data-reel-idx="${idx}"
              >
                <img 
                  src="${reel.thumbnail}" 
                  alt="${reel.caption}" 
                  loading="lazy"
                  class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                <!-- Very subtle hover darkening -->
                <div class="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors"></div>

                <!-- Centered Translucent Play Circle (Exact Match to Screenshot) -->
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/45 backdrop-blur-xs border border-white/65 flex items-center justify-center group-hover:scale-110 group-hover:bg-black/65 transition-all duration-200 shadow-lg">
                    <svg class="w-4 h-4 sm:w-5 sm:h-5 text-white ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="6 3 20 12 6 21 6 3"/>
                    </svg>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>

        </div>

      </div>
    </section>
  `;
}

export function renderInstagramReelModal(activeReelIdx: number | null): string {
  if (activeReelIdx === null || !ADEM_REELS[activeReelIdx]) return '';
  const reel = ADEM_REELS[activeReelIdx];

  return `
    <div id="reel-modal-overlay" class="fixed inset-0 z-[120] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div class="relative w-full max-w-[400px] bg-black text-white rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
        
        <!-- Close Button -->
        <button 
          id="reel-modal-close" 
          class="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/75 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close video"
        >
          ✕
        </button>

        <!-- Official Instagram Reel Embed -->
        <div class="relative w-full h-[560px] bg-white">
          <iframe 
            src="https://www.instagram.com/reel/${reel.shortcode}/embed/" 
            title="${reel.caption}"
            class="w-full h-full border-0"
            allowfullscreen
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          ></iframe>
        </div>

        <!-- Footer Link to Instagram -->
        <div class="p-3.5 bg-neutral-950 border-t border-neutral-800">
          <a 
            href="${reel.instagramUrl}" 
            target="_blank" 
            rel="noopener noreferrer"
            class="block w-full py-2.5 bg-white text-black text-center font-body font-bold text-xs uppercase tracking-wider hover:bg-[#e5ff00] transition-colors"
          >
            OPEN IN INSTAGRAM @ADEM_NUTRITION ↗
          </a>
        </div>

      </div>
    </div>
  `;
}
