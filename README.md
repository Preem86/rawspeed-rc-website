# RawSpeed RC Website

A modern, high-performance website rebuild for RawSpeed RC - your premier destination for RC racing excellence. This project recreates the original RawSpeed RC website using modern web development practices, featuring a dark theme design system optimized for performance and user experience.

## 🏁 Project Overview

RawSpeed RC is a specialized e-commerce platform focusing on remote control (RC) vehicle parts, accessories, and branded merchandise. This rebuild maintains the brand's technical excellence and performance-focused aesthetic while implementing modern web standards.

### Key Features

- **🎨 Dark Theme Design System**: Modern, technical aesthetic with high contrast
- **📱 Fully Responsive**: Mobile-first design that works on all devices
- **⚡ Performance Optimized**: Fast loading times and smooth animations
- **♿ Accessibility Focused**: WCAG AA compliant with keyboard navigation
- **🛒 E-commerce Ready**: Product catalog with filtering and search
- **🔧 Developer Friendly**: Modern build tools and development workflow

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (recommended: use latest LTS)
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone or download the project**:
   ```bash
   cd "/Users/preem/Desktop/RawSpeed Website/rawspeed-website"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - Visit `http://localhost:3000`
   - The site will automatically reload when you make changes

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview

# Serve production build
npm run serve
```

## 🏗️ Project Structure

```
rawspeed-website/
├── src/                          # Source files
│   ├── styles/                   # SCSS stylesheets
│   │   ├── variables.scss        # Design system variables
│   │   ├── base.scss            # Base styles and typography
│   │   ├── components.scss      # UI components
│   │   ├── layout.scss          # Layout and grid system
│   │   └── main.scss            # Main stylesheet entry
│   ├── scripts/                 # JavaScript files
│   │   ├── main.js             # Core functionality
│   │   └── products.js         # Product catalog logic
│   ├── pages/                   # HTML pages
│   │   ├── products.html       # Product catalog
│   │   └── about.html          # About page
│   ├── assets/                  # Static assets
│   │   ├── images/             # Images and graphics
│   │   └── fonts/              # Web fonts
│   └── index.html              # Homepage
├── public/                      # Public assets
│   └── favicon.ico             # Site favicon
├── dist/                       # Built files (generated)
├── docs/                       # Documentation
├── package.json                # Dependencies and scripts
├── vite.config.js             # Build configuration
└── README.md                  # This file
```

## 🎨 Design System

### Color Palette

```scss
// Core Brand Colors
--primary-black: #000000;        // Pure black background
--secondary-black: #1B1B1B;     // Secondary surfaces
--accent-red: #CC4749;           // Primary accent color
--text-white: #FFFFFF;           // Primary text

// Interactive States
--hover-red: #B83A3C;            // Hover states
--focus-red: #E04F52;            // Focus states

// Support Colors
--card-background: #2A2A2A;      // Card backgrounds
--border-gray: #404040;          // Borders and dividers
--text-gray: #CCCCCC;            // Secondary text
```

### Typography

- **Primary Font**: Nunito - excellent readability
- **Heading Font**: Josefin Sans - impact and brand consistency
- **Base Size**: 14px with responsive scaling
- **Line Height**: 1.5 for optimal readability

### Responsive Breakpoints

```scss
--mobile: 320px;           // Small mobile
--mobile-large: 480px;     // Large mobile
--tablet: 768px;           // Tablet portrait
--tablet-large: 1024px;    // Tablet landscape
--desktop: 1200px;         // Desktop
--desktop-large: 1440px;   // Large desktop
```

## 🛠️ Development Workflow

### Available Scripts

```bash
# Development
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm run preview      # Preview production build
npm run serve        # Serve production build

