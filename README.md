# Karlos Sanchez — sales portfolio

A static, one-page portfolio for prospect conversations. Built with Next.js, TypeScript and local editorial fonts.

## Preview and production

```sh
npm ci
npm run dev
npm run build
npm start
```

Development and production preview use port 3000, so stop the dev server before running `npm start`. The production preview serves the exported `out/` directory without Next.js server features. To use another port, set `PORT`.

Deploy the contents of `out/` to a static host. No database, secrets, forms backend or environment configuration is required. This task prepares the export; it does not publish a public deployment.

## Content

- Compact hero with the offer, stack, conversation and work CTAs.
- Four service areas.
- Exactly three projects: UTMZAP, Sophie / TRJ Clean Service, and remote browser automation.
- Short delivery process and direct contact section.

Contact values are centralized in `components/contact-links.ts`. Conversation buttons and the visible phone number open WhatsApp in a new tab. WhatsApp messages and complete email subjects/bodies follow the selected language and are URL-encoded programmatically. LinkedIn uses the public profile linked from Karlos's GitHub.

All interface copy is in `components/locales.ts`. The PT / EN header control switches immediately without navigation. On first visit, a browser language starting with `pt` selects Brazilian Portuguese; otherwise English is used. An explicit choice is saved under `karlos-portfolio-language` in localStorage. Storage failures fall back gracefully. Text reserves natural wrapping for both locales, with only the active translation visible and accessible, so language changes do not shift the layout.

## Performance and accessibility

The page is statically prerendered in English and hydrated for lightweight client-side language selection. No i18n dependency, 3D/WebGL dependency, animation library or pinned section is used. A single 12px CSS entrance is disabled with reduced motion. Without JavaScript, English content, navigation and contact links remain available; the language switcher is hidden.

The supplied project assets are compressed as WebP: 144,112 bytes for UTMZAP and 28,304 bytes for Sophie, 172,416 bytes combined (about 89% smaller than the PNG originals). Original PNGs remain unchanged. The third project is an HTML/CSS architecture diagram, not a generated screenshot.

Images are lazy-loaded with explicit dimensions, fonts are local, section links are native anchors, and interactive elements have visible keyboard focus.

## Verification

```sh
npm run build
npm run verify
```

Verification runs against the actual static export using the same server as `npm start`. It covers desktop, laptop, tablet, 390px/320px mobile, reduced motion and JavaScript-disabled browsing. It checks image loading, project count, section anchors, contact links, overflow, stacked mobile layouts, absence of pinned/WebGL content and the preserved checkpoint checksum.

Evidence is written to `test-results/sales/`. Existing verification script entry points redirect to the sales checks.

## Preserved immersive version

The five-stage K portfolio is preserved in:

- `.checkpoints/immersive-2026-09-16.zip`
- `.checkpoints/immersive-2026-09-16.manifest.json`

All 26 source/configuration/asset files were verified by SHA-256. See `.checkpoints/README.md` for restoration instructions. Extract into a separate directory and run `npm ci`; do not overwrite this sales version. The archive is outside `public/` and is not included in the deployable export.
