# KK Princess 3.1 — registered costumes and coloring

Public static GitHub Pages project, Thai language, no external backend or analytics. Sixteen distinct illustrated outfit layers, eight wardrobe categories with automatic matching headwear, footwear and backgrounds on outfit selection, and ten preschool activities. The maze has been removed; coloring replaces it. Addition only, memory cards 4, sequence 2. Coloring offers 16 derived line-art sheets, 24 named colors, bucket fill, brush, eraser, undo, clear, and PNG export. No original child photos or names in public code.

## Asset update
The required 154-file WebP asset module is provided as a replacement site/assets-pack.mjs in the V3.1 asset ZIP. All costume layers share a 420×640 canvas. Art is derived from approved concept drawings; the coloring sheets are automated line extraction and may still need manual line cleanup. The visual test suite records real browser screenshots, but does not independently certify illustration quality. Keep main unchanged until the new asset pack is uploaded, automated checks pass, and screenshots are reviewed.

## Development
Node 22+, npm ci, npm run check, npm run build, npx playwright install chromium, npm run test:e2e. GitHub Actions tests desktop/mobile/tablet and deploys from main only. GitHub Pages: https://ratchaphon-j.github.io/kk-princess/.