# Code Quality
npm run lint         # Run ESLint
npm run format       # Format code with Prettier
npm run clean        # Clean build directory
```

### Development Features

- **Hot Module Replacement**: Instant updates during development
- **SCSS Processing**: Modern CSS with variables and nesting
- **JavaScript Bundling**: Optimized and minified for production
- **Image Optimization**: Automatic image compression
- **Legacy Browser Support**: Polyfills for older browsers
- **Source Maps**: Debug-friendly development builds

### Code Quality Tools

- **ESLint**: JavaScript linting with recommended rules
- **Prettier**: Code formatting for consistency
- **PostCSS**: CSS processing with autoprefixer
- **Sass**: Advanced CSS preprocessing

## 📱 Features & Functionality

### Homepage
- Hero section with compelling visuals
- Featured product categories
- Product showcase with interactive cards
- Company information and values
- Responsive navigation with mobile menu

### Product Catalog
- Dynamic product filtering by category
- Search functionality with real-time results
- Sort options (price, name, featured)
- Responsive product grid
- Product detail cards with ratings

### About Page
- Company story and mission
- Core values and differentiators
- Product category overview
- Call-to-action sections

### Global Features
- **Responsive Navigation**: Mobile hamburger menu with smooth animations
- **Search Functionality**: Global search with product filtering
- **Accessibility**: Keyboard navigation, screen reader support, focus management
- **Performance**: Lazy loading, optimized images, efficient CSS
- **SEO Optimized**: Semantic HTML, meta tags, structured data ready

## 🎯 Performance Optimizations

### Loading Performance
- **Critical CSS Inlining**: Above-the-fold styles load first
- **Image Lazy Loading**: Images load as they enter viewport
- **Font Optimization**: Efficient web font loading
- **Bundle Splitting**: Separate vendor and app bundles

### Runtime Performance
- **CSS Animations**: Hardware-accelerated transforms
- **JavaScript Optimization**: Debounced search and scroll handlers
- **Memory Management**: Efficient event listeners and cleanup
- **Responsive Images**: Appropriate sizes for different devices

### Metrics Goals
- **Lighthouse Performance**: 90+ score
- **First Contentful Paint**: < 1.8s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## ♿ Accessibility Features

### WCAG AA Compliance
- **Color Contrast**: Minimum 4.5:1 ratio for all text
- **Keyboard Navigation**: Full site navigation without mouse
- **Screen Reader Support**: Semantic HTML and ARIA labels
- **Focus Management**: Visible focus indicators
- **Alternative Text**: Descriptive alt text for all images

### Implementation Details
- Skip links for main content navigation
- Proper heading hierarchy (h1-h6)
- Form labels and error messaging
- High contrast focus indicators
- Screen reader accessible navigation

## 🔧 Customization Guide

### Adding New Pages

1. **Create HTML file** in `src/pages/`:
   ```html
   <!DOCTYPE html>
   <html lang="en">
   <!-- Include standard head section -->
   <!-- Add your content -->
   ```

2. **Update navigation** in header component
3. **Add to Vite config** for multi-page builds

### Modifying Styles

1. **Update variables** in `src/styles/variables.scss`
2. **Add components** in `src/styles/components.scss`
3. **Modify layout** in `src/styles/layout.scss`

### Adding Products

Modify the `SAMPLE_PRODUCTS` array in `src/scripts/products.js`:

```javascript
{
  id: 9,
  name: "Your Product Name",
  category: "category-name",
  price: 99.99,
  image: "path/to/image.jpg",
  description: "Product description",
  badges: ["New", "Featured", "Sale"],
  inStock: true,
  rating: 4.8,
  reviews: 42
}
```

## 🚀 Deployment Options

### Static Hosting (Recommended)
- **Netlify**: Drag and drop `dist/` folder
- **Vercel**: Connect Git repository for auto-deployment
- **GitHub Pages**: Push `dist/` to gh-pages branch
- **AWS S3**: Upload `dist/` contents to S3 bucket

### Traditional Hosting
- **cPanel/FTP**: Upload `dist/` contents to public_html
- **Apache/Nginx**: Serve `dist/` as document root

### Deployment Commands

```bash
# Build for production
npm run build

# The dist/ folder contains all files ready for deployment
# Upload contents of dist/ folder to your web server
```

## 🔄 Migration from Original Site

This rebuild maintains compatibility with the original RawSpeed RC site structure:

### Preserved Elements
- **URL Structure**: Maintains SEO-friendly URLs
- **Product Categories**: Same taxonomy and organization
- **Brand Identity**: Logo, colors, and messaging consistency
- **Content Hierarchy**: Navigation and information architecture

### Improvements
- **Modern Codebase**: ES6+ JavaScript, modern CSS
- **Mobile Optimization**: Responsive design patterns
- **Performance**: Faster loading and better user experience
- **Accessibility**: WCAG compliance and keyboard navigation
- **SEO**: Improved semantic HTML and meta tags

## 📊 Analytics Integration

Ready for analytics integration:

```javascript
// Example: Google Analytics 4
gtag('config', 'GA_MEASUREMENT_ID');

// Example: Track product views
ProductAnalytics.trackProductView(productId);

// Example: Track add to cart
ProductAnalytics.trackAddToCart(productId);
```

## 🐛 Troubleshooting

### Common Issues

1. **Build Fails**:
   ```bash
   # Clear node_modules and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Styles Not Loading**:
   - Check SCSS import paths in `main.scss`
   - Verify Vite CSS processing in `vite.config.js`

3. **Images Not Displaying**:
   - Ensure images are in `src/assets/images/`
   - Check file paths in HTML and CSS
   - Verify image formats (JPG, PNG, WebP supported)

4. **JavaScript Errors**:
   - Check browser console for error details
   - Verify script loading order in HTML
   - Test in development mode for detailed error messages

### Development Tips

- Use browser DevTools for responsive testing
- Check Lighthouse for performance audits
- Test accessibility with screen readers
- Validate HTML with W3C validator
- Test in multiple browsers and devices

## 📝 License

This project is built for RawSpeed RC. Please respect the original brand and content ownership.

## 🤝 Contributing

To contribute to this project:

1. Follow the existing code style and conventions
2. Test changes across different devices and browsers
3. Ensure accessibility guidelines are maintained
4. Document any new features or changes
5. Optimize for performance and SEO

## 📞 Support

For technical support or questions about this rebuild:

- Review this documentation thoroughly
- Check browser console for error messages
- Test in a clean browser profile
- Verify all dependencies are installed correctly

---

**Built with ❤️ for RC Racing Excellence**

*RawSpeed RC - Where Speed Meets Precision*