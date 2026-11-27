/**
 * Hero Component - Adem Nutrition
 * 1:1 match to Ghost Lifestyle layout from user screenshots:
 * - Font: futura-pt-condensed (extra bold 800)
 * - Proportions: h-[88vh] min-h-[620px] max-h-[920px] (leaving a subtle peek at next section)
 * - Lighting & Glow: Vibrant, bright, punchy contrast (no heavy black mud)
 * - Text Position: Lower-left quadrant with justify-end and compact line-height
 */

export function renderHero(): string {
  return `
    <section id="hero-section" class="relative w-full h-[66vh] min-h-[460px] sm:h-[88vh] sm:min-h-[640px] lg:h-[94vh] lg:min-h-[700px] max-h-[1000px] flex flex-col justify-end overflow-hidden select-none">
      
      <!-- High-Vibrance Hero Background -->
      <div class="absolute inset-0 z-0">
        <!-- Dedicated Mobile Portrait Background (9:16 - Centered athlete & Clear Whey tub matching Ghost) -->
        <div 
          class="block sm:hidden w-full h-full bg-cover transition-transform duration-700 ease-out brightness-[1.03] contrast-[1.05]" 
          style="background-image: url('/images/hero-adem-mobile.jpg'); background-position: 62% 45%;"
        >
        </div>

        <!-- Desktop Landscape Background (16:9 Widescreen) -->
        <div 
          class="hidden sm:block w-full h-full bg-cover transition-transform duration-700 ease-out brightness-[1.03] contrast-[1.06] saturate-[1.12]" 
          style="background-image: url('/images/hero-adem.jpg'); background-position: center 32%;"
        >
        </div>

        <!-- Ghost-style Subtle Top Edge Vignette for Transparent Header -->
        <div class="absolute top-0 inset-x-0 h-20 sm:h-28 bg-gradient-to-b from-black/50 via-black/15 to-transparent z-10 pointer-events-none"></div>

        <!-- Delicate Soft Ambient Vignette Behind Lower Text (Keeps Colors Glowing) -->
        <div class="absolute bottom-0 inset-x-0 h-64 sm:h-80 bg-gradient-to-t from-black/70 via-black/25 to-transparent z-10 pointer-events-none"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent z-10 pointer-events-none"></div>
      </div>

      <!-- Hero Main Content (Matches Ghost screenshot 1:1: Centered on mobile with square cards peeking below, Lower-Left on desktop) -->
      <div class="relative z-20 max-w-[1720px] mx-auto px-4 sm:px-10 lg:px-16 w-full pb-4 sm:pb-12 md:pb-14 lg:pb-16 flex flex-col items-center md:items-start text-center md:text-left">
        <div class="max-w-2xl flex flex-col items-center md:items-start text-center md:text-left">
          
          <!-- Eyebrow Subtitle (Ghost font: Futura PT Condensed, tracked, strictly centered on mobile) -->
          <p class="font-headline font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-white/95 text-xs sm:text-sm md:text-base mb-1.5 sm:mb-3.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            ADEM® CLEAR WHEY — SHOP NOW
          </p>

          <!-- Headline (Ghost font: Futura PT Condensed, bold, tight leading, centered on mobile) -->
          <h1 class="font-headline text-[32px] xs:text-[38px] sm:text-6xl md:text-7xl lg:text-[94px] xl:text-[102px] font-black uppercase tracking-[-0.015em] text-white leading-[0.88] mb-4 sm:mb-8 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
            25G PROTEIN.<br/>
            ZERO SUGARS.
          </h1>

          <!-- Sharp Rectangular White CTA Button (Centered on mobile, left on desktop) -->
          <div>
            <a 
              href="#trending-supplements" 
              class="inline-block px-7 sm:px-14 py-2.5 sm:py-4.5 bg-white text-black font-headline font-black text-xs sm:text-base tracking-[0.18em] uppercase rounded-none hover:bg-black hover:text-white border-2 border-white transition-all duration-200 shadow-2xl cursor-pointer"
            >
              SHOP NOW
            </a>
          </div>

        </div>
      </div>

    </section>
  `;
}
