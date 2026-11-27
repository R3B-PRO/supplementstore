/**
 * Adem Nutrition Official Logo Component
 * Uses the exact logo uploaded by the user with adaptive theme filtering.
 */

export function renderAdemLogo(isDark: boolean = false): string {
  const filterClass = isDark ? 'brightness-0' : 'brightness-100';

  return `
    <div 
      class="adem-logo-wrapper flex items-center cursor-pointer select-none group transition-transform duration-200 hover:scale-105" 
      onclick="window.scrollTo({top: 0, behavior: 'smooth'})"
    >
      <img 
        src="/images/adem-logo-transparent.png" 
        alt="ADEM NUTRITION" 
        class="h-7 sm:h-8 md:h-9 lg:h-10 w-auto object-contain transition-all duration-300 logo-img ${filterClass}"
      />
    </div>
  `;
}
