# FORMS & VALIDATION TEST PLAN — Royal Flavour by AFA
**Deliverable:** `MASTER_PROMPT.md` Phase 3 & `TECHNICAL_DOCUMENTATION.md` §9–§10

## 1. Cameroon Phone Number Validator (`validateCameroonPhone`)
- **Regex:** `^(?:\+?237)?(6\d{8})$` after stripping spaces, dots, hyphens, and parentheses.
- **Accepted inputs:** `695 51 15 34`, `695511534`, `237695511534`, `+237 677 91 58 00` → normalized to E.164 `+237695511534`.
- **Rejected inputs:** landline/short numbers, non-Cameroon prefixes, fewer/more than 9 digits starting with `6`.

## 2. 5-Step Quote Wizard (`/devis`) Test Cases
1. **Step 1 (Votre événement):** Selecting Privé / Professionnel / Associatif updates subtype pills; query params `?type=pro&formule=cocktail` preselect fields.
2. **Step 2 (Date & invités):** Enforces guest count `10` to `1 000` and required city/venue.
3. **Step 3 (Vos envies):** Syncs with `sessionStorage` Dish Selection Tray (`rf_selected_dishes_v2`); requires ≥ 1 service.
4. **Step 4 (Détails):** Optional notes (≤ 2,000 chars), zero prices shown.
5. **Step 5 (Coordonnées & Récapitulatif):** Displays full recap with « Modifier » buttons; validates name, Cameroon phone, optional email, and mandatory consent checkbox.
6. **Anti-abuse:** Honeypot (`website` field), time-trap (< 1.5s), and rate-limit (max 5 submissions / 10 min).
7. **Confirmation (`/merci`):** Generates `RF-YYYYMMDD-XXXX` reference and builds URL-encoded WhatsApp recap link.
