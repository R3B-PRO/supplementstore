/**
 * Lifestyle Video Hero Banner Component
 * 1:1 match to Ghost Lifestyle "MOVE IN SILENCE" section from user screenshot:
 * - Background: UHD Ambient Video Loop (UHD 4K 25fps)
 * - Text: "ADEM® APPAREL "WOODLAND" — AVAILABLE NOW"
 * - Headline: "MOVE IN SILENCE" (Heavy condensed font, tight leading)
 * - Button: Crisp white sharp rectangle "SHOP NOW"
 */

export function renderBrandTransparency(): string {
  return `
    <section id="lifestyle-video-banner" class="relative w-full h-[65vh] min-h-[460px] sm:h-[75vh] sm:min-h-[560px] lg:h-[82vh] lg:min-h-[640px] max-h-[880px] flex flex-col justify-end overflow-hidden select-none border-t border-b border-neutral-900">
      
      <!-- Ambient Background Video -->
      <div class="absolute inset-0 z-0 overflow-hidden">
        <video 
          autoplay 
          loop 
          muted 
          playsinline 
          class="w-full h-full object-cover brightness-[0.95] contrast-[1.08] saturate-[1.1]"
          poster="/images/cat-promo.jpg"
        >
          <source src="https://res.cloudinary.com/zpec6yqh/video/upload/v1795212915/5319998-uhd_3840_2160_25fps.mp4" type="video/mp4" />
        </video>

        <!-- Subtle Top Vignette -->
        <div class="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/50 via-black/20 to-transparent z-10 pointer-events-none"></div>

        <!-- Left & Bottom Vignette for Ultimate Text Contrast (Matches Ghost screenshot 1:1) -->
        <div class="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent z-10 pointer-events-none"></div>
        <div class="absolute bottom-0 inset-x-0 h-80 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10 pointer-events-none"></div>
      </div>

      <!-- Main Banner Content (Lower-Left on Desktop, Centered on Mobile) -->
      <div class="relative z-20 max-w-[1720px] mx-auto px-4 sm:px-10 lg:px-16 w-full pb-8 sm:pb-14 md:pb-16 lg:pb-20 flex flex-col items-center md:items-start text-center md:text-left">
        <div class="max-w-2xl flex flex-col items-center md:items-start text-center md:text-left">
          
          <!-- Eyebrow Subtitle (Ghost style: uppercase condensed, tracked) -->
          <p class="font-headline font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/95 text-xs sm:text-sm md:text-base mb-2.5 sm:mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
            ADEM® APPAREL "WOODLAND" — AVAILABLE NOW
          </p>

          <!-- Iconic Bold Headline: MOVE IN SILENCE -->
          <h2 class="font-headline text-[46px] xs:text-6xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[114px] font-black uppercase tracking-[-0.015em] text-white leading-[0.88] mb-6 sm:mb-8 drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            MOVE<br/>
            IN SILENCE
          </h2>

          <!-- Crisp Rectangular White CTA Button (Exact match to Ghost screenshot) -->
          <div>
            <a 
              href="#apparel" 
              class="inline-block px-10 sm:px-14 py-3.5 sm:py-4.5 bg-white text-black font-headline font-black text-xs sm:text-base tracking-[0.18em] uppercase rounded-none hover:bg-black hover:text-white border-2 border-white transition-all duration-200 shadow-2xl cursor-pointer"
            >
              SHOP NOW
            </a>
          </div>

        </div>
      </div>

    </section>
  `;
}
