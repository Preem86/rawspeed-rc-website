// RawSpeed RC Products Page JavaScript

// ===== SAMPLE PRODUCT DATA =====
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Pro Racing Buggy 1/10",
    category: "vehicles",
    subcategory: "buggy",
    price: 299.99,
    image: "../assets/images/product-car-1.jpg",
    description: "High-performance 1/10 scale racing buggy with advanced suspension system.",
    badges: ["Featured"],
    inStock: true,
    rating: 4.8,
    reviews: 24
  },
  {
    id: 2,
    name: "Stadium Racing Truck",
    category: "vehicles",
    subcategory: "truck",
    price: 459.99,
    image: "../assets/images/product-truck-1.jpg",
    description: "Rugged 1/8 scale stadium truck built for competitive racing.",
    badges: ["New"],
    inStock: true,
    rating: 4.9,
    reviews: 18
  },
  {
    id: 3,
    name: "Racing Tire Set - Soft Compound",
    category: "tires",
    subcategory: "1/10",
    price: 24.99,
    image: "../assets/images/logo.png",
    description: "High-grip soft compound tires for maximum traction on smooth surfaces.",
    badges: ["Best Seller"],
    inStock: true,
    rating: 4.7,
    reviews: 156
  },
  {
    id: 4,
    name: "Aluminum Racing Wheels",
    category: "wheels",
    subcategory: "1/10",
    price: 89.99,
    image: "../assets/images/logo.png",
    description: "Lightweight aluminum wheels with precision bearings for reduced rotating mass.",
    badges: [],
    inStock: true,
    rating: 4.6,
    reviews: 43
  },
  {
    id: 5,
    name: "Aerodynamic Racing Body",
    category: "bodies",
    subcategory: "buggy",
    price: 34.99,
    image: "../assets/images/logo.png",
    description: "Ultra-lightweight polycarbonate body with advanced aerodynamics.",
    badges: ["Sale"],
    inStock: true,
    rating: 4.5,
    reviews: 67
  },
  {
    id: 6,
    name: "Performance Upgrade Kit",
    category: "accessories",
    subcategory: "upgrade",
    price: 129.99,
    image: "../assets/images/logo.png",
    description: "Complete upgrade kit with premium racing components and tools.",
    badges: ["Featured"],
    inStock: false,
    rating: 4.9,
    reviews: 89
  },
  {
    id: 7,
    name: "Drag Racing Tires",
    category: "tires",
    subcategory: "drag",
    price: 39.99,
    image: "../assets/images/logo.png",
    description: "Specialized drag racing tires for maximum straight-line acceleration.",
    badges: [],
    inStock: true,
    rating: 4.8,
    reviews: 31
  },
  {
    id: 8,
    name: "Racing Wing Set",
    category: "accessories",
    subcategory: "aerodynamics",
    price: 19.99,
    image: "../assets/images/logo.png",
    description: "Adjustable racing wings for optimal downforce and stability.",
    badges: ["New"],
    inStock: true,
    rating: 4.4,
    reviews: 22
  }
];

