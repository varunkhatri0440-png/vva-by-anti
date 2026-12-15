# Ownership & Infrastructure Handover — VVA Interiors & Architects

## 1. Domain, Code & Vendor Independence

- **Source Code**: Owned 100% by VVA Interiors & Architects (`src/` is self-contained Next.js 16 + TypeScript). Zero proprietary animations or runtime platform lock-in.
- **Fonts**: `Cormorant Garamond` & `Inter` self-bundled automatically at build time via `next/font/google` (no external CDN font beacons).
- **Database / CMS**: Sanity CMS schemas live inside `src/sanity/schemas/` and `sanity.config.ts` with GROQ read/write queries isolated inside `src/lib/cms/`. Any future headless CMS swap requires replacing only `src/lib/cms/`.
- **Email & Forms**: `/api/enquiry` uses standard Zod validation (`src/lib/enquirySchema.ts`) and dispatches through Resend (`src/lib/mailer.ts`) plus optional webhooks (`CRM_WEBHOOK_URL`).

## 2. Accounts Controlled by VVA

All production credentials should reside in accounts owned directly by VVA Interiors & Architects before launch:

1. **Hosting Platform** (e.g., Vercel / Node container) + Custom Domain DNS (`NEXT_PUBLIC_SITE_URL`)
2. **Sanity.io Project** (`CMS_PROJECT_ID`, `CMS_DATASET`, `CMS_READ_TOKEN`, `CMS_WRITE_TOKEN`, `CMS_WEBHOOK_SECRET`)
3. **Resend Domain & API Key** (`EMAIL_PROVIDER_API_KEY`, `ENQUIRY_TO_EMAIL`)
4. **Cloudflare Turnstile** (`NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY`)
5. **Google Tag Manager / GA4** (`NEXT_PUBLIC_GTM_ID`, Consent Mode v2 enabled)

## 3. Environment Variables Reference (`.env.example`)

Copy `.env.example` to `.env.local` for local verification or populate them inside your deployment dashboard:

- `NEXT_PUBLIC_SITE_URL`: Canonical production origin (e.g. `https://vvainteriors.in`)
- `NEXT_PUBLIC_GTM_ID`: Optional GTM container (`GTM-...`); omit during local development
- `ENQUIRY_TO_EMAIL`: Verified VVA consultation inbox email
- `EMAIL_PROVIDER_API_KEY`: Resend API key for enquiry notifications
- `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile anti-spam challenge pair
- `CRM_WEBHOOK_URL`: Optional HTTPS webhook receiving JSON copies of enquiries
- `CMS_PROJECT_ID`, `CMS_DATASET`, `CMS_READ_TOKEN`, `CMS_WRITE_TOKEN`, `CMS_WEBHOOK_SECRET`: Sanity integration & instant webhook ISR revalidation
