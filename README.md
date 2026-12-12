# KK Princess

A Thai-language storybook educational web game, hosted entirely on GitHub Pages. No Firebase, external backend, analytics, accounts or runtime AI.

## Play

Expected address after Pages is enabled: https://ratchaphon-j.github.io/kk-princess/

Current milestone: playable memory-game prototype with four difficulty levels, local stars, original decorative SVG symbols and responsive layout. Personalized character illustrations and the other nine planned games are not yet implemented.

## Deployment (one-time setup)

In repository Settings → Pages → Build and deployment → Source, choose GitHub Actions.
In Actions, run the Game checks workflow on main if necessary. Successful checks publish only the built static game. Future pushes to main automatically check, build and deploy. Pull requests run checks only.

## Development

Node.js 22 or newer. No dependencies required.

- npm test — game-logic tests
- npm run check — syntax and tests
- npm run build — generate dist/

## Privacy

The repository and Pages are public. Do not commit original personal photographs, identifying personal data or credentials. Review personalized illustrations before publication. Progress is stored locally on each device.
