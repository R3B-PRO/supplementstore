import './style.css';
import { renderNavbar } from './components/Navbar';
import type { NavState } from './components/Navbar';
import { renderHero } from './components/Hero';
import { renderCategoryGrid } from './components/CategoryGrid';
import { renderBrandsMarquee } from './components/BrandsMarquee';
import { renderBlackFridayBanner, renderBlackFridayPage } from './components/BlackFridaySection';
import { renderFeaturedProducts, PRODUCTS_LIST } from './components/FeaturedProducts';
import { renderFeaturedBundles, BUNDLES_LIST } from './components/FeaturedBundles';
import { renderInstagramReels, renderInstagramReelModal } from './components/InstagramReels';
import { renderBlogSection, renderBlogArticlePage } from './components/BlogSection';
import { renderTrustBar } from './components/TrustBar';
import { renderBrandTransparency } from './components/BrandTransparency';
import { renderFooter } from './components/Footer';
import { renderCartDrawer } from './components/CartDrawer';
import type { CartDrawerState, CartItem } from './components/CartDrawer';
import { renderSearchModal } from './components/SearchModal';
import type { SearchState } from './components/SearchModal';
import { renderProductsCollection } from './components/ProductsCollection';
import type { CollectionFilterState } from './components/ProductsCollection';
import { renderProductDetail, defaultPDPState } from './components/ProductDetail';
import type { ProductDetailState } from './components/ProductDetail';
import { renderPromoModal, defaultPromoModalState } from './components/PromoModal';
import type { PromoModalState } from './components/PromoModal';
import {
  renderProteinCalculatorSideTab,
  renderProteinCalculatorModal,
  defaultProteinCalcState
} from './components/ProteinCalculator';
import type { ProteinCalcState } from './components/ProteinCalculator';
import { smoothScroll } from './utils/smoothScroll';

// ==========================================
// Application Global State
// ==========================================
let currentView: 'home' | 'collection' | 'pdp' | 'blackfriday' | 'article' = 
  (window.location.hash.startsWith('#article-')) ? 'article' :
  (window.location.hash === '#blackfriday') ? 'blackfriday' :
  (window.location.hash === '#pdp') ? 'pdp' :
  (window.location.hash === '#collection') ? 'collection' : 'home';
let pdpState: ProductDetailState = { ...defaultPDPState };
let productSliderOffset = 0;
let bundleSliderOffset = 0;

const navState: NavState = {
  isScrolled: false,
  activeDropdown: null,
  isMobileMenuOpen: false,
  cartCount: 2
};

const filterState: CollectionFilterState = {
  activeTag: 'ALL',
  types: [],
  categories: [],
  goals: [],
  priceRanges: [],
  subscribeAndSave: false,
  sortBy: 'featured',
  isSortDropdownOpen: false,
  isFilterDrawerOpen: false,
  mobileColumns: 2
};

const promoState: PromoModalState = {
  ...defaultPromoModalState,
  isOpen: sessionStorage.getItem('adem_promo_dismissed') !== '1'
};

const proteinCalcState: ProteinCalcState = {
  ...defaultProteinCalcState
};

let activeReelIdx: number | null = null;
let isTrustVerifyModalOpen = false;
let activeBlogArticleId: string | null = window.location.hash.startsWith('#article-')
  ? window.location.hash.replace('#article-', '')
  : null;

const cartState: CartDrawerState = {
  isOpen: false,
  freeShippingThreshold: 15000.0,
  items: [
    {
      id: 'adem-creatine-on-634g',
      name: 'OPTIMUM NUTRITION® CRÉATINE 634G',
      flavor: 'UNFLAVORED 114 SERVINGS',
      price: 9500,
      quantity: 1,
      image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794409036229-f71eee2e-8554-4d75-91ec-a651c500a5fe.webp'
    },
    {
      id: 'adem-ashwagandha-ksm66',
      name: 'BIOTECHUSA® ASHWAGANDHA KSM-66®',
      flavor: '60 VEG CAPSULES',
      price: 5900,
      quantity: 1,
      image: 'https://pub-4dff79839099432f850ff5ac32e40f74.r2.dev/products/1794171661241-1aa129cc-09d3-435b-9bf7-942503fd73e1.webp'
    }
  ]
};

const searchState: SearchState = {
  isOpen: false,
  query: ''
};

