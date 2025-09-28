#!/bin/bash

# RawSpeed RC Website Build Script
# This script builds the website for production deployment

set -e  # Exit on any error

echo "🏁 RawSpeed RC Website Build Process"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed. Please install Node.js 18+ and try again."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2)
REQUIRED_VERSION="18.0.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" != "$REQUIRED_VERSION" ]; then
    echo "❌ Error: Node.js version $NODE_VERSION is too old. Please upgrade to Node.js 18+ and try again."
    exit 1
fi

echo "✅ Node.js version: $NODE_VERSION"

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root directory."
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies already installed"
fi

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf dist/

# Run linting (optional)
echo "🔍 Running code quality checks..."
npm run lint --if-present || echo "⚠️  Linting not configured or failed"

# Build for production
echo "🏗️  Building for production..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Error: Build failed - dist directory not created"
    exit 1
fi

# Verify essential files exist
ESSENTIAL_FILES=("dist/index.html" "dist/pages/products.html" "dist/pages/about.html")

for file in "${ESSENTIAL_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ Error: Essential file missing: $file"
        exit 1
    fi
done

echo "✅ Essential files verified"

# Get build statistics
BUILD_SIZE=$(du -sh dist/ | cut -f1)
FILE_COUNT=$(find dist/ -type f | wc -l)

echo ""
echo "🎉 Build completed successfully!"
echo "================================"
echo "📁 Build directory: dist/"
echo "📊 Total size: $BUILD_SIZE"
echo "📄 Files created: $FILE_COUNT"
echo ""
echo "🚀 Ready for deployment!"
echo ""
echo "Quick start options:"
echo "  • Test locally: npm run preview"
echo "  • Deploy to Netlify: Drag dist/ folder to netlify.com"
echo "  • Deploy to Vercel: vercel --prod"
echo "  • Upload to FTP: Copy dist/ contents to public_html/"
echo ""
echo "📖 See docs/DEPLOYMENT.md for detailed deployment instructions"