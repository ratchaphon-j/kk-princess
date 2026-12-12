# KK Princess 3.0 — Approved storybook artwork

A Thai-language, static storybook arcade: 12 illustrated SVG princesses and 10 activities (memory, counting, arithmetic, patterns, odd-one-out, sequence, ordering, maze, star collection, dress-up).

## Development

Node 22 or newer. Run `npm ci`, `npm run check`, `npm run build`, `npx playwright install chromium`, and `npm run test:e2e`. Preview with `node scripts/serve.mjs` at http://127.0.0.1:4173.

## Delivery

GitHub Pages only: https://ratchaphon-j.github.io/kk-princess/

Repository Settings → Pages → Source must be **GitHub Actions**. A missing Pages site causes configure-pages HTTP 404; initialize the site once with repository administration permission (`gh api --method POST repos/ratchaphon-j/kk-princess/pages -f build_type=workflow`). Do not add personal access tokens to the workflow. Deployment uses the built-in GITHUB_TOKEN with pages:write and id-token:write.

Pushes to main run unit checks, build and browser tests at desktop, mobile and tablet sizes before deployment, then repeat browser tests against the live URL. Pull requests run checks without deploying.

## Privacy and accessibility

The illustration system uses cropped and registered WebP artwork from approved generated concept images; no original photographs or personal names are included in the asset module., accounts, analytics, Firebase, external fonts, external runtime services or credentials. Stars are stored only in localStorage and can be cleared with the reset button. Dress-up exports an SVG locally. Sound is synthesized on-device after the user opts in. Controls support keyboard and touch, dialogs support Escape and focus return, and reduced-motion preferences are respected. There are no time limits or ads.

## Scope

Twelve fairy-tale looks (six original garment designs and six colorways), eight editable wardrobe categories, original illustrated game icons, shorter games for preschool children and an optional device-local nickname. The public source does not embed the child's name. These are lightweight mini-games, not a 3D game engine. Browser tests emulate viewport/touch sizes; physical-device testing and external accessibility audits are separate release checks.

## V3 asset installation / review

The registered artwork module `site/assets-pack.mjs` is generated separately (97 WebP assets, including recolor variants). Add this single file to the V3 branch. Until it is present, builds intentionally fail rather than publishing placeholder artwork. After upload, run all existing checks and visually review real screenshots. Keep main/Pages unchanged until the pull request is ready. The art extraction is a first-pass registered crop and still needs visual edge cleanup in some combinations.
