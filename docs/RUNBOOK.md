# Operations & Maintenance Runbook — VVA Interiors & Architects

## 1. Local Verification Commands

Run in sequence using `pnpm`:

- `pnpm install --frozen-lockfile` — Restore locked dependencies cleanly
- `pnpm lint` — ESLint (Next.js core web vitals + React Compiler rules)
- `pnpm format:check` — Prettier formatting check (run `pnpm format` to auto-format)
- `pnpm typecheck` — Strict TypeScript check (`strict: true`, `noUncheckedIndexedAccess: true`)
- `pnpm build` — Production Turbopack build
- `pnpm check:budget` — Asserts first-load gzip JS stays `<= 200 KB` on every route
- `pnpm test:e2e` — Playwright tests across Desktop Chrome (`1440x900`) and Mobile Chrome (`375x812`)
- `node scripts/draft-sweep.mjs` — Inventories remaining image placeholders and DRAFT notices
- `pnpm check:release` — Full production pre-flight gate requiring zero `<PlaceholderImage />` and zero `DRAFT: needs VVA approval` strings

## 2. Publishing Content Safely via Sanity CMS

1. **Projects**: Set `archived: false`, fill summary + concept + scope, and verify `usageRightsConfirmed: true` on at least one gallery photo before publishing. To remove an older project from public view without losing historical URLs/records, toggle `archived: true` rather than deleting.
2. **Testimonials**: Do NOT publish unless `permissionConfirmed` is checked in Sanity. Unconfirmed records are ignored by GROQ queries automatically.
3. **City Pages (`/locations/[city]`)**: Keep `genuinelyServed: false` unless VVA actively serves that city AND every unique field (`localContext`, `climaticConsiderations`, `serviceFocus`, `uniqueNarrative`, `faqs`) contains original prose tailored to that city.
4. **Revalidation Webhook**: Configure Sanity webhook to `POST` to `/api/revalidate` with header signed by `CMS_WEBHOOK_SECRET` so published edits invalidate cached pages instantly.

## 3. Incident & Recovery Checks

- **Consultation form alerts not arriving**: Check `EMAIL_PROVIDER_API_KEY`, `ENQUIRY_TO_EMAIL`, Resend sending domain verification, and `/api/enquiry` logs. Inquiries are also logged to Sanity (`_type == "enquiry"`) when `CMS_WRITE_TOKEN` is configured.
- **Unexpected animation freeze**: Built-in 4 s `html.motion-failed` failsafe guarantees all copy & images become readable even if GSAP fails to boot. Check browser console errors first.
