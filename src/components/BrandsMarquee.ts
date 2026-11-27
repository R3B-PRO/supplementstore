/**
 * Universal Brands Marquee Component
 * Official brand logos in a smooth infinite scrolling monochrome belt above Trending Supplements.
 */

const BRAND_LOGOS: { name: string; src: string }[] = [
  { name: 'Applied Nutrition', src: '/images/brands/applied-nutrition.png' },
  { name: 'BioTechUSA', src: '/images/brands/biotechusa.png' },
  { name: 'Dymatize', src: '/images/brands/dymatize.png' },
  { name: 'MuscleTech', src: '/images/brands/muscletech.png' },
  { name: 'Nutrex Research', src: '/images/brands/nutrex.png' },
  { name: 'Optimum Nutrition', src: '/images/brands/optimum-nutrition.png' },
  { name: 'OstroVit', src: '/images/brands/ostrovit.png' },
  { name: 'Rule One Proteins', src: '/images/brands/rule-one.png' }
];

export function renderBrandsMarquee(): string {
  const logosMarkup = BRAND_LOGOS.map(brand => `
    <div 
      class="flex-shrink-0 px-7 sm:px-11 lg:px-14 flex items-center justify-center cursor-pointer group"
      title="${brand.name}"
    >
      <img 
        src="${brand.src}" 
        alt="${brand.name}" 
        loading="lazy"
        class="h-7 sm:h-9 lg:h-10 w-auto max-w-[140px] object-contain grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 select-none"
      />
    </div>
  `).join('');

  return `
    <section id="universal-brands-marquee" class="w-full bg-[#f8f8f8] text-black py-8 sm:py-11 border-t border-b border-neutral-200/70 select-none overflow-hidden">
      <div class="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center">
        <h2 class="font-headline font-black text-2xl sm:text-3xl lg:text-[34px] uppercase tracking-wide text-black">
          UNIVERSAL BRANDS
        </h2>
      </div>

      <!-- Smooth Infinite Marquee Track -->
      <div class="relative w-full overflow-hidden">
        <!-- Soft Left/Right Edge Fades -->
        <div class="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-[#f8f8f8] to-transparent z-10"></div>
        <div class="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-[#f8f8f8] to-transparent z-10"></div>

        <!-- Duplicated Track for Seamless 0% -> -50% Loop -->
        <div class="brands-marquee-track flex items-center w-max will-change-transform">
          <div class="flex items-center">
            ${logosMarkup}
          </div>
          <div class="flex items-center" aria-hidden="true">
            ${logosMarkup}
          </div>
        </div>
      </div>
    </section>
  `;
}
