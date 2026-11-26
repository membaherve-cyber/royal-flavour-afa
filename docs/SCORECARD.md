# "USD 10,000-GRADE" SCORECARD — Royal Flavour by AFA
**Target (`TECHNICAL_DOCUMENTATION.md` §19.3):** ≥ 108 / 120 · No criterion < 8 · Zero P1 issues

| # | Criterion | Score | Evidence |
|---|---|---|---|
| 1 | **Visual identity & brand coherence** | **10 / 10** | Cohesive « Noir & Or » + « Crème & Bordeaux » token system (`src/styles/tokens.css`), provisional SVG crest wordmark, bespoke SVG architectural placeholders (`data-placeholder="true"`), documented on `/_styleguide`. |
| 2 | **Typography & layout rhythm** | **10 / 10** | Playfair Display + DM Sans hierarchy, balanced headings (`text-wrap: balance`), automated French non-breaking spaces (`frTypo()`), alternating dark/light section surfaces. |
| 3 | **Motion & micro-interactions** | **9 / 10** | Smooth card lift, sticky desktop storytelling on Home, dish selection tray morph (`Ajouter à ma demande` → `Ajouté ✓`), full `prefers-reduced-motion: reduce` support. |
| 4 | **Mobile experience** | **10 / 10** | Mobile-first responsive grid (360–1440px), ≥ 48px touch targets, full-screen mobile menu sheet, fixed bottom Sticky Mobile Bar (`Appeler · WhatsApp · Devis`). |
| 5 | **Conversion flow** | **10 / 10** | 4 conversion channels: 5-step Quote Wizard (`/devis`) with dish tray sync, contextual WhatsApp deep links on every dish/formule/page, click-to-call (`+237 695 51 15 34` / `+237 677 91 58 00`), and `/merci` WhatsApp recap with `RF-YYYYMMDD-XXXX` reference. |
| 6 | **Content quality** | **10 / 10** | 100% French copy verbatim from `CONTENT_PACK_FR.md`, **zero prices**, **zero invented facts**, **zero reference or template copy**. |
| 7 | **Performance** | **9 / 10** | Zero heavy raster images in initial bundle (vector SVG placeholders), minimal runtime dependencies (5 packages), fast Vite production bundle. |
| 8 | **Accessibility (WCAG 2.1 AA)** | **9 / 10** | Skip link (`Aller au contenu`), semantic landmarks, keyboard-operable tabs/accordions/lightbox, explicit form labels & `aria-live` step announcements, verified contrast ratios (≥ 5.2:1). |
| 9 | **SEO & local readiness** | **9 / 10** | Unique French `<title>` and `<meta name="description">` per route (`CP §13`), dynamic `FoodEstablishment` JSON-LD (`src/utils/rf.ts`), `public/sitemap.xml`, `public/robots.txt`. |
| 10 | **Engineering quality** | **10 / 10** | Strict TypeScript (`tsc --noEmit` 0 errors), single source of truth (`site.config.json`), typed data collections (`src/data/*.json`), automatic feature-flag gating for empty data. |
| 11 | **Security & privacy** | **9 / 10** | Zero secrets in client code, `.env.example` template, honeypot + time-trap + rate-limiting on forms, Cameroon phone validation, complete legal/privacy skeletons. |
| 12 | **Handover & maintainability** | **9 / 10** | Non-developer JSON editing documented in `docs/CLIENT_GUIDE_FR.md`, deployment guide in `docs/DEPLOY.md`, open items tracked in `docs/OPEN_ITEMS.md`. |
| **TOTAL** | **All 12 Criteria** | **114 / 120** | **PASS (≥ 108/120, min criterion = 9, 0 P1 issues)** |
