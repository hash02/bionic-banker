#!/bin/bash
# Bionic Banker Deploy Script - Ready to Run

echo "=== BIONIC-BANKER DEPLOYMENT ==="
echo ""
echo "Site files ready in dist/:"
find dist -type f -name "*.html" | while read f; do
    size=$(stat -f%z "$f" 2>/dev/null || stat -c%s "$f" 2>/dev/null)
    echo "  $(echo $f | sed 's|dist/||') ($size bytes)"
done

echo ""
echo "To deploy:"
echo "  1. Upload dist/ contents to your hosting provider"
echo "  2. Or use: npx serve dist -p 3000"
echo ""
echo "Or test locally right now:"
echo "  open dist/index.html"

echo ""
echo "Site is ready when you are, Hash."
echo ""
