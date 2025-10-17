#!/bin/bash

echo "🔍 Verifying SJ Media Collective Build..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if dist directory exists
if [ ! -d "dist/public" ]; then
    echo -e "${RED}❌ dist/public directory not found${NC}"
    echo "Run: npm run build"
    exit 1
fi

echo -e "${GREEN}✅ dist/public directory exists${NC}"

# Check index.html
if [ -f "dist/public/index.html" ]; then
    echo -e "${GREEN}✅ index.html found${NC}"
else
    echo -e "${RED}❌ index.html not found${NC}"
    exit 1
fi

# Check assets directory
if [ -d "dist/public/assets" ]; then
    echo -e "${GREEN}✅ assets directory exists${NC}"
    
    # Count JS files
    js_count=$(find dist/public/assets -name "*.js" -type f | wc -l | tr -d ' ')
    echo -e "${GREEN}   Found $js_count JavaScript files${NC}"
    
    # Count CSS files
    css_count=$(find dist/public/assets -name "*.css" -type f | wc -l | tr -d ' ')
    echo -e "${GREEN}   Found $css_count CSS files${NC}"
else
    echo -e "${RED}❌ assets directory not found${NC}"
    exit 1
fi

# Check for vendor-react chunk
if ls dist/public/assets/vendor-react-*.js 1> /dev/null 2>&1; then
    echo -e "${GREEN}✅ React vendor chunk found${NC}"
else
    echo -e "${RED}❌ React vendor chunk not found${NC}"
    exit 1
fi

# Check for main index chunk
if ls dist/public/assets/index-*.js 1> /dev/null 2>&1; then
    echo -e "${GREEN}✅ Main application chunk found${NC}"
else
    echo -e "${RED}❌ Main application chunk not found${NC}"
    exit 1
fi

# Check file sizes
echo ""
echo "📊 Build Statistics:"
echo "-------------------"
total_size=$(du -sh dist/public | awk '{print $1}')
echo -e "${YELLOW}Total build size: $total_size${NC}"

# List main chunks
echo ""
echo "📦 Main Chunks:"
ls -lh dist/public/assets/*.js | awk '{print "   " $9 " - " $5}'

echo ""
echo -e "${GREEN}✅ Build verification complete!${NC}"
echo ""
echo "🚀 Next steps:"
echo "   1. Clear browser cache (Cmd+Shift+R / Ctrl+Shift+R)"
echo "   2. Start server: python3 serve_spa.py 8000 dist/public"
echo "   3. Visit: http://localhost:8000"
echo "   4. Test all routes and functionality"
echo ""
echo "📚 See DEPLOYMENT_GUIDE.md for deployment instructions"




