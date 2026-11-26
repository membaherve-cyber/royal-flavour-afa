# REFERENCE TEARDOWN — `tout-est-grace.com`
**Date:** 2026 · **Deliverable:** `MASTER_PROMPT.md` Phase 0 Task 3 & `TECHNICAL_DOCUMENTATION.md` §3.3.3

> **IP & Originality Rule:** `tout-est-grace.com` is analysed strictly for **information architecture, page set, section order, and conversion flow**. Zero text, headlines, pack names, images, icons, code, or styles are copied.

## 1. Sitemap & Page Anatomy Observed on `tout-est-grace.com`
- **Home (`/`)**: Welcome banner → positioning statement → Spécialités teaser → Prestations teaser → Qui sommes-nous + counters → Vente à emporter teaser → Photos/Vidéos teaser → Contact block.
- **Spécialités (`/specialites`)**: Dishes grouped by course.
- **Prestations (`/prestations`)**: Service tiers and event support.
- **Qui sommes-nous (`/qui-sommes-nous`)**: Brand story and values.
- **Vente à emporter (`/vente-a-emporter`)**: Take-away ordering page (Dropped for Royal Flavour per `TECH §5.3` — replaced by Delivery & Equipment + Quote Wizard).
- **Photos – Vidéos (`/photos-videos`)**: Visual gallery.
- **Contact**: Phone + basic contact form.

## 2. Concrete Weaknesses to Beat (`TECH §3.3.3 #7`)
1. **No structured quote wizard:** Visitors face a generic contact form instead of a guided event configurator (event type, guest count 10–1,000, cuisine selection, dish tray).
2. **Narrow culinary positioning:** Reference focuses on a single cuisine; Royal Flavour highlights **three distinct culinary universes** (Cameroonian, African, European) with interactive tabs and course filtering.
3. **No dish-to-quote selection tray:** Visitors cannot pick dishes while browsing the menu and carry them into their quote request.
4. **No instant WhatsApp pre-filled conversion flow:** Royal Flavour adds contextual WhatsApp deep links per dish, per formule, in the sticky mobile bar, and on the confirmation page (`/merci`) with a reference number (`RF-YYYYMMDD-XXXX`).
5. **Unverifiable counters on Home:** Reference uses generic experience/event counters; Royal Flavour replaces this with a factual **Capacity Band** (`3 cuisines à votre table · 3 univers d'événements · 10 → 1 000 invités`).
6. **Dedicated pages per event universe:** Royal Flavour provides tailored landing pages for Private (`/evenements-prives`), Professional (`/evenements-professionnels`), and Associative (`/evenements-associatifs`) events.
7. **Accessibility & Typography:** Royal Flavour enforces WCAG 2.1 AA contrast ratios, keyboard-navigable tabs/lightbox, `prefers-reduced-motion`, and automated French typographic spacing.
8. **Structured Data & SEO:** Royal Flavour generates clean `FoodEstablishment` JSON-LD from `site.config.json` with unique French metadata per route.

## 3. Appendix A — Reference Parity Matrix (`TECH Appendix A`)

| Area | Reference Observation | Decision | Royal Flavour Implementation | Phase |
|---|---|---|---|---|
| Navigation & IA | Simple top nav | **Improve** | Glass header + Services dropdown + Sticky mobile bar (`Appeler · WhatsApp · Devis`) | 1–2 |
| Home page structure | Hero → Spécialités → Prestations → About → Gallery → Contact | **Improve** | 12-section conversion architecture (`TECH §7.1`) | 2 |
| Menu organised by course | Course-based list | **Improve** | 3 Cuisine tabs + 6 Course filters + Dish selection tray (`src/data/menus.json`) | 2 |
| Formules by service type | Pack/prestation tiers | **Improve** | 5 original formules (`Buffet Royal`, `Service à Table`, `Cocktail`, `Entreprise & Livraison`, `Clé en Main`) | 2 |
| Add-on services | Optional extras | **Defer** | `src/data/addons.json` with `offered: false` until client confirms (O-17) | 2 |
| Take-away page | `/vente-a-emporter` | **Drop** | Replaced by `/livraison-et-materiel` and Quote Wizard up to 1,000 guests | 2–3 |
| Large-order / Event form | Plain form | **Improve** | 5-step Quote Wizard (`/devis`) + `sessionStorage` autosave + `/merci` WhatsApp recap | 3 |
| Gallery | Dynamic photo page | **Improve** | Category filter + `<dialog>` lightbox + truthful empty state until client photos arrive | 2, 4 |
| Contact | Phone + form | **Improve** | 2 phones (copyable) + WhatsApp + validated form + conditional map | 3 |
| Testimonials | Static mentions | **Improve** | Consent-gated (`consent: true`), hidden automatically when empty | 2 |
| FAQ | None prominent | **Improve** | 12 objection-handling Q&As on `/faq` + 4-item excerpt on Home | 2 |
| Legal pages | Minimal | **Improve** | `/mentions-legales`, `/confidentialite`, `/conditions-reservation` | 2 |
