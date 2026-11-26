# OPEN ITEMS REGISTER — Royal Flavour by AFA
**Maintained per `MASTER_PROMPT.md` §4–§5 & `TECHNICAL_DOCUMENTATION.md` §2.2**

All missing client facts are stored as empty values in `site.config.json` or flagged `validated: false` / `offered: false` in `src/data/*.json`. Dependent UI degrades invisibly until provided.

| ID | Missing Item | Current Safe Default Applied | Where to Update |
|---|---|---|---|
| **O-01** | Postal address & city | Address & Google Maps hidden (`features.map = false`) | `site.config.json` → `contact.address` |
| **O-02** | Opening hours | Displays « Sur rendez-vous — contactez-nous par WhatsApp » | `site.config.json` → `contact.hours.fr` |
| **O-03** | Business email | Public email link hidden | `site.config.json` → `contact.email` |
| **O-04** | Confirm which phone is on WhatsApp | Uses `+237 695 51 15 34` (`whatsapp.confirmed: false`) | `site.config.json` → `contact.whatsapp` |
| **O-05** | Official vector logo & final brand palette | Provisional SVG wordmark + Ink/Gold/Burgundy/Cream tokens | `src/components/DesignSystem.tsx` & `tokens.css` |
| **O-06** | Social media URLs (Facebook, Instagram, TikTok, YouTube) | Social icons hidden in footer & JSON-LD | `site.config.json` → `social` |
| **O-07** | Production domain name & hosting provider | Relative canonical paths | `site.config.json` → `site.url` |
| **O-08** | Professional client photos & optional hero video | On-brand SVG panels (`data-placeholder="true"`, « Photo à venir ») | `src/data/gallery.json` & `menus.json` |
| **O-09** | Client testimonials with written consent | Section & nav link hidden (`features.testimonials = false`) | `src/data/testimonials.json` |
| **O-10** | Legal identifiers (Raison sociale, RCCM, NIU, Hébergeur) | `[À COMPLÉTER]` markers on legal pages only | `site.config.json` → `legal` |
| **O-11** | Delivery zones & rental equipment catalogue | Generic wording without unverified zones | `CONTENT_PACK_FR.md` §5.5 |
| **O-12** | Client validation of the 42 proposed dishes | Flagged `validated: false` in `src/data/menus.json` | `src/data/menus.json` |
| **O-13** | Client validation of the 5 proposed formules | Flagged `validated: false` in `src/data/formules.json` | `src/data/formules.json` |
| **O-14** | Mobile Money merchant account & deposit percentage | `payments.mode = "off"` | `site.config.json` → `payments` |
| **O-15** | Confirm whether English (`/en/`) is required | French only (`features.english = false`) | `site.config.json` → `features.english` |
| **O-16** | Years of experience, founder story, team details | Warm, factual brand copy without invented numbers | `src/pages/CatalogPages.tsx` (`AProposPage`) |
| **O-17** | Confirm which add-on options are offered | All 5 options set to `offered: false` (hidden) | `src/data/addons.json` |
| **O-18** | 15s brand hero video | 3-slide interactive hero with pause/play control | `src/pages/HomePage.tsx` |
