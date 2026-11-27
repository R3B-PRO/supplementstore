import { renderAdemLogo } from './Logo';

export interface NavState {
  isScrolled: boolean;
  activeDropdown: string | null;
  isMobileMenuOpen: boolean;
  cartCount: number;
}

export function renderNavbar(state: NavState): string {
  const isLightHeader = state.isScrolled;
  const navBg = isLightHeader
    ? 'bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm text-neutral-900'
    : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white';

  const linkColor = isLightHeader ? 'text-neutral-900 hover:text-black' : 'text-white/95 hover:text-white';
  const iconColor = isLightHeader ? 'text-neutral-900 hover:text-black' : 'text-white/95 hover:text-white';

  return `
    <header id="main-header" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}">
      
      <!-- Small Black Animated Announcement Bar (EN <-> AR: Shipping to 69 Wilayas of Algeria) -->
      <div id="announcement-bar" class="w-full bg-black text-white border-b border-white/10 h-7 sm:h-8 relative overflow-hidden flex items-center justify-center px-3 select-none">
        <div class="relative w-full max-w-[1720px] h-full flex items-center justify-center">
          <!-- English Slide -->
          <div class="announcement-item-en absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-headline font-black uppercase tracking-[0.14em] sm:tracking-[0.18em] whitespace-nowrap">
            <span class="w-1.5 h-1.5 rounded-full bg-[#e5ff00] animate-pulse"></span>
            <span>SHIPPING TO ALL <span class="text-[#e5ff00]">69 WILAYAS</span> OF ALGERIA • PAY ON DELIVERY</span>
          </div>
          <!-- Arabic Slide -->
          <div dir="rtl" class="announcement-item-ar absolute inset-0 flex items-center justify-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-body font-bold whitespace-nowrap">
            <span class="w-1.5 h-1.5 rounded-full bg-[#e5ff00] animate-pulse"></span>
            <span>شحن سريع لجميع <span class="text-[#e5ff00] font-extrabold">69 ولاية</span> في الجزائر • الدفع عند الاستلام</span>
          </div>
        </div>
      </div>

      <div class="relative max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
        
        <!-- Left Navigation Links (Exact User Division: SHOP | BUNDLES | CATEGORY | SHOP BY GOAL | ABOUT) -->
        <nav id="desktop-nav" class="hidden lg:flex items-center space-x-5 xl:space-x-7 z-10">
          
          <!-- ============================================== -->
          <!-- 1. SHOP DROPDOWN -->
          <!-- ============================================== -->
          <div class="nav-item group relative py-6" data-dropdown="shop">
            <button class="nav-trigger flex items-center gap-1 font-headline font-bold text-sm xl:text-[15px] tracking-[0.14em] uppercase transition-colors ${linkColor} cursor-pointer">
              <span>SHOP</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-[.is-open]:rotate-180 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>
            
            <!-- White Mega Menu Window with Gray Border & Dividers -->
            <div class="mega-menu absolute top-full left-0 w-[840px] bg-white border border-neutral-200 text-neutral-900 p-7 shadow-2xl rounded-none opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-[.is-open]:translate-y-0">
              <div class="grid grid-cols-4 gap-6 text-left">
                <!-- Column 1 -->
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    SUPPLEMENTS
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#trending-supplements" class="hover:text-black hover:translate-x-0.5 transition-all block flex items-center gap-1.5 text-black font-extrabold">ADEM® CLEAR WHEY <span class="bg-[#ff4757] text-white text-[9px] px-1 py-0.2 font-sans font-black">HOT</span></a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">100% PURE WHEY</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">LEGEND® PRE-WORKOUT</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">MICRONIZED CREATINE</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">EAA & HYDRATION</a></li>
                  </ul>
                </div>

                <!-- Column 2 -->
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    APPAREL
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">OVERSIZED TEES</a></li>
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">HEAVYWEIGHT HOODIES</a></li>
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">PUMP COVERS</a></li>
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">ATHLETIC SHORTS</a></li>
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">STRINGERS & TANKS</a></li>
                  </ul>
                </div>

                <!-- Column 3 -->
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    GEAR & MERCH
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">STAINLESS SHAKERS</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">GYM DUFFEL BAGS</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">LIFTING STRAPS & WRAPS</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">HEADWEAR & BEANIES</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">ADEM CREW SOCKS</a></li>
                  </ul>
                </div>

                <!-- Column 4: Promo Card -->
                <div class="bg-neutral-50 p-4 border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <span class="text-[10px] font-condensed font-black text-[#ff4757] tracking-widest uppercase">FEATURED DROP</span>
                    <h5 class="font-headline text-lg font-black text-black mt-1 uppercase leading-tight">CLEAR WHEY ISOLATE</h5>
                    <p class="text-xs text-neutral-500 mt-1.5 leading-snug">25g Pure Isolate Protein, zero sugars, juice-like refreshing taste.</p>
                  </div>
                  <a href="#trending-supplements" class="mt-4 inline-block text-xs font-headline font-black uppercase bg-black text-white text-center py-2.5 px-3 hover:bg-[#ff4757] transition-colors">
                    EXPLORE NOW
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- 2. BUNDLES DROPDOWN -->
          <!-- ============================================== -->
          <div class="nav-item group relative py-6" data-dropdown="bundles">
            <button class="nav-trigger flex items-center gap-1 font-headline font-bold text-sm xl:text-[15px] tracking-[0.14em] uppercase transition-colors ${linkColor} cursor-pointer">
              <span>BUNDLES</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-[.is-open]:rotate-180 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>

            <!-- White Dropdown Window -->
            <div class="mega-menu absolute top-full left-0 w-[700px] bg-white border border-neutral-200 text-neutral-900 p-7 shadow-2xl rounded-none opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-[.is-open]:translate-y-0">
              <div class="grid grid-cols-3 gap-6 text-left">
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    FEATURED STACKS
                  </h4>
                  <ul class="space-y-2.5 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">SUPREME MASS BUNDLE <span class="text-emerald-600 text-[10px] font-black block">SAVE 20%</span></a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">ULTIMATE SHRED STACK <span class="text-emerald-600 text-[10px] font-black block">SAVE 25%</span></a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">PRE + POST WORKOUT COMBO</a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">BEAST MODE ESSENTIALS</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    CUSTOM BUNDLES
                  </h4>
                  <ul class="space-y-2.5 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">BUILD YOUR OWN BUNDLE</a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">STARTER SAMPLE PACK</a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">ATHLETE CARE PACKAGE</a></li>
                    <li><a href="#bundles" class="hover:text-black hover:translate-x-0.5 transition-all block">APPAREL + SHAKER COMBO</a></li>
                  </ul>
                </div>

                <div class="bg-neutral-50 p-5 border border-neutral-200 flex flex-col justify-between">
                  <div>
                    <span class="text-[10px] font-condensed font-black text-emerald-600 tracking-widest uppercase">SAVE UP TO 25%</span>
                    <h5 class="font-headline text-lg font-black text-black mt-1 uppercase leading-tight">STACK & SAVE BIG</h5>
                    <p class="text-xs text-neutral-500 mt-2 leading-relaxed">Bundle your favorite supplements and apparel together for exclusive package discounts.</p>
                  </div>
                  <a href="#bundles" class="mt-4 inline-block text-xs font-headline font-black uppercase bg-black text-white text-center py-2.5 px-3 hover:bg-[#ff4757] transition-colors">
                    SHOP ALL BUNDLES
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- 3. CATEGORY DROPDOWN -->
          <!-- ============================================== -->
          <div class="nav-item group relative py-6" data-dropdown="category">
            <button class="nav-trigger flex items-center gap-1 font-headline font-bold text-sm xl:text-[15px] tracking-[0.14em] uppercase transition-colors ${linkColor} cursor-pointer">
              <span>CATEGORY</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-[.is-open]:rotate-180 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>

            <!-- White Dropdown Window -->
            <div class="mega-menu absolute top-full left-0 w-[760px] bg-white border border-neutral-200 text-neutral-900 p-7 shadow-2xl rounded-none opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-[.is-open]:translate-y-0">
              <div class="grid grid-cols-4 gap-6 text-left">
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    PROTEIN
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">CLEAR WHEY ISOLATE</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">100% PURE WHEY</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">VEGAN PLANT PROTEIN</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">NIGHT CASEIN</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    ENERGY & PUMP
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">HIGH-STIM PRE-WORKOUT</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">PUMP NON-STIM</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">BURN THERMOGENIC</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">FOCUS NOOTROPIC</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    HEALTH & GAINS
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">PURE CREATINE</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">AMINO ACIDS (EAA)</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">ELECTROLYTES</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">DAILY VITAMINS</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    APPAREL & GEAR
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">STREETWEAR DROPS</a></li>
                    <li><a href="#apparel" class="hover:text-black hover:translate-x-0.5 transition-all block">PUMP COVERS & TEES</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">GYM SHAKERS</a></li>
                    <li><a href="#merch" class="hover:text-black hover:translate-x-0.5 transition-all block">LIFTING ACCESSORIES</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- 4. SHOP BY GOAL DROPDOWN -->
          <!-- ============================================== -->
          <div class="nav-item group relative py-6" data-dropdown="goal">
            <button class="nav-trigger flex items-center gap-1 font-headline font-bold text-sm xl:text-[15px] tracking-[0.14em] uppercase transition-colors ${linkColor} cursor-pointer">
              <span>SHOP BY GOAL</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-[.is-open]:rotate-180 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>

            <!-- White Dropdown Window -->
            <div class="mega-menu absolute top-full left-0 w-[760px] bg-white border border-neutral-200 text-neutral-900 p-7 shadow-2xl rounded-none opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-[.is-open]:translate-y-0">
              <div class="grid grid-cols-4 gap-6 text-left">
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    BUILD MUSCLE
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">LEAN BULK PACK</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">HIGH PROTEIN MATRIX</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">CREATINE POWER</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">POST-WORKOUT REPAIR</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    BURN FAT & CUT
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">THERMOGENIC CUTS</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">ZERO SUGAR PROTEIN</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">METABOLISM BOOST</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">APPETITE CONTROL</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    ENERGY & ENDURANCE
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">MAX STIM PRE-WORKOUT</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">CLEAN CAFFEINE</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">INTRA-WORKOUT HYDRATION</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">PEAK STAMINA PACK</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    RECOVERY & HEALTH
                  </h4>
                  <ul class="space-y-2 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">DEEP SLEEP FORMULA</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">MUSCLE RECOVERY AMINOS</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">JOINT & COLLAGEN</a></li>
                    <li><a href="#supplements" class="hover:text-black hover:translate-x-0.5 transition-all block">DAILY IMMUNITY</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <!-- ============================================== -->
          <!-- 5. ABOUT DROPDOWN -->
          <!-- ============================================== -->
          <div class="nav-item group relative py-6" data-dropdown="about">
            <button class="nav-trigger flex items-center gap-1 font-headline font-bold text-sm xl:text-[15px] tracking-[0.14em] uppercase transition-colors ${linkColor} cursor-pointer">
              <span>ABOUT</span>
              <svg class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-[.is-open]:rotate-180 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>

            <!-- White Dropdown Window -->
            <div class="mega-menu absolute top-full left-0 w-[540px] bg-white border border-neutral-200 text-neutral-900 p-7 shadow-2xl rounded-none opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:pointer-events-auto transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 group-[.is-open]:translate-y-0">
              <div class="grid grid-cols-2 gap-6 text-left">
                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    THE BRAND
                  </h4>
                  <ul class="space-y-2.5 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#about" class="hover:text-black hover:translate-x-0.5 transition-all block">OUR STORY & MANIFESTO</a></li>
                    <li><a href="#transparency" class="hover:text-black hover:translate-x-0.5 transition-all block">100% TRANSPARENT LABELS</a></li>
                    <li><a href="#about" class="hover:text-black hover:translate-x-0.5 transition-all block">ZERO PROPRIETARY BLENDS</a></li>
                    <li><a href="#about" class="hover:text-black hover:translate-x-0.5 transition-all block">CGMP CERTIFIED QUALITY</a></li>
                  </ul>
                </div>

                <div>
                  <h4 class="font-headline text-base tracking-wider text-black font-black uppercase pb-2 mb-3 border-b border-neutral-200">
                    COMMUNITY & HELP
                  </h4>
                  <ul class="space-y-2.5 text-xs xl:text-[13px] font-condensed font-bold tracking-wide text-neutral-600">
                    <li><a href="#athletes" class="hover:text-black hover:translate-x-0.5 transition-all block">ADEM ATHLETE TEAM</a></li>
                    <li><a href="#loyalty" class="hover:text-black hover:translate-x-0.5 transition-all block">VIP REWARDS CLUB</a></li>
                    <li><a href="#contact" class="hover:text-black hover:translate-x-0.5 transition-all block">FAQS & SHIPPING INFO</a></li>
                    <li><a href="#contact" class="hover:text-black hover:translate-x-0.5 transition-all block">CONTACT OUR TEAM</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </nav>

        <!-- Left on Mobile: Hamburger (☰) + Search (🔍) matching Ghost Mobile Screenshot -->
        <div class="flex items-center space-x-1 sm:space-x-2 lg:hidden z-10 flex-shrink-0">
          <!-- Hamburger Button -->
          <button id="mobile-menu-btn" class="p-1.5 sm:p-2 ${iconColor} cursor-pointer transition-colors" aria-label="Toggle Navigation Menu">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" x2="21" y1="6" y2="6"/>
              <line x1="3" x2="21" y1="12" y2="12"/>
              <line x1="3" x2="21" y1="18" y2="18"/>
            </svg>
          </button>
          
          <!-- Mobile Search Button (Placed right next to hamburger, matching Ghost) -->
          <button id="mobile-search-btn" class="p-1.5 sm:p-2 ${iconColor} cursor-pointer transition-colors" title="Search Store" onclick="document.getElementById('search-btn')?.click()">
            <svg class="w-5 h-5 sm:w-5.5 sm:h-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" x2="16.65" y1="21" y2="16.65"/>
            </svg>
          </button>
        </div>

        <!-- EXACT DEAD-CENTER: Adem Brand Logo -->
        <div class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-auto">
          ${renderAdemLogo(isLightHeader)}
        </div>

        <!-- Right: Action Icons (Search on Desktop, Cart) -->
        <div class="flex items-center space-x-2 sm:space-x-4 lg:space-x-6 z-10 flex-shrink-0">
          
          <!-- Search Icon Button (Desktop Only) -->
          <button id="search-btn" class="hidden lg:block p-1.5 transition-transform duration-200 hover:scale-110 ${iconColor} cursor-pointer" title="Search Store">
            <svg class="w-5 h-5 sm:w-5.5 sm:h-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <line x1="21" x2="16.65" y1="21" y2="16.65"/>
            </svg>
          </button>

          <!-- Shopping Bag Icon with Cart Counter -->
          <button id="cart-btn" class="relative p-1.5 transition-transform duration-200 hover:scale-110 ${iconColor} cursor-pointer" title="Cart">
            <svg class="w-5 h-5 sm:w-5.5 sm:h-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
              <path d="M3 6h18"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <!-- Badge -->
            <span id="cart-counter" class="absolute -top-1 -right-1 w-4 h-4 bg-[#ff4757] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-sans">
              ${state.cartCount}
            </span>
          </button>

        </div>

      </div>

      <!-- Mobile Navigation Drawer Overlay -->
      <div id="mobile-drawer" class="fixed inset-0 bg-black/80 backdrop-blur-md z-50 transition-opacity duration-300 lg:hidden ${state.isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}">
        <div class="fixed top-0 left-0 bottom-0 w-[80%] max-w-[340px] bg-white text-neutral-900 p-6 flex flex-col justify-between transition-transform duration-300 transform ${state.isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl border-r border-neutral-200">
          <div>
            <div class="flex items-center justify-between pb-6 border-b border-neutral-200">
              ${renderAdemLogo(true)}
              <button id="mobile-menu-close" class="p-2 text-neutral-500 hover:text-black cursor-pointer">
                <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                </svg>
              </button>
            </div>
            <nav id="mobile-nav-menu" class="mt-8 space-y-5">
              <a href="#trending-supplements" class="mobile-nav-link block font-headline font-black text-2xl tracking-wider uppercase text-neutral-900 hover:text-[#ff4757] pb-2 border-b border-neutral-100" style="color: #111111 !important;">SHOP</a>
              <a href="#bundles" class="mobile-nav-link block font-headline font-black text-2xl tracking-wider uppercase text-neutral-900 hover:text-[#ff4757] pb-2 border-b border-neutral-100" style="color: #111111 !important;">BUNDLES</a>
              <a href="#categories-section" class="mobile-nav-link block font-headline font-black text-2xl tracking-wider uppercase text-neutral-900 hover:text-[#ff4757] pb-2 border-b border-neutral-100" style="color: #111111 !important;">CATEGORY</a>
              <a href="#categories-section" class="mobile-nav-link block font-headline font-black text-2xl tracking-wider uppercase text-neutral-900 hover:text-[#ff4757] pb-2 border-b border-neutral-100" style="color: #111111 !important;">SHOP BY GOAL</a>
              <a href="#about" class="mobile-nav-link block font-headline font-black text-2xl tracking-wider uppercase text-neutral-900 hover:text-[#ff4757] pb-2 border-b border-neutral-100" style="color: #111111 !important;">ABOUT</a>
            </nav>
          </div>
          <div class="pt-6 border-t border-neutral-200 space-y-3">
            <button class="w-full py-3 bg-black text-white font-headline font-black tracking-widest text-sm uppercase hover:bg-[#ff4757] transition-colors cursor-pointer" onclick="document.getElementById('search-btn')?.click(); document.getElementById('mobile-menu-close')?.click();">
              SEARCH STORE
            </button>
            <p class="text-[11px] font-condensed font-bold text-center text-neutral-400 tracking-wider">BE SEEN. BE UNSTOPPABLE. ADEM NUTRITION®</p>
          </div>
        </div>
      </div>
    </header>
  `;
}