// ===== PRODUCT MANAGER CLASS =====
class ProductManager {
  constructor() {
    this.products = [...SAMPLE_PRODUCTS];
    this.filteredProducts = [...this.products];
    this.currentFilters = {
      category: 'all',
      search: '',
      sortBy: 'featured'
    };

    this.elements = {
      productGrid: document.getElementById('product-grid'),
      loadingState: document.getElementById('loading-state'),
      noResults: document.getElementById('no-results'),
      filterButtons: document.querySelectorAll('.filter-btn'),
      sortSelect: document.getElementById('sort-select'),
      searchInput: document.getElementById('product-search')
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadInitialState();
    this.renderProducts();
  }

  setupEventListeners() {
    // Filter buttons
    this.elements.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.handleCategoryFilter(btn.dataset.filter);
      });
    });

    // Sort select
    if (this.elements.sortSelect) {
      this.elements.sortSelect.addEventListener('change', (e) => {
        this.handleSort(e.target.value);
      });
    }

    // Search input
    if (this.elements.searchInput) {
      this.elements.searchInput.addEventListener('input',
        this.debounce((e) => this.handleSearch(e.target.value), 300)
      );
    }
  }

  loadInitialState() {
    // Check URL parameters for initial filters
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    if (category) {
      this.currentFilters.category = category;
      this.updateActiveFilterButton(category);
    }

    if (search) {
      this.currentFilters.search = search;
      if (this.elements.searchInput) {
        this.elements.searchInput.value = search;
      }
    }

    this.applyFilters();
  }

  handleCategoryFilter(category) {
    this.currentFilters.category = category;
    this.updateActiveFilterButton(category);
    this.applyFilters();
    this.updateURL();
  }

  handleSort(sortBy) {
    this.currentFilters.sortBy = sortBy;
    this.applyFilters();
  }

  handleSearch(searchTerm) {
    this.currentFilters.search = searchTerm.toLowerCase();
    this.applyFilters();
    this.updateURL();
  }

  updateActiveFilterButton(activeFilter) {
    this.elements.filterButtons.forEach(btn => {
      btn.classList.remove('filter-btn--active');
      if (btn.dataset.filter === activeFilter) {
        btn.classList.add('filter-btn--active');
      }
    });
  }

  applyFilters() {
    let filtered = [...this.products];

    // Apply category filter
    if (this.currentFilters.category !== 'all') {
      filtered = filtered.filter(product =>
        product.category === this.currentFilters.category
      );
    }

    // Apply search filter
    if (this.currentFilters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(this.currentFilters.search) ||
        product.description.toLowerCase().includes(this.currentFilters.search) ||
        product.category.toLowerCase().includes(this.currentFilters.search)
      );
    }

    // Apply sorting
    filtered = this.sortProducts(filtered, this.currentFilters.sortBy);

    this.filteredProducts = filtered;
    this.renderProducts();
  }

  sortProducts(products, sortBy) {
    const sorted = [...products];

    switch (sortBy) {
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'featured':
      default:
        return sorted.sort((a, b) => {
          // Featured products first, then by rating
          const aFeatured = a.badges.includes('Featured') ? 1 : 0;
          const bFeatured = b.badges.includes('Featured') ? 1 : 0;
          if (aFeatured !== bFeatured) return bFeatured - aFeatured;
          return b.rating - a.rating;
        });
    }
  }

  renderProducts() {
    // Show loading state
    this.showLoading();

    // Simulate loading delay for demo
    setTimeout(() => {
      this.hideLoading();

      if (this.filteredProducts.length === 0) {
        this.showNoResults();
      } else {
        this.hideNoResults();
        this.renderProductGrid();
      }
    }, 500);
  }

  renderProductGrid() {
    if (!this.elements.productGrid) return;

    this.elements.productGrid.innerHTML = this.filteredProducts
      .map(product => this.createProductCard(product))
      .join('');

    // Add click handlers for product cards
    this.elements.productGrid.addEventListener('click', (e) => {
      const productCard = e.target.closest('.product-card');
      if (productCard) {
        const productId = productCard.dataset.productId;
        // In a real app, this would navigate to product detail page
        console.log('Clicked product:', productId);
      }
    });
  }

  createProductCard(product) {
    const badgeHtml = product.badges.length > 0
      ? `<span class="product-card__badge badge--${product.badges[0].toLowerCase()}">${product.badges[0]}</span>`
      : '';

    const stockStatus = product.inStock
      ? ''
      : '<span class="badge badge--secondary">Out of Stock</span>';

    const stars = '★'.repeat(Math.floor(product.rating)) +
                  '☆'.repeat(5 - Math.floor(product.rating));

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__image">
          ${badgeHtml}
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="card__content">
          <h3 class="card__title">${product.name}</h3>
          <p class="card__description">${product.description}</p>
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
            <span style="color: #ffc107; font-size: 14px;">${stars}</span>
            <span style="color: var(--text-gray); font-size: 12px;">(${product.reviews})</span>
          </div>
          <div class="card__price">$${product.price.toFixed(2)}</div>
          ${stockStatus}
        </div>
        <div class="card__footer">
          <button class="btn btn--primary" ${!product.inStock ? 'disabled' : ''}>
            ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </article>
    `;
  }

  showLoading() {
    if (this.elements.loadingState) {
      this.elements.loadingState.style.display = 'block';
    }
    if (this.elements.productGrid) {
      this.elements.productGrid.style.display = 'none';
    }
  }

  hideLoading() {
    if (this.elements.loadingState) {
      this.elements.loadingState.style.display = 'none';
    }
    if (this.elements.productGrid) {
      this.elements.productGrid.style.display = 'grid';
    }
  }

  showNoResults() {
    if (this.elements.noResults) {
      this.elements.noResults.style.display = 'block';
    }
  }

  hideNoResults() {
    if (this.elements.noResults) {
      this.elements.noResults.style.display = 'none';
    }
  }

  updateURL() {
    const params = new URLSearchParams();

    if (this.currentFilters.category !== 'all') {
      params.set('category', this.currentFilters.category);
    }

    if (this.currentFilters.search) {
      params.set('search', this.currentFilters.search);
    }

    const newURL = window.location.pathname +
                   (params.toString() ? '?' + params.toString() : '');

    window.history.replaceState({}, '', newURL);
  }

  // Utility function for debouncing
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// ===== GLOBAL FUNCTIONS =====
window.clearFilters = function() {
  const productManager = window.productManagerInstance;
  if (productManager) {
    productManager.currentFilters = {
      category: 'all',
      search: '',
      sortBy: 'featured'
    };

    // Reset UI
    productManager.updateActiveFilterButton('all');
    if (productManager.elements.searchInput) {
      productManager.elements.searchInput.value = '';
    }
    if (productManager.elements.sortSelect) {
      productManager.elements.sortSelect.value = 'featured';
    }

    productManager.applyFilters();
    productManager.updateURL();
  }
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Initialize product manager
  window.productManagerInstance = new ProductManager();

  // Add smooth scrolling for filter changes
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Scroll to product grid after filter change
      setTimeout(() => {
        const productGrid = document.getElementById('product-grid');
        if (productGrid) {
          productGrid.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 600);
    });
  });
});

// ===== ANALYTICS (DEMO) =====
class ProductAnalytics {
  static trackProductView(productId) {
    console.log('Product viewed:', productId);
    // In production: analytics.track('product_viewed', { product_id: productId });
  }

  static trackAddToCart(productId) {
    console.log('Added to cart:', productId);
    // In production: analytics.track('add_to_cart', { product_id: productId });
  }

  static trackSearch(searchTerm) {
    console.log('Search performed:', searchTerm);
    // In production: analytics.track('product_search', { search_term: searchTerm });
  }
}