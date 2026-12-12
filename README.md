# KK Princess 2.0

A Thai-language, static storybook arcade: 12 illustrated SVG princesses and 10 activities (memory, counting, arithmetic, patterns, odd-one-out, sequence, ordering, maze, star collection, dress-up).

## Development

Node 22 or newer. Run `npm ci`, `npm run check`, `npm run build`, `npx playwright install chromium`, and `npm run test:e2e`. Preview with `node scripts/serve.mjs` at http://127.0.0.1:4173.

## Delivery

GitHub Pages only: https://ratchaphon-j.github.io/kk-princess/

Repository Settings → Pages → Source must be **GitHub Actions**. A missing Pages site causes configure-pages HTTP 404; initialize the site once with repository administration permission (`gh api --method POST repos/ratchaphon-j/kk-princess/pages -f build_type=workflow`). Do not add personal access tokens to the workflow. Deployment uses the built-in GITHUB_TOKEN with pages:write and id-token:write.

Pushes to main run unit checks, build and browser tests at desktop, mobile and tablet sizes before deployment, then repeat browser tests against the live URL. Pull requests run checks without deploying.

## Privacy and accessibility

All artwork is original vector illustration; no child photographs, accounts, analytics, Firebase, external fonts, external runtime services or credentials. Stars are stored only in localStorage and can be cleared with the reset button. Dress-up exports an SVG locally. Sound is synthesized on-device after the user opts in. Controls support keyboard and touch, dialogs support Escape and focus return, and reduced-motion preferences are respected. There are no time limits or ads.

## Scope

Characters are twelve named color/hair variants of one original illustration system. These are lightweight mini-games, not a 3D game engine. Browser tests emulate viewport/touch sizes; physical-device testing and external accessibility audits are separate release checks.
