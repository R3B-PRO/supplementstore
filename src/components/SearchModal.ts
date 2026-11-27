export interface SearchState {
  isOpen: boolean;
  query: string;
}

export function renderSearchModal(state: SearchState): string {
  return `
    <div 
      id="search-overlay" 
      class="fixed inset-0 bg-black/95 backdrop-blur-md z-50 transition-opacity duration-300 flex flex-col justify-start items-center pt-24 px-4 ${state.isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}"
    >
      <div class="w-full max-w-3xl relative">
        <!-- Close Button -->
        <button id="search-close-btn" class="absolute -top-14 right-0 p-2 text-neutral-400 hover:text-white transition-colors cursor-pointer" aria-label="Close search">
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
        </button>

        <!-- Search Input -->
        <div class="relative border-b-2 border-white pb-3">
          <input 
            id="search-input-field" 
            type="text" 
            placeholder="SEARCH PRODUCTS, FLAVORS, APPAREL..." 
            value="${state.query}"
            class="w-full bg-transparent font-headline text-2xl sm:text-4xl text-white placeholder-neutral-600 focus:outline-none uppercase tracking-wider pr-10"
            autocomplete="off"
          />
          <button id="search-submit-icon" class="absolute right-0 top-2 text-neutral-400 hover:text-white cursor-pointer">
            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
          </button>
        </div>

        <!-- Quick Suggestions -->
        <div class="mt-8">
          <p class="text-xs font-condensed font-bold tracking-[0.2em] text-neutral-500 uppercase mb-3">POPULAR SEARCHES</p>
          <div class="flex flex-wrap gap-2.5">
            ${['CLEAR WHEY ISOLATE', 'LEGEND® PRE-WORKOUT', 'WATERMELON ICE', 'THERMOGENIC BURN', 'SHAKER BOTTLE', 'OVERSIZED PUMP COVER', 'COLLAB DROPS'].map(tag => `
              <button class="search-tag-btn px-4 py-2 bg-neutral-900 border border-neutral-800 hover:border-white text-white font-condensed font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer">
                ${tag}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Live Results Placeholder -->
        <div id="search-results-area" class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Populated by JS when typing -->
        </div>

      </div>
    </div>
  `;
}
