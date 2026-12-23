# Ashritha Chit Funds

A frontend-only corporate information website for Ashritha Chit Funds, part of Ashritha Group. All example figures and branch entries are fictional educational samples. The site does not provide customer accounts, forms, payments, APIs or tracking.

## Requirements

- Node.js 20.9 or later
- npm

## Install and develop

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. The project uses the Next.js App Router, strict TypeScript, Tailwind CSS design tokens, and Lucide icons.

## Validation

```bash
npm run typecheck
npm run lint
npm test
npx playwright install chromium
npm run test:e2e
```

Playwright runs the route and interaction tests in desktop Chromium and a mobile Chromium device profile. In CI, set `CI=1` to avoid reusing an existing development server.

## Production and static deployment

```bash
npm run build
```

Next.js statically exports the website into `out/`. Deploy the contents of that folder to a static host. No Node.js server is required at runtime. All example detail routes are generated during the build.

Before publication, replace draft disclosures with approved legal copy and verify company identity, regulatory disclosures, official contact information, branch locations, complaint channels, and the hosting provider's privacy practices. Company mission and vision statements were not supplied and should only be published after approval. No current chit plan details were provided; the example figures are fictional educational calculations and must not be presented as schemes. This project intentionally has no enquiry form, enrolment or payment feature. Do not publish fictional samples as real schemes or locations.

## Project map

- `app/` — App Router routes, metadata and global design styles
- `components/` — shared navigation, page elements and client-side interactions
- `lib/content.ts` — FAQ, glossary, sample branch and checklist content
- `lib/examples.ts` — approved example values, calculation functions and Indian rupee formatting
- `tests/` — Vitest calculation tests
- `e2e/` — Playwright browser tests

The visit checklist is stored in browser local storage only. It is not transmitted by the checklist feature. Legal and privacy copy is explicitly marked as draft pending review.
