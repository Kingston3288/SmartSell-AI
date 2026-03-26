# SellSmart AI

A premium, demo-ready seller strategy experience built with Next.js (App Router), TypeScript, Tailwind, shadcn-style components, Framer Motion, and Recharts. The app is optimized for mobile-first conversion, soft gradients, and glassmorphism, with a full interactive flow from landing to lead capture.

## Quick start

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Tech stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS (v4) with inline theme tokens
- shadcn-inspired UI primitives (button, card, tabs, slider, switch, progress, badge)
- Framer Motion for smooth transitions
- Recharts for data viz
- Lucide icons

## Project structure
- `src/app/page.tsx` — Landing + full in-app flow, mobile/desktop navigation, demo toggles
- `src/app/layout.tsx` — Font, metadata, global shell
- `src/app/globals.css` — Design tokens, gradient background, glass styles
- `src/components/ui/*` — Reusable UI primitives (shadcn-style)
- `src/components/charts/*` — Reusable chart components (value, proceeds, simulator, ROI, market, score)
- `src/lib/utils.ts` — `cn` helper
- `src/lib/tokens.ts` — Brand palette & gradients (ready for central theming)

## Major screens implemented
1) Landing + hero with CTA, social proof, comparison
2) Address onboarding with suggestions & progress
3) Quick property questions (chips / buttons)
4) Home value estimator with adjustable sliders and comps
5) Net proceeds calculator with stacked bar chart
6) Listing performance simulator (three pricing strategies)
7) Pre-sale score with actions and radial viz
8) Renovation ROI with filters and priority cards
9) Marketing preview generator (listing copy, IG, video, site, email)
10) Local market intelligence (trend chart + signals)
11) Agent differentiation table
12) AI seller assistant (mocked chat + prompts)
13) Plan summary & downloadable actions
14) Lead capture / consult booking

## Adding real data later
- **Valuation / comps**: replace mock data in `page.tsx` with API results (e.g., MLS/AVM). Map into `valueSeries` and `proceedsData` structures.
- **Net sheet**: swap `proceedsData` + breakdown items with server-calculated line items.
- **Simulator**: plug real scenario modeling (DOM, price sensitivity) into `strategyData`.
- **Market intel**: feed real metrics into `marketTrend` + signals card.
- **Assistant**: connect to your chat backend; wire the input handler in the AI assistant card.
- **Images/media**: swap Unsplash placeholders in the marketing section with CMS/asset URLs.

## Design tokens
Key CSS variables live in `globals.css` and `src/lib/tokens.ts` (`--color-brand`, `--color-muted`, gradients). Swap these to re-skin the experience quickly.

## Testing / lint
```bash
npm run lint
```

## Deployment
The app is static-friendly and ready for Vercel. No server routes are required for the demo; drop in API calls when integrating live data.
