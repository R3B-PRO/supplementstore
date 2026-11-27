// ============================================================================
// ADEM NUTRITION - High-Performance, Zero-Jitter Scroll Engine
// Native GPU-Accelerated Scrolling with Premium Micro-Interactions
// ============================================================================

class PremiumScrollController {
  private progressBar: HTMLElement | null = null;
  private backToTopBtn: HTMLElement | null = null;
  private observer: IntersectionObserver | null = null;
  private isTicking: boolean = false;

  public init(): void {
    // 1. Setup UI enhancements
    this.setupProgressBar();
    this.setupBackToTop();
    this.setupScrollReveal();

    // 2. High-performance, passive scroll listener (never blocks main thread)
    window.addEventListener('scroll', () => {
      if (!this.isTicking) {
        requestAnimationFrame(() => {
          this.updateUI();
          this.isTicking = false;
        });
        this.isTicking = true;
      }
    }, { passive: true });

    // Initial update
    this.updateUI();
  }

  public setPaused(_paused: boolean): void {
    // Kept for API compatibility; native scroll doesn't lock unnecessarily
  }

  public scrollTo(target: number | HTMLElement): void {
    let destY = 0;
    if (typeof target === 'number') {
      destY = target;
    } else if (target instanceof HTMLElement) {
      const rect = target.getBoundingClientRect();
      destY = window.scrollY + rect.top - 80;
    }

    window.scrollTo({
      top: Math.max(0, destY),
      behavior: 'smooth'
    });
  }

  private updateUI(): void {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const max = docHeight > 0 ? docHeight : 1;
    const progress = Math.min(100, Math.max(0, (scrollY / max) * 100));

    // Update top progress bar
    if (this.progressBar) {
      this.progressBar.style.width = `${progress}%`;
    }

    // Toggle Back to Top button
    if (this.backToTopBtn) {
      if (scrollY > 300) {
        this.backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        this.backToTopBtn.classList.add('opacity-100', 'translate-y-0');
      } else {
        this.backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        this.backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
      }
    }
  }

  private setupProgressBar(): void {
    let bar = document.getElementById('scroll-progress-indicator');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'scroll-progress-indicator';
      bar.className = 'fixed top-0 left-0 h-[3px] z-[9999] pointer-events-none transition-[width] duration-100 ease-out will-change-[width]';
      bar.style.background = 'linear-gradient(90deg, #ff4757 0%, #e5ff00 50%, #ff5252 100%)';
      bar.style.boxShadow = '0 0 8px rgba(229, 255, 0, 0.8), 0 0 4px rgba(255, 71, 87, 0.8)';
      bar.style.width = '0%';
      document.body.appendChild(bar);
    }
    this.progressBar = bar;
  }

  private setupBackToTop(): void {
    let btn = document.getElementById('back-to-top-btn');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'back-to-top-btn';
      btn.title = 'Back to top';
      btn.className = 'fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-black/90 text-white border border-neutral-700/80 shadow-2xl flex items-center justify-center cursor-pointer transition-all duration-300 opacity-0 pointer-events-none translate-y-4 hover:scale-110 hover:border-[#e5ff00] hover:text-[#e5ff00] backdrop-blur-md group';
      btn.innerHTML = `
        <svg class="w-5 h-5 transition-transform group-hover:-translate-y-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M5 15l7-7 7 7"/>
        </svg>
      `;
      btn.onclick = () => {
        this.scrollTo(0);
      };
      document.body.appendChild(btn);
    }
    this.backToTopBtn = btn;
  }

  public setupScrollReveal(): void {
    if (this.observer) {
      this.observer.disconnect();
    }

    const options = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.05
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          this.observer?.unobserve(entry.target);
        }
      });
    }, options);

    const revealElements = document.querySelectorAll(
      '.premium-reveal, .category-card, .brand-card, .product-card, .product-item-card, .product-grid-card'
    );
    revealElements.forEach(el => {
      el.classList.add('reveal-init');
      this.observer?.observe(el);
    });
  }

  public refresh(): void {
    this.setupScrollReveal();
    this.updateUI();
  }
}

// Global Singleton Instance
export const smoothScroll = new PremiumScrollController();
