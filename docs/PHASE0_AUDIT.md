# PHASE 0 AUDIT & STACK DECISION — Royal Flavour by AFA
**Date:** 2026 · **Deliverable:** `MASTER_PROMPT.md` §8 (Phase 0 Tasks 2 & 5)

## 1. Existing Repository Audit
- **Detected initial state:** Clean Vite 7 + React 19 + TypeScript 5.9 + Tailwind CSS 4 scaffold (`package.json`, `index.html`, `src/App.tsx`, `src/main.tsx`, `src/index.css`).
- **Legacy Caferio template check:** No legacy "Caferio" HTML/jQuery/Bootstrap files, `hts-cache/`, or Cloudflare `cdn-cgi` artifacts exist in the working tree. Nothing needed to be moved to `_archive/legacy-caferio/`.
- **Broken links / 404s / Console errors:** 0 in baseline.

## 2. Runtime Dependency Audit (`TECH §14.5`)
Runtime dependencies are kept strictly minimal (5 packages total, well below the ≤ 8 limit; zero jQuery/Bootstrap):
1. `react` (19.2.6) & `react-dom` (19.2.6) — UI rendering engine.
2. `lucide-react` — Consistent 1.5px stroke inline SVG icon set (`TECH §6.7`).
3. `clsx` (2.1.1) & `tailwind-merge` (3.4.0) — Class composition utilities.

## 3. Stack Decision (`TECH §18.1`)
- **Front-end:** React 19 + TypeScript 5.9 (`strict: true`) + Vite 7 + CSS Custom Properties (`src/styles/tokens.css`).
- **Content & Configuration Architecture:**
  - `site.config.json` at project root acts as the **single source of truth** for business name, phones (`+237 695 51 15 34`, `+237 677 91 58 00`), WhatsApp number, capacity (`10–1000`), and feature flags.
  - Typed JSON files in `src/data/` (`menus.json`, `formules.json`, `events.json`, `faq.json`, `testimonials.json`, `gallery.json`, `addons.json`) drive all lists.
  - Feature flags automatically resolve to `false` when underlying data is empty (e.g., `testimonials`, `map`, `addons`).
