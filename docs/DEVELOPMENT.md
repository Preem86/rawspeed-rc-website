# RawSpeed RC - Development Guide

## Development Environment Setup

### System Requirements
- Node.js 18+ (LTS recommended)
- npm 8+ or yarn 1.22+
- Git for version control
- Modern code editor (VS Code recommended)

### Recommended VS Code Extensions
- Sass/SCSS IntelliSense
- ESLint
- Prettier - Code formatter
- Auto Rename Tag
- Live Server
- CSS Peek

### Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Access the site**:
   - Local: `http://localhost:3000`
   - Network: `http://[your-ip]:3000`

## Project Architecture

### Technology Stack
- **Build Tool**: Vite 5.x
- **CSS Preprocessor**: Sass/SCSS
- **JavaScript**: ES6+ with modern browser support
- **Code Quality**: ESLint + Prettier
- **Browser Support**: Modern browsers (Chrome 88+, Firefox 85+, Safari 14+)

### File Organization
```
src/
├── styles/
│   ├── variables.scss      # Design system variables
│   ├── base.scss          # Reset, typography, utilities
│   ├── components.scss    # UI components
│   ├── layout.scss        # Layout patterns
│   └── main.scss          # Main entry point
├── scripts/
│   ├── main.js            # Core functionality
│   └── products.js        # Product-specific logic
├── pages/                 # Additional HTML pages
├── assets/                # Static assets
└── index.html            # Main entry point
```

## Styling Guidelines

### SCSS Structure
```scss
// 1. Variables and functions
@import 'variables';

// 2. Base styles
@import 'base';

// 3. Components
@import 'components';

// 4. Layout
@import 'layout';
```

### CSS Methodology
- **BEM Naming**: `.block__element--modifier`
- **Mobile First**: Design for mobile, enhance for desktop
- **CSS Custom Properties**: Use for runtime theming
- **Component-Based**: Isolated, reusable components

### Example Component
```scss
.product-card {
  background: var(--card-background);
  border-radius: $card-border-radius;

  &__image {
    aspect-ratio: 1;
    overflow: hidden;
  }

  &__title {
    font-size: $body-large;
    font-weight: $font-weight-semibold;
  }

  &--featured {
    border: 2px solid var(--accent-red);
  }
}
```

## JavaScript Architecture

### Code Organization
- **ES6 Modules**: Use import/export for organization
- **Classes**: For complex components with state
- **Event Delegation**: Efficient event handling
- **Performance**: Debouncing, throttling for scroll/resize

### Example Class Structure
```javascript
class ComponentName {
  constructor() {
    this.elements = {
      // Cache DOM elements
    };
    this.state = {
      // Component state
    };
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.render();
  }

  setupEventListeners() {
    // Event binding
  }

  render() {
    // DOM updates
  }
}
```

## Responsive Design

### Breakpoint Strategy
```scss
// Mobile first approach
.component {
  // Mobile styles (default)

  @media (min-width: $tablet) {
    // Tablet styles
  }

  @media (min-width: $desktop) {
    // Desktop styles
  }
}
```

### Grid System
```scss
.grid {
  display: grid;
  gap: var(--grid-gap);

  &--auto-fit {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  }

  &--responsive {
    grid-template-columns: 1fr;

    @media (min-width: $tablet) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (min-width: $desktop) {
      grid-template-columns: repeat(3, 1fr);
    }
  }
}
```

## Performance Optimization

### CSS Performance
- **Critical CSS**: Inline above-the-fold styles
- **CSS Containment**: Use `contain` property for performance
- **Transform/Opacity**: Use for animations (GPU acceleration)
- **Will-Change**: Sparingly for performance hints

### JavaScript Performance
- **Event Delegation**: Single listeners for multiple elements
- **Debouncing**: For scroll, resize, search handlers
- **Lazy Loading**: Images and non-critical resources
- **Bundle Splitting**: Separate vendor/app code

### Image Optimization
```html
<!-- Responsive images -->
<img
  src="image-800w.jpg"
  srcset="image-400w.jpg 400w, image-800w.jpg 800w, image-1200w.jpg 1200w"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  alt="Descriptive alt text"
  loading="lazy"
>
```

## Browser Testing

### Testing Strategy
1. **Desktop**: Chrome, Firefox, Safari, Edge
2. **Mobile**: iOS Safari, Android Chrome
3. **Feature Testing**: Progressive enhancement
4. **Performance**: Lighthouse audits

### Testing Tools
```bash
# Lighthouse CI
npm install -g @lhci/cli
lhci autorun

# Cross-browser testing
npx browserslist
```

## Build Process

### Development Build
```bash
npm run dev
# Features:
# - Hot module replacement
# - Source maps
# - Fast rebuilds
# - Development error overlay
```

### Production Build
```bash
npm run build
# Features:
# - Minification
# - Tree shaking
# - Asset optimization
# - Legacy browser support
```

### Build Configuration
```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['normalize.css'],
          // Split large dependencies
        }
      }
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    }
  }
});
```

## Code Quality

### ESLint Configuration
```javascript
// .eslintrc.js
module.exports = {
  extends: ['eslint:recommended'],
  rules: {
    'no-console': 'warn',
    'no-unused-vars': 'warn',
    'prefer-const': 'error'
  }
};
```

### Prettier Configuration
```json
{
  "singleQuote": true,
  "semi": true,
  "tabWidth": 2,
  "trailingComma": "none"
}
```

### Pre-commit Hooks (Optional)
```bash
# Install husky for git hooks
npm install --save-dev husky lint-staged

# Add to package.json
{
  "lint-staged": {
    "*.{js,scss,html}": ["prettier --write", "git add"],
    "*.js": ["eslint --fix", "git add"]
  }
}
```

## Debugging

### Development Tools
```javascript
// Debug mode detection
const isDev = window.location.hostname === 'localhost';

if (isDev) {
  console.log('Debug info:', data);
}

// Performance monitoring
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log(entry.name, entry.duration);
  }
});
observer.observe({entryTypes: ['measure']});
```

### Common Issues
1. **SCSS compilation errors**: Check import paths
2. **JavaScript errors**: Check browser console
3. **Asset loading**: Verify file paths and formats
4. **Build failures**: Clear node_modules and reinstall

## Deployment

### Pre-deployment Checklist
- [ ] Run production build
- [ ] Test all pages and functionality
- [ ] Lighthouse performance audit
- [ ] Cross-browser testing
- [ ] Accessibility testing
- [ ] SEO meta tags verification

### Deployment Commands
```bash
# Build for production
npm run build

# Test production build locally
npm run preview

# Deploy to static hosting
# Upload contents of dist/ folder
```

## Maintenance

### Regular Tasks
- Update dependencies monthly
- Monitor performance metrics
- Review and update content
- Test on new browser versions
- Backup and version control

### Dependency Updates
```bash
# Check for updates
npm outdated

# Update dependencies
npm update

# Major version updates (check breaking changes)
npm install package@latest
```

## Contributing Guidelines

### Code Style
- Follow existing conventions
- Use meaningful variable names
- Add comments for complex logic
- Write self-documenting code

### Git Workflow
```bash
# Feature development
git checkout -b feature/new-feature
git commit -m "Add: new feature description"
git push origin feature/new-feature

# Create pull request for review
```

### Commit Messages
- Use present tense ("Add feature" not "Added feature")
- Reference issues when applicable
- Keep first line under 50 characters
- Provide context in description

---

This development guide ensures consistent, maintainable, and high-quality code for the RawSpeed RC website.