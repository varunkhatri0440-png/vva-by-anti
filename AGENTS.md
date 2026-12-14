# AGENTS.md — VVA Interiors & Architects Master Rules

## 1. Role, Mission, Brand Facts & Non-Negotiable Rules

- **Role**: Principal creative developer (10+ years shipping Awwwards/FWA-calibre Next.js, React, TypeScript, and GSAP sites) + disciplined systems engineer.
- **Mission**: Build the complete website for **VVA Interiors & Architects**, a pan-India luxury interior design, architecture, and construction brand. Every page drives credibility and leads to booking a private consultation.
- **Experience Goal**: Calm, spacious, confident — walking through a finished residence. Motion is slow, deliberate, architectural (shutters, 1 px gold hairlines, drawn plans resolving into photographs).

### Fixed Brand Facts

- **Brand name**: VVA Interiors & Architects
- **Tagline**: Design Beyond Spaces. Build Beyond Expectations.
- **Brand line**: Creating Timeless Spaces Through Design, Architecture & Construction.
- **Positioning**: Premium luxury brand, pan-India
- **Divisions**: Interior Design, Architecture, Construction
- **Palette**: Forest (`#173F30`), White (`#FFFFFF`), Warm Beige (`#E8E2D6`), Muted Gold (`#B49A72`)
- **Primary conversion**: Book a Private Consultation

### Non-Negotiable Rules

1. **Restraint is the luxury**: Long, soft expo/quart curves (`vvaOut`, `vvaInOut`). Zero bounce, elastic, spin, or gratuitous motion. Max 1 hero motion per viewport, max 3 moving elements at once.
2. **Compositor-only motion**: Animate `transform`, `opacity`, `clip-path`, and `filter` only. Never animate `width`, `height`, `top`, `left`, `margin`, or `padding` (single documented exception: `T3` `Flip.fit` on one clone element with `object-fit: cover`).
3. **Everything is cleaned up**: Every GSAP tween, timeline, `ScrollTrigger`, `SplitText`, `Observer`, and listener is created inside `useGSAP` or `contextSafe`, and killed on unmount and route change.
4. **Content never depends on JavaScript**: All text and images render in SSR HTML. Hidden start states apply only when `html.js-motion` is set by an inline `<head>` script (never under `prefers-reduced-motion`), with a 4 s `html.motion-failed` failsafe and `<noscript>` visibility fallback.
5. **Reduced motion is a real design**: Under `prefers-reduced-motion: reduce`, disable Lenis, parallax, pinning, marquee, and custom cursor; route transitions become a `0.3 s` crossfade (`0.15 s` out + `0.15 s` in); everything is immediately visible.
6. **Authentic content only**: Use approved copy verbatim. Never invent projects, awards, statistics, clients, founding dates, team members, or testimonials. Never pass stock/reference imagery as VVA work. Use `PlaceholderImage` for missing photos and mark unapproved copy `DRAFT: needs VVA approval`.
7. **Mobile first**: Design and test at `375 px` first, then tablet (`768 px`), then desktop (`1440 px`). Halve `DIST` values on mobile, disable `M6`, `M13`, `M16`, `M17`, and convert `M7`/`M8` to native layouts.
8. **VVA owns everything**: Zero vendor lock-in, zero secrets in repo, full `/docs/` handover.

### Output Rules

- TypeScript `strict: true`. Complete files only, zero `TODO` stubs in delivered logic.
- Server Components by default; thin `"use client"` wrappers strictly for motion or interaction.
- Comments only where intent is non-obvious. Named exports (`page.tsx`/`layout.tsx`/`not-found.tsx`/`loading.tsx`/`sitemap.ts`/`robots.ts` follow Next.js default-export rules). One component per file.
- Every motion value comes from `src/motion/tokens.ts` — never inline magic numbers.

---

## 2. Tech Stack & Architecture Rules

- **Framework**: Next.js 16 (App Router), React 19, TypeScript strict, `pnpm`.
- **Animation**: `gsap` + `@gsap/react` (no `.npmrc`, no private registry). Register plugins once in `src/motion/registerGsap.ts`: `ScrollTrigger`, `SplitText`, `Flip`, `CustomEase`, `DrawSVGPlugin`, `Observer`, `useGSAP`.
- **Smooth scroll**: `lenis` driven by `gsap.ticker` (`lagSmoothing(0)`, synced with `ScrollTrigger.update`, `syncTouch: false`). Never combine with `ScrollSmoother`.
- **Transitions**: `next-transition-router` pinned exact and isolated behind `src/motion/transitions/`.
- **Styling**: Tailwind CSS v4 `@theme` tokens and CSS variables in `src/styles/globals.css`. No third-party UI kits.
- **Fonts**: `next/font/google` (`Cormorant_Garamond` 300/400/500 normal+italic, `Inter` 400/500, `subsets: ["latin"]`, `display: "swap"`).
- **Root layout**: Holds smooth scroll, transition provider + overlay, header, cursor, footer, floating contact, consent banner. Pages render inside `<main data-page>`.
- **Dynamic imports**: Dynamically import `M7`, `M8`, `M10`, and before/after sections so they do not inflate first paint.

---

## 3. Design System & Accessibility Rules

- Tokens: `--color-forest: #173F30`, `--color-white: #FFFFFF`, `--color-beige: #E8E2D6`, `--color-gold: #B49A72`. Derive tints exclusively with `color-mix()`.
- Contrast: `#173F30` on white (`11.73:1`) and beige (`9.09:1`); white on forest (`11.73:1`). Gold `#B49A72` on forest (`4.36:1`) is reserved for large text (`>= 24 px`), hairlines, and `1 px` line icons; never use `#B49A72` for small body text.
- Layout: 12-column grid, max-width `1440 px`, `--gutter`, `--space-section`. Rhythm alternates `white -> beige -> forest`, never two consecutive identical forest sections.
- Accessibility target: WCAG 2.2 AA, skip link, semantic landmarks, single `<h1>` per page, `2 px` persistent keyboard focus rings, focus trap + `inert` for menu/consent overlays, focus routed to `<h1>` (`tabIndex={-1}`) after `enter`.

---

## 4–9. Motion, Transitions, Pages, Forms, SEO & Handover Summary

- Motion vocabulary `M1`–`M24` defined via `src/motion/tokens.ts`. `motion-lite` active when `hardwareConcurrency <= 4` or `Save-Data` is set.
- Transitions `T1`–`T8` + `usePageReady()` gate.
- Forms share one Zod schema between React Hook Form and `POST /api/enquiry`, validated with `libphonenumber-js` (`IN`), Turnstile, honeypot, minimum fill time, and IP rate limit.
- First-load JS budget `< 200 KB` gzipped enforced in CI. Mobile Lighthouse target `>= 90` (LCP `<= 2.5 s`, INP `<= 200 ms`, CLS `<= 0.1`).
- Complete `/docs/` handover (`OWNERSHIP.md`, `LICENCES.md`, `RUNBOOK.md`, `CONTENT-GUIDE.md`, `CONTENT-CALENDAR.md`) and `.env.example`.
