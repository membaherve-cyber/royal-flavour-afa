# Royal Flavor by AFA — Laravel 11 + MySQL
## Public website + Enterprise Hybrid AI Chatbot + Business Management Backoffice

---

## What is in this repository

| Directory | Purpose |
|---|---|
| `/src` | Original React 19 / Vite / Tailwind public website (preserved) |
| `/public` | Compiled SPA + Laravel public assets |
| `/laravel` | Full Laravel 11 application source (alternative structure) |
| `/app` | **Laravel application at the repository root** (the deployable one) |
| `/routes` | Web + API + console routes |
| `/config` | Laravel + chatbot + backoffice configuration |
| `/database` | Migrations + seeders |
| `/bootstrap` | Application bootstrap |
| `/docs` | Original documentation |

## Quick start

```bash
# 1. Install dependencies
composer install

# 2. Configure environment
cp .env.example .env
php artisan key:generate

# 3. Edit .env — set DB credentials and AI API keys
#    DB_DATABASE=royal_flavor_db
#    GROQ_API_KEY=your-groq-key
#    GEMINI_API_KEY=your-gemini-key

# 4. Run migrations and seeders
php artisan migrate
php artisan db:seed

# 5. Build the React SPA
npm install && npm run build

# 6. Serve
php artisan serve          # development
# or configure Apache/Nginx to point at /public
```

## Default logins (change immediately in production)

| Role | Email | Password |
|---|---|---|
| Owner | admin@royalflavour.cm | `RoyalFlavour2026!` |
| Accountant | comptable@royalflavour.cm | `Compta2026!` |

## Cron

```
* * * * * cd /path/to/app && php artisan schedule:run >> /dev/null 2>&1
```

Scheduled: circuit-breaker release (15 min), usage snapshot (hourly),
stale conversation pruning (daily 03:00), daily staff report (08:00).

## Public website

The React SPA is compiled to `public/index.html` by `npm run build`.
`routes/web.php` serves it for all 24 page URLs.

## Enterprise Hybrid AI Chatbot

Server-side AI Gateway at `/api/chatbot/*`. Groq (primary) and Gemini
(secondary) are called ONLY from the server — never from the browser.
Failover chain: local PHP intelligence → Groq → Gemini → verified knowledge → honest unavailable.

## Business Management Backoffice (`/admin`)

Phase 1 modules implemented:

| Module | URL | What it does |
|---|---|---|
| Dashboard | `/admin/dashboard` | Real-time financial + operational overview, 12-month trends, alerts, health indicator |
| Ma performance | `/admin/my-business` | Owner-only simplified overview (GREEN/ORANGE/RED) |
| Clients | `/admin/customers` | CRM: create, edit, profile, history, totals, outstanding balance |
| Projets & Événements | `/admin/projects` | Each catering engagement as a cost centre with contract/budget/cost/payment tracking |
| Relevé financier | `/admin/projects/{id}/statement` | Per-project financial statement (printable) |
| Paiements | on project page | Records customer payments → updates invoice, AR ledger, journal, cashbook, project |
| Main d'œuvre | on project page | Labour allocation per project, avoids double-counting salaried staff |
| Dépenses | `/admin/expenses` | Expense register with categories, project allocation, double-entry posting, cashbook update |

Financial automation implemented:
- Customer payment → updates invoice status, AR ledger, journal entry (Debit cash/credit AR), cashbook, project totals
- Expense → journal entry (Debit expense/credit cash), cashbook, project cost allocation, project financial statement
- Labour → project cost allocation (skips salaried staff to avoid double counting)
- Project recalculations → contract, invoiced, paid, costs, gross/net profit, margin, budget status
- Supplier price monitoring → flags >12% increases
- Financial health → GREEN/ORANGE/RED based on margin, overdue rate, cash cover, payables vs cash

## Database tables

**Core:** users, sessions, password_reset_tokens
**Public site data:** customers, bookings, quotations, invoices, payments
**Chatbot:** 16 chatbot_* tables
**Backoffice:** accounts, fiscal_periods, journal_entries, journal_lines,
suppliers, supplier_products, supplier_prices, inventory_categories,
inventory_items, inventory_movements, menus, recipes, recipe_ingredients,
employees, labour_allocations, expense_categories, expenses,
purchase_requests, purchase_request_lines, purchase_orders,
purchase_order_lines, goods_receipts, supplier_payments, bank_accounts,
bank_transactions, ar_ledger, ap_ledger, project_costs, audit_logs,
backoffice_settings

## Currency & accounting

- **XAF / FCFA** — no subunit, stored as unsignedBigInteger (exact, no float errors)
- Tax rates stored as `decimal(5,2)`
- Double-entry: every journal entry MUST balance (debits == credits) or it throws
- Posted entries are never mutated — corrections use reversal entries
- Chart of accounts is SYSCOHADA-aligned at the class level
- Per-project financial statements are automatic and printable

## Roles (section 19)

owner · general_manager · accountant · procurement_officer ·
event_manager · kitchen_manager · staff · admin · viewer
