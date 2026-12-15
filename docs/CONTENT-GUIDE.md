# Content Approval & Photography Replacement Guide — VVA Interiors & Architects

Run `node scripts/draft-sweep.mjs` at any time to list every active `<PlaceholderImage />` slot and `DRAFT: needs VVA approval` block currently in the codebase.

## 1. Copy Areas Marked `DRAFT: needs VVA approval`

These sections currently show transparent structural notes so stakeholders can review and supply authentic VVA statements prior to running `pnpm check:release`:

1. **Home — Sustainability Overview & Insights Preview** (`src/lib/data/home.ts`, `src/app/page.tsx`)
2. **About VVA** (`src/app/about/page.tsx`, `src/lib/data/about.ts`) — Studio narrative + leadership portraits/biographies (currently shows structural slots with zero invented team names or credentials)
3. **Service Divisions & 22 Subpages** (`src/lib/data/services/*`) — Hub headings use approved summaries verbatim; drafted subpage scope details carry `<DraftNotice />`
4. **Process & Sustainability Detail Pages** (`src/app/process/page.tsx`, `src/app/sustainability/page.tsx`) — Confirmed 8-stage workflow & materials notes
5. **Contact Studio Details** (`src/app/contact/page.tsx`, `src/lib/siteConfig.ts`) — Wire live phone, email, WhatsApp link, and physical studio address in Sanity Site Settings (or `siteConfig.ts`)
6. **Legal Pages** (`src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx`) — Finalise registered company name and governing jurisdiction with legal counsel

## 2. Replacing Photography Slots

- Upload approved, rights-confirmed (`>= 2400 px` wide landscape / portrait matching slot aspect ratio) photographs into Sanity CMS under `project`, `insightArticle`, or `teamMember`.
- Update Home / Division hero stills via `next/image` alongside `sizes`, crisp `alt` text, and confirmed ownership (`usageRightsConfirmed: true`). Never publish stock images as VVA projects.

## 3. Enabling Real Testimonials & Cities

- **Testimonials**: Add permission-verified entries in Sanity (`permissionConfirmed: true`); Home `#testimonials` automatically renders once >= 1 approved entry is live.
- **Locations**: Add city entries in Sanity only for cities VVA actively serves, with unique city climate & architectural notes.
