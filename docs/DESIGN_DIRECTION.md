# DESIGN DIRECTION — Royal Flavour by AFA
**Version 2.0 · Deliverable:** `MASTER_PROMPT.md` Phase 0 Task 4 & `TECHNICAL_DOCUMENTATION.md` §6

## 1. Two Candidate Directions Evaluated

### Direction A — « Noir & Or » (Architectural Evening Gala)
- **Surfaces:** Deep Ink (`#14110F`) & Warm Charcoal (`#1F1A17`) for hero, capacity band, story section, and final CTA; Warm Cream (`#FAF5EC`) & Pure White (`#FFFFFF`) for reading-intensive menu/formule cards.
- **Accents:** Royal Gold (`#C9A24B`) for primary CTAs (with `#14110F` ink text) and ornamental dividers; Deep Burgundy (`#7A1F2B`) for eyebrows and « Sur devis » badges on light cards.

### Direction B — « Crème & Bordeaux » (Daylight Ceremonial Table)
- **Surfaces:** Predominantly Cream (`#FAF5EC`) and Sand (`#F1E6D3`), with Burgundy (`#7A1F2B`) headers and buttons.

### Recommendation Adopted: **Direction A (« Noir & Or » Alternating Surface Rhythm)**
Direction A creates immediate visual separation from standard catering templates and the reference site, combining dark ceremonial hero/story bands (`#14110F`) with high-legibility cream/white (`#FAF5EC` / `#FFFFFF`) catalogue sections.

## 2. Verified WCAG 2.1 AA Contrast Matrix (`TECH §6.2`)

| Foreground | Background | Ratio | Status & Usage Rule |
|---|---|---|---|
| Ink `#14110F` | Cream `#FAF5EC` | **17.3:1** | ✅ Primary headings on cream |
| Ink `#14110F` | White `#FFFFFF` | **18.8:1** | ✅ Card headings on white |
| Body `#2B2420` | Cream `#FAF5EC` | **14.1:1** | ✅ Body copy on cream |
| Muted `#6E625A` | Cream `#FAF5EC` | **5.4:1** | ✅ Secondary descriptions |
| Burgundy `#7A1F2B` | Cream `#FAF5EC` | **9.4:1** | ✅ Eyebrows & « Sur devis » badge on light surfaces |
| White `#FFFFFF` | Burgundy `#7A1F2B` | **10.2:1** | ✅ Active course filter pills |
| Gold `#C9A24B` | Ink `#14110F` | **7.8:1** | ✅ Eyebrows, numerals & active tab text on dark ink |
| Ink `#14110F` | Gold `#C9A24B` | **7.8:1** | ✅ Primary CTA buttons (never white text on gold) |
| White `#FFFFFF` | WhatsApp `#0F7A6C` | **5.2:1** | ✅ WhatsApp CTAs & floating action |
| Gold `#C9A24B` | White / Cream | 2.2:1 | ❌ **Forbidden** for text — used only as decorative lines/borders |
