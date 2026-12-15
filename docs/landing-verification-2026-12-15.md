# Public landing verification

The landing passed the local checks and Cloudflare preview browser checks.

## Scope

Issue: legend-h-99/zaad-mobile#2.
Branch: codex/fix-GH-2-landing.
Base: 17f1c85497efff6ca2ae34b71c56a47ff7247d8a.
Preview: https://566bb454.zaad-mobile.pages.dev/.

The isolated worktree excludes existing uncommitted remediation work in the main clone.
The build preserves the existing Supabase project and empty backend API configuration.
This deployment does not enable a new report-analysis backend.

## Checks

- TypeScript: passed.
- ESLint for changed TypeScript files: passed.
- Jest: seven suites and 42 tests passed.
- Static export: passed. The initial HTML contains the landing, title, description, canonical URL, and Arabic direction.
- Private route export: anonymous HTML contains no account content and includes noindex metadata.
- Independent local review: no remaining blockers. No PR approval markers were created.

## Browser evidence

Chrome checked the preview at widths 390 and 1440 pixels.
The page showed one H1, eleven sections, seven FAQ entries, and no horizontal page overflow.
The FAQ opened. Registration and login links reached their respective screens.
A fresh direct reports request redirected to login. The browser reported no JavaScript errors.

## Limits

Actual account creation and authenticated health-data flows were not exercised.
iOS and Android device behavior was not verified. Keyboard and screen-reader audits were not completed.
No claims of search ranking or AI-engine citation were verified.

## Build command

Use `NODE_OPTIONS=--no-experimental-webstorage npm run build:prod` with this local Node 25 runtime.
See docs/agdr/AgDR-0001-public-web-landing.md.
