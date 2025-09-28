# RawSpeed RC - Deployment Guide

## Overview

This guide covers deploying the RawSpeed RC website to various hosting platforms. The site is built as a static website that can be deployed to any static hosting service.

## Pre-Deployment Checklist

### 🔍 Quality Assurance
- [ ] **Build Success**: `npm run build` completes without errors
- [ ] **Local Testing**: `npm run preview` serves correctly
- [ ] **Cross-Browser Testing**: Chrome, Firefox, Safari, Edge
- [ ] **Mobile Testing**: iOS Safari, Android Chrome
- [ ] **Performance Audit**: Lighthouse score 90+
- [ ] **Accessibility Testing**: Screen reader compatibility
- [ ] **SEO Validation**: Meta tags, structured data
- [ ] **Content Review**: All text and images are final

### 📋 Technical Validation
- [ ] **Asset Optimization**: Images compressed and optimized
- [ ] **CSS/JS Minification**: Production build is minified
- [ ] **Error Handling**: 404 pages and error states work
- [ ] **Form Functionality**: Contact forms submit correctly
- [ ] **Search Function**: Product search works as expected
- [ ] **Navigation**: All links work and point to correct pages

## Build Process

### Production Build
```bash
# Clean previous builds
npm run clean

# Install dependencies (if needed)
npm install

# Create production build
npm run build

# Verify build
npm run preview
```

The build process creates a `dist/` directory containing all optimized files ready for deployment.

### Build Output Structure
```
dist/
├── index.html                 # Homepage
├── pages/
│   ├── products.html         # Product catalog
│   └── about.html           # About page
├── assets/
│   ├── images/              # Optimized images
│   ├── css/                 # Minified stylesheets
│   └── js/                  # Minified JavaScript
├── favicon.ico              # Site favicon
└── [other static assets]
```

## Deployment Options

### 🌟 Recommended: Netlify (Easy)

#### Method 1: Drag & Drop
1. Build the project: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist/` folder to the deployment area
4. Your site is live!

#### Method 2: Git Integration
1. Push code to GitHub/GitLab
2. Connect repository to Netlify
3. Set build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 18 (in environment variables)

#### Netlify Configuration
Create `netlify.toml` in project root:
```toml
[build]
  publish = "dist"
  command = "npm run build"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  conditions = {Role = ["admin"]}

# Cache static assets
[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### 🚀 Vercel (Modern)

#### Git Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy automatically

#### Manual Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
npm run build
vercel --prod
```

#### Vercel Configuration
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/assets/(.*)",
      "headers": {
        "Cache-Control": "public, max-age=31536000, immutable"
      }
    }
  ]
}
```

### 📁 GitHub Pages

#### Setup
1. Build the project: `npm run build`
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add deploy script to `package.json`:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```
4. Deploy: `npm run deploy`

#### Automated with GitHub Actions
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### ☁️ AWS S3 + CloudFront

#### S3 Setup
1. Create S3 bucket
2. Enable static website hosting
3. Set bucket policy for public read access
4. Upload `dist/` contents

#### AWS CLI Deployment
```bash
# Install AWS CLI and configure credentials
aws configure

# Sync files to S3
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache (if using)
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```

#### Bucket Policy Example
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

### 🔧 Traditional Hosting (cPanel/FTP)

#### FTP Deployment
1. Build the project: `npm run build`
2. Connect to your hosting via FTP
3. Upload contents of `dist/` folder to `public_html/` or equivalent
4. Ensure proper file permissions (644 for files, 755 for directories)

#### .htaccess Configuration
Create `.htaccess` in the root directory:
```apache
# Enable gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Browser caching
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 month"
    ExpiresByType application/javascript "access plus 1 month"
    ExpiresByType image/png "access plus 1 month"
    ExpiresByType image/jpg "access plus 1 month"
    ExpiresByType image/jpeg "access plus 1 month"
    ExpiresByType image/gif "access plus 1 month"
    ExpiresByType image/ico "access plus 1 month"
    ExpiresByType image/icon "access plus 1 month"
    ExpiresByType text/html "access plus 7 days"
</IfModule>

# Security headers
<IfModule mod_headers.c>
    Header always set X-Frame-Options DENY
    Header always set X-Content-Type-Options nosniff
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```

## Custom Domain Setup

### DNS Configuration
For any hosting platform, configure DNS:

1. **A Record** (for root domain):
   ```
   @ -> [hosting provider IP]
   ```

2. **CNAME Record** (for www subdomain):
   ```
   www -> [hosting provider domain]
   ```

### SSL Certificate
Most modern hosting platforms provide free SSL:
- **Netlify**: Automatic Let's Encrypt
- **Vercel**: Automatic SSL
- **GitHub Pages**: Automatic for custom domains
- **Traditional Hosting**: Often included or available

## Performance Optimization

### CDN Integration
For global performance, consider CDN:
- **Cloudflare**: Free tier available
- **AWS CloudFront**: Pay-as-you-go
- **KeyCDN**: Affordable option

### Caching Strategy
```
Static Assets (CSS, JS, Images): 1 year
HTML Files: 1 week or no-cache for dynamic content
Fonts: 1 month
```

## Monitoring & Analytics

### Performance Monitoring
```javascript
// Add to head of HTML
<script>
  // Google Analytics 4
  gtag('config', 'GA_MEASUREMENT_ID');

  // Core Web Vitals
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      console.log(entry.name, entry.value);
    }
  }).observe({entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift']});
</script>
```

### Uptime Monitoring
Free options:
- **UptimeRobot**: 50 monitors free
- **StatusCake**: Basic monitoring
- **Pingdom**: Limited free tier

## Troubleshooting

### Common Issues

#### Build Failures
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### Asset Loading Issues
- Verify all file paths are relative
- Check case sensitivity (important on Linux servers)
- Ensure images are in correct format (JPG, PNG, WebP)

#### Performance Issues
- Enable gzip compression
- Optimize images (use WebP format)
- Minimize CSS and JavaScript
- Enable browser caching

#### Mobile Display Issues
- Test viewport meta tag
- Verify responsive breakpoints
- Check touch target sizes (minimum 44px)

### Debug Deployment
```bash
# Test production build locally
npm run build
npm run preview

# Check for errors in browser console
# Verify all assets load correctly
# Test all functionality
```

## Security Considerations

### Headers Configuration
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'
```

### File Permissions
- HTML/CSS/JS files: 644
- Directories: 755
- No executable permissions needed

## Backup Strategy

### Automated Backups
- **Git Repository**: Primary backup
- **Hosting Platform**: Most provide automatic backups
- **Manual Backups**: Download production files periodically

### Recovery Plan
1. **Code Recovery**: Git repository
2. **Asset Recovery**: Cloud storage backup
3. **Database Recovery**: If using dynamic features
4. **DNS Recovery**: Document current settings

## Maintenance

### Regular Tasks
- Monitor performance metrics
- Update dependencies monthly
- Review security headers
- Test functionality quarterly
- Backup verification

### Update Process
```bash
# Update dependencies
npm update

# Test locally
npm run dev
npm run build
npm run preview

# Deploy new version
[follow deployment steps]
```

---

## Quick Reference

### Emergency Rollback
```bash
# If using git-based deployment
git revert [commit-hash]
git push origin main

# If using manual deployment
# Re-upload previous dist/ folder
```

### Support Contacts
- **Netlify**: [support.netlify.com](https://support.netlify.com)
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **GitHub**: [support.github.com](https://support.github.com)

This deployment guide ensures reliable, performant hosting for the RawSpeed RC website across various platforms.