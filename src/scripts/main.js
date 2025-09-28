// RawSpeed RC Main JavaScript

// ===== CONSTANTS =====
const SELECTORS = {
  header: '.header',
  mobileToggle: '#mobile-toggle',
  mainNav: '#main-nav',
  searchInput: '.header__search input'
};

const CLASSES = {
  headerScrolled: 'header--scrolled',
  navMobileOpen: 'header__nav--mobile-open'
};

// ===== MOBILE NAVIGATION =====
class MobileNavigation {
  constructor() {
    this.toggle = document.querySelector(SELECTORS.mobileToggle);
    this.nav = document.querySelector(SELECTORS.mainNav);
    this.isOpen = false;

    this.init();
  }

  init() {
    if (this.toggle && this.nav) {
      this.toggle.addEventListener('click', () => this.toggleMenu());

      // Close menu when clicking nav links
      this.nav.addEventListener('click', (e) => {
        if (e.target.classList.contains('nav__link')) {
          this.closeMenu();
        }
      });

      // Close menu on escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.closeMenu();
        }
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (this.isOpen && !this.nav.contains(e.target) && !this.toggle.contains(e.target)) {
          this.closeMenu();
        }
      });
    }
  }

  toggleMenu() {
    this.isOpen ? this.closeMenu() : this.openMenu();
  }

  openMenu() {
    this.nav.classList.add(CLASSES.navMobileOpen);
    this.toggle.setAttribute('aria-expanded', 'true');
    this.toggle.textContent = '✕';
    this.isOpen = true;

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  closeMenu() {
    this.nav.classList.remove(CLASSES.navMobileOpen);
    this.toggle.setAttribute('aria-expanded', 'false');
    this.toggle.textContent = '☰';
    this.isOpen = false;

    // Restore body scroll
    document.body.style.overflow = '';
  }
}

// ===== HEADER SCROLL EFFECTS =====
class HeaderScrollEffect {
  constructor() {
    this.header = document.querySelector(SELECTORS.header);
    this.lastScrollY = window.scrollY;

    this.init();
  }

  init() {
    if (this.header) {
      window.addEventListener('scroll', () => this.handleScroll());
    }
  }

  handleScroll() {
    const currentScrollY = window.scrollY;

    // Add scrolled class when scrolled down
    if (currentScrollY > 50) {
      this.header.classList.add(CLASSES.headerScrolled);
    } else {
      this.header.classList.remove(CLASSES.headerScrolled);
    }

    this.lastScrollY = currentScrollY;
  }
}

// ===== SMOOTH SCROLLING =====
class SmoothScrolling {
  constructor() {
    this.init();
  }

  init() {
    // Handle anchor links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');

      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          const headerHeight = document.querySelector(SELECTORS.header)?.offsetHeight || 0;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  }
}

// ===== SEARCH FUNCTIONALITY =====
class SearchFunction {
  constructor() {
    this.searchInput = document.querySelector(SELECTORS.searchInput);
    this.init();
  }

  init() {
    if (this.searchInput) {
      this.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.performSearch(this.searchInput.value);
        }
      });
    }
  }

  performSearch(query) {
    if (query.trim()) {
      // Redirect to products page with search query
      const currentPath = window.location.pathname;
      const isInSubfolder = currentPath.includes('/pages/');
      const productsPath = isInSubfolder ? './products.html' : '/pages/products.html';

      window.location.href = `${productsPath}?search=${encodeURIComponent(query)}`;
    }
  }
}

// ===== LAZY LOADING IMAGES =====
class LazyImageLoader {
  constructor() {
    this.images = document.querySelectorAll('img[loading="lazy"]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.setupIntersectionObserver();
    } else {
      // Fallback for older browsers
      this.loadAllImages();
    }
  }

  setupIntersectionObserver() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          this.loadImage(img);
          observer.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px'
    });

    this.images.forEach(img => imageObserver.observe(img));
  }

  loadImage(img) {
    if (img.dataset.src) {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }
  }

  loadAllImages() {
    this.images.forEach(img => this.loadImage(img));
  }
}

// ===== FORM ENHANCEMENTS =====
class FormEnhancements {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      this.enhanceForm(form);
    });
  }

  enhanceForm(form) {
    // Add floating labels
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      // Add focus/blur handlers for styling
      input.addEventListener('focus', () => {
        input.parentElement?.classList.add('form-group--focused');
      });

      input.addEventListener('blur', () => {
        input.parentElement?.classList.remove('form-group--focused');

        if (input.value.trim()) {
          input.parentElement?.classList.add('form-group--filled');
        } else {
          input.parentElement?.classList.remove('form-group--filled');
        }
      });

      // Initial state check
      if (input.value.trim()) {
        input.parentElement?.classList.add('form-group--filled');
      }
    });
  }
}

// ===== ANIMATION ON SCROLL =====
class ScrollAnimations {
  constructor() {
    this.animatedElements = document.querySelectorAll('[data-animate]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.setupIntersectionObserver();
    }
  }

  setupIntersectionObserver() {
    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    this.animatedElements.forEach(el => animationObserver.observe(el));
  }
}

// ===== UTILITY FUNCTIONS =====
const Utils = {
  // Debounce function for performance
  debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        timeout = null;
        if (!immediate) func(...args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func(...args);
    };
  },

  // Get URL parameters
  getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
  },

  // Format price
  formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  },

  // Check if element is in viewport
  isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
};

// ===== PERFORMANCE MONITORING =====
class PerformanceMonitor {
  constructor() {
    this.init();
  }

  init() {
    // Log performance metrics in development
    if (window.location.hostname === 'localhost') {
      window.addEventListener('load', () => {
        setTimeout(() => {
          const perfData = performance.getEntriesByType('navigation')[0];
          console.log('Performance Metrics:', {
            pageLoadTime: perfData.loadEventEnd - perfData.fetchStart,
            domContentLoaded: perfData.domContentLoadedEventEnd - perfData.fetchStart,
            firstContentfulPaint: this.getFirstContentfulPaint()
          });
        }, 1000);
      });
    }
  }

  getFirstContentfulPaint() {
    const paintEntries = performance.getEntriesByType('paint');
    const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
    return fcpEntry ? fcpEntry.startTime : null;
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  new MobileNavigation();
  new HeaderScrollEffect();
  new SmoothScrolling();
  new SearchFunction();
  new LazyImageLoader();
  new FormEnhancements();
  new ScrollAnimations();
  new PerformanceMonitor();

  // Set current year in footer
  const yearElement = document.querySelector('[data-year]');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Add loaded class for CSS animations
  document.body.classList.add('loaded');
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
  console.error('JavaScript Error:', e.error);

  // In production, you might want to send this to an error tracking service
  if (window.location.hostname !== 'localhost') {
    // analytics.track('javascript_error', { message: e.message, filename: e.filename, lineno: e.lineno });
  }
});

// ===== EXPORT FOR MODULE USAGE =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MobileNavigation,
    HeaderScrollEffect,
    SmoothScrolling,
    SearchFunction,
    LazyImageLoader,
    FormEnhancements,
    ScrollAnimations,
    Utils
  };
}