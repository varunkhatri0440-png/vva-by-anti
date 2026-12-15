# Editorial & Portfolio Content Calendar — VVA Interiors & Architects

Recommended steady cadence once initial real commissions are documented in Sanity CMS:

| Cadence    | Content Type                                     | Sanity Schema             | Checklist Before Publish                                                                                  |
| ---------- | ------------------------------------------------ | ------------------------- | --------------------------------------------------------------------------------------------------------- |
| Monthly    | Completed Residential / Architectural Case Study | `project`                 | Verify rights-confirmed photography, room/material palette, conditional Client Brief permission           |
| Bi-monthly | Studio Perspective Essay                         | `insightArticle`          | Add structured anchor headings for `ArticleToc`, cover image alt text, practical non-promotional insights |
| Quarterly  | Client Perspective Quote                         | `testimonial`             | Written permission saved (`permissionConfirmed: true`) before publishing                                  |
| As Served  | Regional City Page                               | `cityPage`                | Confirm `genuinelyServed: true` and unique local context/climate prose (no doorway copy)                  |
| Quarterly  | Pre-Release Hygiene Audit                        | CI (`pnpm check:release`) | Confirm zero lingering `<PlaceholderImage />` or `DRAFT:` labels in public routes                         |