// ==========================================
// Main App Render Function
// ==========================================
function renderApp(): void {
  const appElement = document.getElementById('app');
  if (!appElement) return;

  // Update total cart count
  navState.cartCount = cartState.items.reduce((total, item) => total + item.quantity, 0);

  // In collection, pdp, or article view, header is always white/light matching Ghost; on home, transparent at top
  if (currentView === 'collection' || currentView === 'pdp' || currentView === 'article') {
    navState.isScrolled = true;
  } else {
    navState.isScrolled = window.scrollY > 40;
  }

  appElement.innerHTML = `
    <!-- Sticky / Adaptive Navigation Header -->
    ${renderNavbar(navState)}

    <!-- View Switcher Pill Bar (Desktop only, hidden on mobile to keep 1:1 Ghost fidelity) -->
    <div class="hidden md:flex fixed top-28 right-4 z-40 bg-black/90 backdrop-blur-md border border-neutral-700/80 p-0.5 sm:p-1 items-center gap-0.5 sm:gap-1 shadow-xl">
      <button 
        id="switch-view-collection" 
        class="px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-headline font-black uppercase tracking-wider transition-colors cursor-pointer ${currentView === 'collection' ? 'bg-[#e5ff00] text-black' : 'text-neutral-300 hover:text-white'}"
        title="Supplements Collection"
      >
        COLLECTION
      </button>
      <button 
        id="switch-view-home" 
        class="p-1 sm:p-1.5 transition-colors cursor-pointer flex items-center justify-center ${currentView === 'home' ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'}"
        title="Home"
        aria-label="Home"
      >
        <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </button>
    </div>

    <main>
      ${currentView === 'blackfriday' ? `
        <!-- Black Friday Deals Page (Same Black Friday Graffiti Background) -->
        ${renderBlackFridayPage()}
      ` : currentView === 'article' ? `
        <!-- Dedicated Scientific Blog Article Page -->
        ${renderBlogArticlePage(activeBlogArticleId)}
      ` : currentView === 'pdp' ? `
        <!-- Ghost Lifestyle Product Detail Page (PDP) -->
        ${renderProductDetail(pdpState)}
      ` : currentView === 'collection' ? `
        <!-- Full Ghost Lifestyle Supplements Collection Page -->
        ${renderProductsCollection(filterState)}
      ` : `
        <!-- Hero Section (Matches Ghost Lifestyle) -->
        ${renderHero()}

        <!-- 4-Column Category Grid (Matches Ghost Lifestyle) -->
        ${renderCategoryGrid()}

        <!-- Universal Brands Animated Marquee Belt -->
        ${renderBrandsMarquee()}

        <!-- Black Friday Promo Banner (Directly Above Trending Supplements) -->
        ${renderBlackFridayBanner()}

        <!-- Trending Supplements / Featured Drops (Matches Ghost Screenshot) -->
        ${renderFeaturedProducts(productSliderOffset)}

        <!-- Move in Silence Video Banner -->
        ${renderBrandTransparency()}

        <!-- Trending Bundles Section (Identical Layout to Trending Supplements) -->
        ${renderFeaturedBundles(bundleSliderOffset)}

        <!-- Instagram Reels Section ("Follow us @adem_nutrition") -->
        ${renderInstagramReels()}

        <!-- SEO Editorial Blog Section (3 Science-Backed Guides) -->
        ${renderBlogSection()}
      `}
    </main>

    <!-- Trust & Authenticity Bar (Directly Above Footer) -->
    ${renderTrustBar(isTrustVerifyModalOpen)}

    <!-- Global Footer -->
    ${renderFooter()}

    <!-- Interactive Overlays -->
    ${renderCartDrawer(cartState)}
    ${renderSearchModal(searchState)}
    ${renderPromoModal(promoState)}
    ${renderProteinCalculatorSideTab()}
    ${renderProteinCalculatorModal(proteinCalcState)}
    ${renderInstagramReelModal(activeReelIdx)}
  `;

  attachEventListeners();

  // Sync and refresh smooth scroll engine
  const isAnyDrawerOpen = cartState.isOpen || filterState.isFilterDrawerOpen || searchState.isOpen || navState.isMobileMenuOpen || promoState.isOpen || proteinCalcState.isOpen || activeReelIdx !== null;
  smoothScroll.setPaused(isAnyDrawerOpen);
  smoothScroll.refresh();
}

