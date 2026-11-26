# Royal Flavour by AFA — Project Knowledge (the agent reads this file automatically)

## What this project is
A **premium, "USD 10,000-grade" lead-generation website** for **Royal Flavour by AFA**, a catering business ("traiteur & événementiel") in Cameroon, built by **Yahlogic International Ltd**.
- Default language: **French**. Optional English version later (Phase 7).
- Business goal: turn visitors into **quote requests, WhatsApp conversations, phone calls and (later) Mobile Money deposits**.
- Menus are shown **without prices** — « Sur devis ».
- Event capacity: **10 to 1,000 guests**. Cuisines: **Cameroonian, African, European**.
- Services: delivery, on-site service, equipment rental.
- Event families: private (wedding, birthday, baptism, communion, family meals) · professional (seminar, product launch, corporate cocktail, gala, Christmas party) · associative/public (banquet, year-end party, official reception).

## Reference clone (important)
**`tout-est-grace.com` is the reference site.** Replicate its **structure, page set, section order, content model and conversion flow** — then beat it on design, speed, mobile, accessibility, SEO and lead capture.
**Never copy** its text, headlines, pack/formule names, photos, icons, logo, brand name, code, CSS or metadata. Rebuild from scratch in Royal Flavour's own brand. Findings go in `docs/REFERENCE_TEARDOWN.md` and `docs/TECHNICAL_DOCUMENTATION.md` Appendix A.
An earlier "Caferio" restaurant-template build may exist in the folder: **do not build on it** — inventory it, then archive it to `_archive/legacy-caferio/`.

## Skills directive (mandatory)
Use **all relevant skills, agents, commands and tools** available — including **ECC**, **Apple-style / HIG-inspired design skills**, frontend-design, design-system, motion, accessibility, SEO, performance, security, testing and French-copy skills. Inventory them first (`docs/SKILLS_PLAN.md`); if one is missing, say so and apply the manual equivalent (TECH §23). Log skills used in every report. Skills never override the hard rules below.

## Quality bar
Scored with the 12-criterion scorecard (TECH §19.3): **≥ 108/120, no criterion < 8, zero P1**. Apple-style restraint: clarity, whitespace, confident typography, real full-bleed imagery, purposeful motion (always optional under `prefers-reduced-motion`).

## Source of truth — read before any task, never contradict
| File | Purpose |
|---|---|
| `docs/MASTER_PROMPT.md` | Mission, non-negotiable rules, skills directive, phased plan, report format |
| `docs/TECHNICAL_DOCUMENTATION.md` | Reference-clone brief, architecture, design system, page specs, forms, API, payments, SEO, QA, scorecard |
| `docs/CONTENT_PACK_FR.md` | All French copy, menus, formules, FAQ, microcopy, SEO metadata, email templates |
| `site.config.json` | Business facts (name, phones, WhatsApp, address, social, feature flags). **Single source of truth.** |
| `docs/OPEN_ITEMS.md` | Facts still missing from the client (maintained by the agent) |
| `docs/CHANGELOG.md` | One entry per task (maintained by the agent) |
| `docs/SKILLS_PLAN.md`, `docs/REFERENCE_TEARDOWN.md`, `docs/DESIGN_DIRECTION.md` | Created in Phase 0 |

Reference sections by number (e.g. "TECH §9") instead of pasting whole documents into the chat.

## Stack (filled in Phase 0)
- Framework / generator: React 19 + Vite 7 (static single-file & standard bundle) + TypeScript 5.9 (strict) + CSS Custom Properties (`src/styles/tokens.css`) + Tailwind CSS 4
- Backend for forms/payments: Stateless JSON endpoints (`/api/quote`, `/api/contact`, `/api/health`) compatible with Node/Serverless or PHP 8.1 cPanel + WhatsApp-first fallback
- Dev command: `npm run dev` · Build command: `npm run build` · Preview command: `npm run preview` · Output folder: `dist/`

## Hard rules (short version — full list in MASTER_PROMPT §5)
1. Visible text is French. `<html lang="fr">`. French typography (« », non-breaking space before `: ; ? !`).
2. **No prices, no cart, no discounts** anywhere. Use the « Sur devis » badge and the « Demander un devis » CTA.
3. **Never invent facts** (address, hours, email, years of experience, statistics, testimonials, awards). Missing → read `site.config.json`; empty → hide the element and log it in `docs/OPEN_ITEMS.md`.
4. Reference = structure only. No template demo content, no content copied from `tout-est-grace.com` or other catering sites, no stock-photo hotlinks, no AI-generated images passed off as real.
5. Phones, WhatsApp, email, address come only from `site.config.json`. Never hard-code them in components.
6. No secrets in front-end code. API keys live in server environment variables (`.env`, never committed).
7. Mobile-first. Test at 360 / 768 / 1024 / 1440 px. Home ≤ 1.5 MB on first load; JS ≤ 250 KB gzip; Lighthouse mobile ≥ 85 perf, ≥ 95 a11y/BP/SEO.
8. Do not delete files: move removed pages/assets to `_archive/` and log it.
9. After every task: run the dev/build server and automated gates, check the browser console and 404s, fix, then log in `docs/CHANGELOG.md`.
10. One phase at a time; stop at each report; wait for "Proceed to Phase N".
11. Simplest solution that meets the acceptance criteria wins. Note assumptions in the changelog; ask only about blocking decisions.

## Brand quick reference
- Name: **Royal Flavour by AFA** · Tagline (FR): « Des saveurs royales pour vos plus beaux moments »
- Phones: +237 695 51 15 34 / +237 677 91 58 00 (confirm which one is on WhatsApp — O-04)
- Palette (provisional until the logo arrives): ink `#14110F`, gold `#C9A24B`, burgundy `#7A1F2B`, cream `#FAF5EC`
- Fonts: Playfair Display (headings), DM Sans (body) — self-hosted WOFF2
- Voice: warm, elegant, confident; vouvoiement; short sentences; no unverifiable superlatives
