# DEPLOYMENT GUIDE — Royal Flavour by AFA
**Deliverable:** `MASTER_PROMPT.md` Phase 8 Task 3 & `TECHNICAL_DOCUMENTATION.md` §20

## 1. Build Commands
```bash
npm install
npm run build
```
The production output is generated in `dist/`.

## 2. Environment Variables
Copy `.env.example` to `.env` on the production server (never commit `.env` to git) and configure:
- `SITE_URL`
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`
- `PAYMENTS_MODE=off` (keep `off` until the Mobile Money merchant account is approved and tested in sandbox).

## 3. Pre-Launch Checklist (`TECH §20`)
1. Confirm which phone number is active on WhatsApp (**O-04** in `docs/OPEN_ITEMS.md`).
2. Fill legal identifiers in `site.config.json` (`legal.companyName`, `rccm`, `niu`, `host`).
3. Validate proposed dishes (`src/data/menus.json`) and formules (`src/data/formules.json`).
4. Configure HTTPS + SPF/DKIM/DMARC records on the domain.
5. Submit `/sitemap.xml` in Google Search Console.