// ==========================================
// Event Listeners & Micro-Interactions
// ==========================================
function attachEventListeners(): void {
  const header = document.getElementById('main-header');

  const setHeaderLight = (light: boolean) => {
    if (!header) return;
    if (light || navState.isScrolled) {
      header.className = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/98 backdrop-blur-md border-b border-neutral-200 shadow-md text-neutral-900';
      const logoImg = header.querySelector('.logo-img');
      if (logoImg) {
        logoImg.classList.add('brightness-0');
        logoImg.classList.remove('brightness-100');
      }
      header.querySelectorAll('#desktop-nav button, #desktop-nav a, #search-btn, #cart-btn, #mobile-menu-btn, #mobile-search-btn').forEach(el => {
        el.classList.remove('text-white', 'text-white/95');
        el.classList.add('text-neutral-900');
      });
    } else {
      header.className = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white';
      const logoImg = header.querySelector('.logo-img');
      if (logoImg) {
        logoImg.classList.remove('brightness-0');
        logoImg.classList.add('brightness-100');
      }
      header.querySelectorAll('#desktop-nav button, #desktop-nav a, #search-btn, #cart-btn, #mobile-menu-btn, #mobile-search-btn').forEach(el => {
        el.classList.remove('text-neutral-900');
        el.classList.add('text-white/95');
      });
    }
  };

  // Sync initial appearance on load / render
  setHeaderLight(navState.isScrolled);

  // 1. High-Performance Scroll Listener for Adaptive Header
  window.onscroll = () => {
    const isNowScrolled = (currentView === 'collection' || currentView === 'pdp') ? true : window.scrollY > 40;
    if (isNowScrolled !== navState.isScrolled) {
      navState.isScrolled = isNowScrolled;
      setHeaderLight(isNowScrolled);
    }
  };

  // 1.2 Nav Mega-Menu Dropdowns (Supports BOTH Hover and Click)
  const navItems = document.querySelectorAll<HTMLElement>('.nav-item');
  navItems.forEach(item => {
    const trigger = item.querySelector<HTMLButtonElement>('.nav-trigger');
    if (trigger) {
      trigger.onclick = (e) => {
        e.stopPropagation();
        const wasOpen = item.classList.contains('is-open');
        navItems.forEach(other => other.classList.remove('is-open'));
        if (!wasOpen) {
          item.classList.add('is-open');
          setHeaderLight(true);
        } else {
          setHeaderLight(false);
        }
      };
    }

    item.onmouseenter = () => {
      setHeaderLight(true);
    };

    item.onmouseleave = () => {
      const anyOpen = Array.from(navItems).some(i => i.classList.contains('is-open'));
      if (!anyOpen) {
        setHeaderLight(false);
      }
    };
  });

  // Clicking outside closes open dropdowns
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (!target.closest('.nav-item')) {
      navItems.forEach(item => item.classList.remove('is-open'));
      setHeaderLight(false);
    }
  });

  // Deep linking to open dropdown if specified in hash (e.g. #open-shop)
  if (window.location.hash === '#open-shop') {
    const shopItem = document.querySelector<HTMLElement>('[data-dropdown="shop"]');
    if (shopItem) {
      shopItem.classList.add('is-open');
      setHeaderLight(true);
    }
  }

  // 2. Cart Drawer Interactions
  const cartBtn = document.getElementById('cart-btn');
  const cartDrawerClose = document.getElementById('cart-drawer-close');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');

  if (cartBtn) {
    cartBtn.onclick = () => {
      cartState.isOpen = true;
      renderApp();
    };
  }

  if (cartDrawerClose) {
    cartDrawerClose.onclick = () => {
      cartState.isOpen = false;
      renderApp();
    };
  }

  if (cartDrawerOverlay) {
    cartDrawerOverlay.onclick = (e) => {
      if (e.target === cartDrawerOverlay) {
        cartState.isOpen = false;
        renderApp();
      }
    };
  }

  // Cart item quantity adjustments
  document.querySelectorAll('.cart-qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      const action = (e.currentTarget as HTMLElement).getAttribute('data-action');
      const item = cartState.items.find(i => i.id === id);
      if (item) {
        if (action === 'increase') {
          item.quantity += 1;
        } else if (action === 'decrease') {
          if (item.quantity > 1) {
            item.quantity -= 1;
          } else {
            cartState.items = cartState.items.filter(i => i.id !== id);
          }
        }
        renderApp();
      }
    });
  });

  // Cart item remove
  document.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = (e.currentTarget as HTMLElement).getAttribute('data-id');
      if (id) {
        cartState.items = cartState.items.filter(i => i.id !== id);
        renderApp();
      }
    });
  });

  // Recommended products "ADD +" button in cart drawer
  document.querySelectorAll('.rec-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const el = e.currentTarget as HTMLElement;
      const id = el.getAttribute('data-rec-id') || 'rec-item';
      const name = el.getAttribute('data-rec-name') || 'Item';
      const price = parseFloat(el.getAttribute('data-rec-price') || '29.99');
      const flavor = el.getAttribute('data-rec-flavor') || 'Original';
      const image = el.getAttribute('data-rec-image') || '/images/rec-clear-whey.svg';

      const existing = cartState.items.find(i => i.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartState.items.push({
          id,
          name,
          flavor,
          price,
          quantity: 1,
          image
        });
      }
      renderApp();
    });
  });

  // Checkout button
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      alert('⚡ Proceeding to Adem Nutrition checkout (Payment on Delivery available across all 58 wilayas in Algeria). Thank you for choosing Adem Nutrition DZ!');
    };
  }

  // 4. Quick Add from Products Shelf
  document.querySelectorAll('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const el = e.currentTarget as HTMLElement;
      const id = el.getAttribute('data-product-id') || 'product';
      const name = el.getAttribute('data-product-name') || 'Product';
      const price = parseFloat(el.getAttribute('data-product-price') || '44.99');
      const image = el.getAttribute('data-product-image') || '/images/hero-adem.jpg';
      const flavor = el.getAttribute('data-product-flavor') || 'Original';

      const existing = cartState.items.find(i => i.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartState.items.push({
          id,
          name,
          flavor,
          price,
          quantity: 1,
          image
        });
      }

      // Visual feedback & open cart drawer
      cartState.isOpen = true;
      renderApp();
    });
  });

  // 4b. Trending Supplements Slider Controls
  const sliderPrevBtn = document.getElementById('slider-prev-btn');
  const sliderNextBtn = document.getElementById('slider-next-btn');
  if (sliderPrevBtn) {
    sliderPrevBtn.onclick = () => {
      if (productSliderOffset > 0) {
        productSliderOffset--;
        renderApp();
      }
    };
  }
  if (sliderNextBtn) {
    sliderNextBtn.onclick = () => {
      if (productSliderOffset + 4 < PRODUCTS_LIST.length) {
        productSliderOffset++;
        renderApp();
      }
    };
  }

  // 4c. Trending Bundles Slider Controls
  const bundlePrevBtn = document.getElementById('slider-bundles-prev-btn');
  const bundleNextBtn = document.getElementById('slider-bundles-next-btn');
  if (bundlePrevBtn) {
    bundlePrevBtn.onclick = () => {
      if (bundleSliderOffset > 0) {
        bundleSliderOffset--;
        renderApp();
      }
    };
  }
  if (bundleNextBtn) {
    bundleNextBtn.onclick = () => {
      if (bundleSliderOffset + 4 < BUNDLES_LIST.length) {
        bundleSliderOffset++;
        renderApp();
      }
    };
  }

  // 5. Search Overlay Interactions
  const searchBtn = document.getElementById('search-btn');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input-field') as HTMLInputElement | null;

  if (searchBtn) {
    searchBtn.onclick = () => {
      searchState.isOpen = true;
      renderApp();
      setTimeout(() => {
        document.getElementById('search-input-field')?.focus();
      }, 100);
    };
  }

  if (searchCloseBtn) {
    searchCloseBtn.onclick = () => {
      searchState.isOpen = false;
      renderApp();
    };
  }

  if (searchOverlay) {
    searchOverlay.onclick = (e) => {
      if (e.target === searchOverlay) {
        searchState.isOpen = false;
        renderApp();
      }
    };
  }

  // Search input typing filter
  if (searchInput) {
    searchInput.oninput = () => {
      searchState.query = searchInput.value;
      const resultsContainer = document.getElementById('search-results-area');
      if (resultsContainer) {
        const query = searchState.query.toLowerCase().trim();
        if (!query) {
          resultsContainer.innerHTML = '';
          return;
        }

        const matches = PRODUCTS_LIST.filter(p => 
          p.name.toLowerCase().includes(query) || 
          p.subtitle.toLowerCase().includes(query)
        );

        if (matches.length === 0) {
          resultsContainer.innerHTML = `
            <div class="col-span-2 text-center text-neutral-400 py-6 font-condensed">
              NO PRODUCTS FOUND MATCHING "${query.toUpperCase()}"
            </div>
          `;
        } else {
          resultsContainer.innerHTML = matches.map(m => `
            <div class="p-3 bg-neutral-900 border border-neutral-800 flex items-center gap-3">
              <img src="${m.image}" class="w-14 h-14 object-contain bg-white/5 p-1" />
              <div>
                <h6 class="font-headline text-lg uppercase text-white">${m.name}</h6>
                <p class="text-xs font-condensed text-[#ff4757]">${m.price.toLocaleString()} DA • ${m.subtitle}</p>
              </div>
            </div>
          `).join('');
        }
      }
    };
  }

  // Search tag buttons
  document.querySelectorAll('.search-tag-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tag = (e.currentTarget as HTMLElement).innerText.trim();
      if (searchInput) {
        searchInput.value = tag;
        searchInput.dispatchEvent(new Event('input'));
      }
    });
  });

  // 6. Mobile Menu Hamburger & Close
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuClose = document.getElementById('mobile-menu-close');

  if (mobileMenuBtn) {
    mobileMenuBtn.onclick = () => {
      navState.isMobileMenuOpen = true;
      renderApp();
    };
  }

  if (mobileMenuClose) {
    mobileMenuClose.onclick = () => {
      navState.isMobileMenuOpen = false;
      renderApp();
    };
  }

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navState.isMobileMenuOpen = false;
      renderApp();
    });
  });

  // 8. Newsletter Form Submit
  const newsletterForm = document.getElementById('newsletter-form') as HTMLFormElement | null;
  if (newsletterForm) {
    newsletterForm.onsubmit = (e) => {
      e.preventDefault();
      alert('🔥 Welcome to the ADEM VIP Squad! Use code ADEM15 at checkout for 15% off.');
      newsletterForm.reset();
    };
  }

  // 9. View Switcher Controls (Home vs Collection)
  const switchColBtn = document.getElementById('switch-view-collection');
  const switchHomeBtn = document.getElementById('switch-view-home');
  const bfShopNowBtn = document.getElementById('bf-shop-now-btn');
  const bfBackHomeBtn = document.getElementById('bf-back-home-btn');

  if (bfShopNowBtn) {
    bfShopNowBtn.onclick = () => {
      currentView = 'blackfriday';
      window.location.hash = '#blackfriday';
      window.scrollTo({ top: 0 });
      navState.isScrolled = false;
      renderApp();
    };
  }
  if (bfBackHomeBtn) {
    bfBackHomeBtn.onclick = () => {
      currentView = 'home';
      window.location.hash = '#home';
      window.scrollTo({ top: 0 });
      navState.isScrolled = false;
      renderApp();
    };
  }
  if (switchColBtn) {
    switchColBtn.onclick = () => {
      currentView = 'collection';
      window.location.hash = '#collection';
      window.scrollTo({ top: 0 });
      renderApp();
    };
  }
  if (switchHomeBtn) {
    switchHomeBtn.onclick = () => {
      currentView = 'home';
      window.location.hash = '#home';
      window.scrollTo({ top: 0 });
      navState.isScrolled = false;
      renderApp();
    };
  }

  // 9b. Product Detail Page (PDP) Interactions
  const pdpBackHome = document.getElementById('pdp-back-home');
  const pdpBackCollection = document.getElementById('pdp-back-collection');
  if (pdpBackHome) {
    pdpBackHome.onclick = () => {
      currentView = 'home';
      window.location.hash = '#home';
      window.scrollTo({ top: 0 });
      navState.isScrolled = false;
      renderApp();
    };
  }
  if (pdpBackCollection) {
    pdpBackCollection.onclick = () => {
      currentView = 'collection';
      window.location.hash = '#collection';
      window.scrollTo({ top: 0 });
      renderApp();
    };
  }

  // PDP Flavor Selection
  document.querySelectorAll('.pdp-flavor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const flavor = btn.getAttribute('data-flavor');
      if (flavor) {
        pdpState.selectedFlavor = flavor;
        renderApp();
      }
    });
  });

  // PDP Quantity +/-
  const pdpQtyMinus = document.getElementById('pdp-qty-minus');
  const pdpQtyPlus = document.getElementById('pdp-qty-plus');
  if (pdpQtyMinus) {
    pdpQtyMinus.onclick = () => {
      if (pdpState.quantity > 1) {
        pdpState.quantity--;
        renderApp();
      }
    };
  }
  if (pdpQtyPlus) {
    pdpQtyPlus.onclick = () => {
      pdpState.quantity++;
      renderApp();
    };
  }

  // PDP Accordion Toggles
  const pdpToggleSuggested = document.getElementById('pdp-toggle-suggested');
  if (pdpToggleSuggested) {
    pdpToggleSuggested.onclick = () => {
      pdpState.isSuggestedUseOpen = !pdpState.isSuggestedUseOpen;
      renderApp();
    };
  }
  const pdpToggleNutrition = document.getElementById('pdp-toggle-nutrition');
  if (pdpToggleNutrition) {
    pdpToggleNutrition.onclick = () => {
      pdpState.isNutritionFactsOpen = !pdpState.isNutritionFactsOpen;
      renderApp();
    };
  }

  // PDP BUY NOW Action (Opens Quick Checkout Modal across 58 Wilayas)
  const pdpBuyNowBtn = document.getElementById('pdp-buy-now-btn');
  if (pdpBuyNowBtn) {
    pdpBuyNowBtn.onclick = () => {
      pdpState.isBuyNowModalOpen = true;
      renderApp();
    };
  }

  const buyNowCloseBtn = document.getElementById('buy-now-close-btn');
  const buyNowModalOverlay = document.getElementById('buy-now-modal-overlay');
  if (buyNowCloseBtn) {
    buyNowCloseBtn.onclick = () => {
      pdpState.isBuyNowModalOpen = false;
      renderApp();
    };
  }
  if (buyNowModalOverlay) {
    buyNowModalOverlay.onclick = (e) => {
      if (e.target === buyNowModalOverlay) {
        pdpState.isBuyNowModalOpen = false;
        renderApp();
      }
    };
  }

  // PDP Quick Order Form Submission
  const pdpOrderForm = document.getElementById('pdp-order-form') as HTMLFormElement | null;
  if (pdpOrderForm) {
    pdpOrderForm.onsubmit = (e) => {
      e.preventDefault();
      const name = (document.getElementById('order-name') as HTMLInputElement)?.value || 'Customer';
      const phone = (document.getElementById('order-phone') as HTMLInputElement)?.value || 'N/A';
      const wilaya = (document.getElementById('order-wilaya') as HTMLSelectElement)?.value || 'Alger';
      const commune = (document.getElementById('order-commune') as HTMLInputElement)?.value || 'Centre';

      pdpState.isBuyNowModalOpen = false;
      alert(`⚡ تم تأكيد طلبك بنجاح في ADEM NUTRITION DZ!\n\n• الاسم: ${name}\n• رقم الهاتف: ${phone}\n• العنوان: ${wilaya} - ${commune}\n• المنتج: ADEM LEGEND® (${pdpState.selectedFlavor}) x ${pdpState.quantity}\n• المجموع: ${(4800 * pdpState.quantity + 600).toLocaleString()} د.ج (الدفع عند الاستلام)\n\nسيتصل بك فريقنا لتأكيد الشحن الفوري. شكراً لثقتكم!`);
      renderApp();
    };
  }

  // PDP ADD TO CART Action
  const pdpAddToCartBtn = document.getElementById('pdp-add-to-cart-btn');
  if (pdpAddToCartBtn) {
    pdpAddToCartBtn.onclick = () => {
      const existing = cartState.items.find(i => i.id === 'adem-legend-preworkout' && i.flavor === pdpState.selectedFlavor);
      if (existing) {
        existing.quantity += pdpState.quantity;
      } else {
        cartState.items.push({
          id: 'adem-legend-preworkout',
          name: 'ADEM LEGEND® PRE-WORKOUT',
          flavor: pdpState.selectedFlavor,
          price: 4800,
          quantity: pdpState.quantity,
          image: '/images/product-legend.svg'
        });
      }
      cartState.isOpen = true;
      renderApp();
    };
  }

  // Clicking on product cards to navigate to PDP
  document.querySelectorAll('.product-item-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.closest('.quick-add-btn')) return; // let quick add handle it
      currentView = 'pdp';
      window.location.hash = '#pdp';
      renderApp();
      smoothScroll.scrollTo(0);
    });
  });

  // Logo click -> go to Home
  document.querySelectorAll('.adem-logo-wrapper').forEach(logo => {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      currentView = 'home';
      window.location.hash = '#home';
      window.scrollTo({ top: 0 });
      navState.isScrolled = false;
      renderApp();
    });
  });

  // Links navigating to collection
  document.querySelectorAll('a[href="#supplements"], a[href="#trending-supplements"], a[href="#collection"]').forEach(a => {
    a.addEventListener('click', () => {
      currentView = 'collection';
      renderApp();
      smoothScroll.scrollTo(0);
    });
  });

  // 10. Collection Page Micro-Interactions
  // 10.1b Mobile Grid View Switcher (2 Columns vs 1 Column)
  const mobileGrid2Btn = document.getElementById('mobile-grid-2col-btn');
  const mobileGrid1Btn = document.getElementById('mobile-grid-1col-btn');
  if (mobileGrid2Btn) {
    mobileGrid2Btn.onclick = () => {
      filterState.mobileColumns = 2;
      renderApp();
    };
  }
  if (mobileGrid1Btn) {
    mobileGrid1Btn.onclick = () => {
      filterState.mobileColumns = 1;
      renderApp();
    };
  }

  // 10.2 Sort Dropdown Interactions (Matching Screenshot 1:1)
  const sortTrigger = document.getElementById('sort-dropdown-trigger');
  const mobileSortTrigger = document.getElementById('mobile-sort-dropdown-trigger');
  if (sortTrigger) {
    sortTrigger.onclick = (e) => {
      e.stopPropagation();
      filterState.isSortDropdownOpen = !filterState.isSortDropdownOpen;
      renderApp();
    };
  }
  if (mobileSortTrigger) {
    mobileSortTrigger.onclick = (e) => {
      e.stopPropagation();
      filterState.isSortDropdownOpen = !filterState.isSortDropdownOpen;
      renderApp();
    };
  }

  document.querySelectorAll('.sort-option-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sort = (e.currentTarget as HTMLElement).getAttribute('data-sort');
      if (sort) {
        filterState.sortBy = sort;
        filterState.isSortDropdownOpen = false;
        renderApp();
      }
    });
  });

  // Close sort dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (
      filterState.isSortDropdownOpen &&
      !target.closest('#sort-dropdown-container') &&
      !target.closest('#mobile-sort-dropdown-container')
    ) {
      filterState.isSortDropdownOpen = false;
      renderApp();
    }
  });

  // 10.3 Type Checkboxes (Multi-select)
  document.querySelectorAll<HTMLInputElement>('.filter-checkbox-type').forEach(cb => {
    cb.addEventListener('change', () => {
      const val = cb.value;
      if (cb.checked) {
        if (!filterState.types.includes(val)) filterState.types.push(val);
      } else {
        filterState.types = filterState.types.filter(t => t !== val);
      }
      renderApp();
    });
  });

  // 10.4 Category Checkboxes (Multi-select)
  document.querySelectorAll<HTMLInputElement>('.filter-checkbox-cat').forEach(cb => {
    cb.addEventListener('change', () => {
      const val = cb.value;
      if (cb.checked) {
        if (!filterState.categories.includes(val)) filterState.categories.push(val);
      } else {
        filterState.categories = filterState.categories.filter(c => c !== val);
      }
      renderApp();
    });
  });

  // 10.5 Price Checkboxes (Multi-select)
  document.querySelectorAll<HTMLInputElement>('.filter-checkbox-price').forEach(cb => {
    cb.addEventListener('change', () => {
      const val = cb.value;
      if (cb.checked) {
        if (!filterState.priceRanges.includes(val)) filterState.priceRanges.push(val);
      } else {
        filterState.priceRanges = filterState.priceRanges.filter(p => p !== val);
      }
      renderApp();
    });
  });

  // 10.6 Reset & Clear All Filters
  const clearAllBtn = document.getElementById('sidebar-clear-all-btn');
  const filterResetBtn = document.getElementById('filter-drawer-reset-btn');
  const emptyResetBtn = document.getElementById('empty-reset-filters-btn');
  const filterSaveBtn = document.getElementById('filter-drawer-save-btn');

  const resetAllFilters = () => {
    filterState.activeTag = 'ALL';
    filterState.types = [];
    filterState.categories = [];
    filterState.priceRanges = [];
    filterState.sortBy = 'featured';
    renderApp();
  };

  if (clearAllBtn) clearAllBtn.onclick = resetAllFilters;
  if (filterResetBtn) filterResetBtn.onclick = resetAllFilters;
  if (emptyResetBtn) emptyResetBtn.onclick = resetAllFilters;

  if (filterSaveBtn) {
    filterSaveBtn.onclick = () => {
      filterState.isFilterDrawerOpen = false;
      renderApp();
    };
  }

  // 10.7 Open / Close Mobile Filter Drawer
  const openFilterDrawerBtn = document.getElementById('open-filters-drawer-btn');
  const closeFilterDrawerBtn = document.getElementById('close-filters-drawer-btn');
  const filterDrawerOverlay = document.getElementById('filters-drawer-overlay');

  if (openFilterDrawerBtn) {
    openFilterDrawerBtn.onclick = () => {
      filterState.isFilterDrawerOpen = true;
      renderApp();
    };
  }

  if (closeFilterDrawerBtn) {
    closeFilterDrawerBtn.onclick = () => {
      filterState.isFilterDrawerOpen = false;
      renderApp();
    };
  }

  if (filterDrawerOverlay) {
    filterDrawerOverlay.onclick = (e) => {
      if (e.target === filterDrawerOverlay) {
        filterState.isFilterDrawerOpen = false;
        renderApp();
      }
    };
  }

  // 10.7 Product Card Quick Add
  document.querySelectorAll('.product-quick-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const el = e.currentTarget as HTMLElement;
      const id = el.getAttribute('data-product-id') || 'collection-item';
      const name = el.getAttribute('data-product-name') || 'Product';
      const rawPrice = parseFloat(el.getAttribute('data-product-price') || '44.99');
      const finalPrice = filterState.subscribeAndSave ? rawPrice * 0.75 : rawPrice;
      const flavor = el.getAttribute('data-product-flavor') || 'Original';
      const image = el.getAttribute('data-product-image') || '/images/hero-adem.jpg';

      const existing = cartState.items.find(i => i.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartState.items.push({
          id,
          name,
          flavor,
          price: finalPrice,
          quantity: 1,
          image
        });
      }

      cartState.isOpen = true;
      renderApp();
    });
  });

  // 11. Footer Country / Region Selector
  const countryBtn = document.getElementById('footer-country-selector-btn');
  const countryDropdown = document.getElementById('footer-country-dropdown');
  const flagSpan = document.getElementById('footer-country-flag');
  const labelSpan = document.getElementById('footer-country-label');

  if (countryBtn && countryDropdown) {
    countryBtn.onclick = (e) => {
      e.stopPropagation();
      countryDropdown.classList.toggle('hidden');
    };

    document.addEventListener('click', (e) => {
      if (!countryBtn.contains(e.target as Node)) {
        countryDropdown.classList.add('hidden');
      }
    });

    document.querySelectorAll('.country-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        const btn = e.currentTarget as HTMLElement;
        const flag = btn.getAttribute('data-flag') || '🇺🇸';
        const name = btn.getAttribute('data-name') || 'UNITED STATES';
        if (flagSpan) flagSpan.innerText = flag;
        if (labelSpan) labelSpan.innerText = name;
        countryDropdown.classList.add('hidden');
      });
    });
  }

  // 12. Promo Popup Modal Interactions (30% OFF Email Capture -> Code Reveal)
  const promoCloseBtn = document.getElementById('promo-modal-close');
  const promoOverlay = document.getElementById('promo-modal-overlay');
  const promoContinueBtn = document.getElementById('promo-continue-btn');
  const promoForm = document.getElementById('promo-modal-form') as HTMLFormElement | null;
  const promoCopyBtn = document.getElementById('promo-copy-btn');

  const closePromoModal = () => {
    promoState.isOpen = false;
    sessionStorage.setItem('adem_promo_dismissed', '1');
    renderApp();
  };

  if (promoCloseBtn) promoCloseBtn.onclick = closePromoModal;
  if (promoContinueBtn) promoContinueBtn.onclick = closePromoModal;
  if (promoOverlay) {
    promoOverlay.onclick = (e) => {
      if (e.target === promoOverlay) closePromoModal();
    };
  }

  if (promoForm) {
    promoForm.onsubmit = (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('promo-email-input') as HTMLInputElement | null;
      promoState.email = emailInput?.value.trim() || '';
      promoState.isSubscribed = true;
      promoState.isCopied = false;
      renderApp();
    };
  }

  if (promoCopyBtn) {
    promoCopyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(promoState.promoCode);
      } catch {
        // Fallback if clipboard API is unavailable
      }
      promoState.isCopied = true;
      renderApp();
    };
  }

  // 13. Protein Calculator Wizard & Results Interactions
  const openCalcTab = document.getElementById('open-protein-calc-tab');
  const closeCalcBtn = document.getElementById('protein-calc-close');
  const restartCalcBtn = document.getElementById('protein-calc-restart');

  if (openCalcTab) {
    openCalcTab.onclick = () => {
      proteinCalcState.isOpen = true;
      renderApp();
    };
  }
  if (closeCalcBtn) {
    closeCalcBtn.onclick = () => {
      proteinCalcState.isOpen = false;
      renderApp();
    };
  }
  if (restartCalcBtn) {
    restartCalcBtn.onclick = () => {
      proteinCalcState.step = 1;
      renderApp();
    };
  }

  // Step 1: Name input (keep focus, toggle NEXT button dynamically)
  const calcNameInput = document.getElementById('calc-name-input') as HTMLInputElement | null;
  const calcNextBtn = document.getElementById('calc-next-btn') as HTMLButtonElement | null;
  if (calcNameInput) {
    calcNameInput.oninput = () => {
      proteinCalcState.name = calcNameInput.value;
      if (calcNextBtn) {
        const valid = proteinCalcState.name.trim().length > 0;
        calcNextBtn.disabled = !valid;
        calcNextBtn.className = `flex-1 py-3.5 font-body text-xs uppercase tracking-wider rounded-[2px] transition-colors ${valid ? 'bg-white hover:bg-[#3a9c46] text-black hover:text-white font-extrabold shadow-lg cursor-pointer' : 'bg-[#a6a6a6]/90 text-[#1c1c1c] font-bold cursor-not-allowed'}`;
      }
    };
    calcNameInput.onkeydown = (e) => {
      if (e.key === 'Enter' && proteinCalcState.name.trim().length > 0) {
        e.preventDefault();
        proteinCalcState.step = 2;
        renderApp();
      }
    };
  }

  // Step 2: Gender
  document.querySelectorAll('.calc-gender-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      proteinCalcState.gender = (btn.getAttribute('data-val') as 'male' | 'female') || 'male';
      renderApp();
    });
  });

  // Step 3: Age
  document.querySelectorAll('.calc-age-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      proteinCalcState.ageRange = btn.getAttribute('data-val') || '18-25';
      renderApp();
    });
  });

  // Step 4: Height
  const hCmBtn = document.getElementById('calc-h-cm-btn');
  const hFtBtn = document.getElementById('calc-h-ft-btn');
  const hCmSel = document.getElementById('calc-height-cm') as HTMLSelectElement | null;
  const hFtSel = document.getElementById('calc-height-ft') as HTMLSelectElement | null;
  const hInSel = document.getElementById('calc-height-in') as HTMLSelectElement | null;
  if (hCmBtn) hCmBtn.onclick = () => { proteinCalcState.heightUnit = 'cm'; renderApp(); };
  if (hFtBtn) hFtBtn.onclick = () => { proteinCalcState.heightUnit = 'ft'; renderApp(); };
  if (hCmSel) hCmSel.onchange = () => { proteinCalcState.heightCm = parseInt(hCmSel.value, 10) || 175; };
  if (hFtSel) hFtSel.onchange = () => { proteinCalcState.heightFt = parseInt(hFtSel.value, 10) || 5; };
  if (hInSel) hInSel.onchange = () => { proteinCalcState.heightIn = parseInt(hInSel.value, 10) || 9; };

  // Step 5: Weight
  const wKgBtn = document.getElementById('calc-w-kg-btn');
  const wLbBtn = document.getElementById('calc-w-lb-btn');
  const wKgSel = document.getElementById('calc-weight-kg') as HTMLSelectElement | null;
  const wLbSel = document.getElementById('calc-weight-lb') as HTMLSelectElement | null;
  if (wKgBtn) wKgBtn.onclick = () => { proteinCalcState.weightUnit = 'kg'; renderApp(); };
  if (wLbBtn) wLbBtn.onclick = () => { proteinCalcState.weightUnit = 'lb'; renderApp(); };
  if (wKgSel) wKgSel.onchange = () => { proteinCalcState.weightKg = parseInt(wKgSel.value, 10) || 75; };
  if (wLbSel) wLbSel.onchange = () => { proteinCalcState.weightLb = parseInt(wLbSel.value, 10) || 165; };

  // Step 6: Goal
  document.querySelectorAll('.calc-goal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      proteinCalcState.goal = (btn.getAttribute('data-val') as 'bulk' | 'maintain' | 'lose') || 'maintain';
      renderApp();
    });
  });

  // Step 7: Daily Activity
  document.querySelectorAll('.calc-daily-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      proteinCalcState.dailyActivity = (btn.getAttribute('data-val') as ProteinCalcState['dailyActivity']) || 'moderate';
      renderApp();
    });
  });

  // Step 8: Weekly Exercise
  document.querySelectorAll('.calc-ex-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      proteinCalcState.weeklyExercise = (btn.getAttribute('data-val') as ProteinCalcState['weeklyExercise']) || 'moderate';
      renderApp();
    });
  });

  // Step 9: Fitness Goals (up to 2)
  document.querySelectorAll('.calc-fitgoal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val') || '';
      if (proteinCalcState.fitnessGoals.includes(val)) {
        proteinCalcState.fitnessGoals = proteinCalcState.fitnessGoals.filter(g => g !== val);
      } else if (proteinCalcState.fitnessGoals.length < 2) {
        proteinCalcState.fitnessGoals.push(val);
      } else {
        proteinCalcState.fitnessGoals = [proteinCalcState.fitnessGoals[1], val];
      }
      renderApp();
    });
  });

  // Step 10: Training Ways (multi-select)
  document.querySelectorAll('.calc-train-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-val') || '';
      if (proteinCalcState.trainingWays.includes(val)) {
        proteinCalcState.trainingWays = proteinCalcState.trainingWays.filter(t => t !== val);
      } else {
        proteinCalcState.trainingWays.push(val);
      }
      renderApp();
    });
  });

  // Previous / Next Navigation
  const calcPrevBtn = document.getElementById('calc-prev-btn');
  if (calcPrevBtn) {
    calcPrevBtn.onclick = () => {
      if (proteinCalcState.step > 1) {
        proteinCalcState.step--;
        renderApp();
      }
    };
  }
  if (calcNextBtn) {
    calcNextBtn.onclick = () => {
      if (proteinCalcState.step < 10) {
        proteinCalcState.step++;
        renderApp();
      } else if (proteinCalcState.step === 10) {
        proteinCalcState.step = 11; // Calculating animation
        renderApp();
        setTimeout(() => {
          if (proteinCalcState.isOpen && proteinCalcState.step === 11) {
            proteinCalcState.step = 12; // Results report
            renderApp();
          }
        }, 1600);
      }
    };
  }

  // Add Recommended Product from Report to Cart
  document.querySelectorAll('.calc-add-product-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const el = btn as HTMLElement;
      const id = el.getAttribute('data-product-id') || 'calc-item';
      const name = el.getAttribute('data-product-name') || 'Protein';
      const price = parseFloat(el.getAttribute('data-product-price') || '14000');
      const flavor = el.getAttribute('data-product-flavor') || 'Original';
      const image = el.getAttribute('data-product-image') || '/images/hero-adem.jpg';

      const existing = cartState.items.find(i => i.id === id);
      if (existing) {
        existing.quantity += 1;
      } else {
        cartState.items.push({ id, name, flavor, price, quantity: 1, image });
      }
      proteinCalcState.isOpen = false;
      cartState.isOpen = true;
      renderApp();
    });
  });

  // 14. Instagram Reels Carousel & Video Player Modal
  const reelsTrack = document.getElementById('reels-carousel-track');
  const reelsPrevBtn = document.getElementById('reels-prev-btn');
  const reelsNextBtn = document.getElementById('reels-next-btn');

  if (reelsTrack && reelsPrevBtn) {
    reelsPrevBtn.onclick = () => {
      reelsTrack.scrollBy({ left: -320, behavior: 'smooth' });
    };
  }
  if (reelsTrack && reelsNextBtn) {
    reelsNextBtn.onclick = () => {
      reelsTrack.scrollBy({ left: 320, behavior: 'smooth' });
    };
  }

  document.querySelectorAll('.ig-reel-card').forEach(card => {
    card.addEventListener('click', () => {
      const idxAttr = card.getAttribute('data-reel-idx');
      if (idxAttr !== null) {
        activeReelIdx = parseInt(idxAttr, 10);
        renderApp();
      }
    });
  });

  const reelModalClose = document.getElementById('reel-modal-close');
  const reelModalOverlay = document.getElementById('reel-modal-overlay');
  if (reelModalClose) {
    reelModalClose.onclick = () => {
      activeReelIdx = null;
      renderApp();
    };
  }
  if (reelModalOverlay) {
    reelModalOverlay.onclick = (e) => {
      if (e.target === reelModalOverlay) {
        activeReelIdx = null;
        renderApp();
      }
    };
  }

  // 15. Trust Bar Batch Code Verification Modal
  const trustVerifyBtn = document.getElementById('trust-verify-btn');
  const trustVerifyClose = document.getElementById('trust-verify-close');
  const trustVerifyDone = document.getElementById('trust-verify-done');
  const trustVerifyOverlay = document.getElementById('trust-verify-overlay');

  if (trustVerifyBtn) {
    trustVerifyBtn.onclick = () => {
      isTrustVerifyModalOpen = true;
      renderApp();
    };
  }
  const closeTrustModal = () => {
    isTrustVerifyModalOpen = false;
    renderApp();
  };
  if (trustVerifyClose) trustVerifyClose.onclick = closeTrustModal;
  if (trustVerifyDone) trustVerifyDone.onclick = closeTrustModal;
  if (trustVerifyOverlay) {
    trustVerifyOverlay.onclick = (e) => {
      if (e.target === trustVerifyOverlay) closeTrustModal();
    };
  }

  // 16. Blog Article Dedicated Page Navigation & Related Store CTA
  document.querySelectorAll('.blog-article-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-article-id');
      if (id) {
        activeBlogArticleId = id;
        currentView = 'article';
        window.location.hash = `#article-${id}`;
        window.scrollTo({ top: 0 });
        renderApp();
      }
    });
  });

  const articleBackHome = document.getElementById('article-back-home');
  if (articleBackHome) {
    articleBackHome.onclick = () => {
      activeBlogArticleId = null;
      currentView = 'home';
      window.location.hash = '#nutrition-blog';
      renderApp();
      setTimeout(() => {
        const blogEl = document.getElementById('nutrition-blog');
        if (blogEl) blogEl.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };
  }

  const blogShopBtn = document.getElementById('blog-shop-related-btn');
  if (blogShopBtn) {
    blogShopBtn.onclick = () => {
      const cat = blogShopBtn.getAttribute('data-category');
      activeBlogArticleId = null;
      currentView = 'collection';
      window.location.hash = '#collection';
      filterState.categories = cat ? [cat] : [];
      window.scrollTo({ top: 0 });
      renderApp();
    };
  }
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  smoothScroll.init();
  renderApp();
});
