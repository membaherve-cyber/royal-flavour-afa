# Royal Flavor by AFA — Laravel + MySQL Backend

> **Conversion of the original React/Vite site to PHP Laravel 11 + MySQL,** with the
> **Enterprise Hybrid AI Chatbot** (Groq primary · Gemini secondary · local PHP
> intelligence · verified knowledge fallback).

## Architecture

| Layer | Technology |
|---|---|
| Frontend | Laravel Blade + vanilla JS (brand CSS preserved) |
| Backend | **Laravel 11 / PHP 8.2+** |
| Database | **MySQL 8 / MariaDB 10.6+** (utf8mb4) |
| AI Gateway | Server-side PHP — the browser **never** touches Groq or Gemini |
| Auth | Laravel session + role middleware (`admin`, `staff`) |
| Mail | Laravel over the existing SMTP |
| Queue/cache | `database` driver (no Redis, no Node, no Docker needed) |
| PDF quotations | `barryvdh/laravel-dompdf` (bilingual FR/EN) |

### Failover chain (`config/chatbot.php`)

```
Layer 1  local       local PHP intelligence (no external call, no quota)
Layer 2  groq        primary external AI   (openai/gpt-oss-120b → gpt-oss-20b)
Layer 3  gemini      secondary external AI (gemini-2.5-flash)
Layer 4  knowledge   verified DB knowledge fallback
         honest      "I can't confirm that" — never an invented answer
```

Handles HTTP 400/401/403/429/500/502/503/504, connection failures, timeouts,
malformed responses and `Retry-After`. Circuit breakers and rate limits are
**persisted in MySQL**.

## Installation

```bash
cd laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate        # users, business tables, 16 chatbot_* tables
php artisan db:seed        # verified knowledge from the original site data
php artisan storage:link
```

Create the first administrator:

```bash
php artisan tinker
>>> App\Models\User::create(['name'=>'Admin','email'=>'you@royalflavour.cm',
...   'password'=>bcrypt('YOUR-STRONG-PASSWORD'),'role'=>'admin']);
```

## Environment variables (server-side only)

```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=royalflavour
DB_USERNAME=
DB_PASSWORD=

GROQ_ENABLED=true
GROQ_API_KEY=                 # https://console.groq.com
GROQ_MODEL=openai/gpt-oss-120b
GROQ_MODEL_FALLBACK=openai/gpt-oss-20b
GROQ_DAILY_LIMIT=5000

GEMINI_ENABLED=true
GEMINI_API_KEY=               # https://aistudio.google.com/app/apikey
GEMINI_MODEL=gemini-2.5-flash
GEMINI_DAILY_LIMIT=5000

AI_LOCAL_FIRST=true
AI_CONFIDENCE_THRESHOLD=0.72
AI_MAX_INPUT_TOKENS=4000
AI_MAX_OUTPUT_TOKENS=450
AI_HISTORY_MESSAGES=6

CHATBOT_NOTIFY_EMAIL=staff@royalflavour.cm
MAIL_HOST= MAIL_PORT= MAIL_USERNAME= MAIL_PASSWORD=
```

## Cron (one line)

```
* * * * * cd /path/to/laravel && php artisan schedule:run >> /dev/null 2>&1
```

Tasks: circuit-breaker release (15 min), usage snapshot (hourly),
stale conversation pruning (daily 03:00), daily staff report (08:00).

## API endpoints (`/api/chatbot`)

| Method | Path | Purpose |
|---|---|---|
| POST | `/message` | Visitor message → AI reply |
| GET | `/bootstrap` | Brand, greeting, suggestions |
| GET | `/suggestions` | Localised suggestions |
| GET | `/conversation/{uuid}` | Replay conversation |
| POST | `/conversation/{uuid}/clear` | Clear history + memory |
| POST | `/conversation/{uuid}/feedback` | 👍/👎 |
| POST | `/conversation/{uuid}/handover` | Escalate to human |
| POST | `/conversation/{uuid}/quote` | Submit confirmed quote request |

All POSTs require JSON + `X-CSRF-TOKEN`, are IP-throttled and guarded by
`VerifyChatbotOrigin`.

## Security controls

| Control | Implementation |
|---|---|
| API keys server-side only | `.env` + `config/chatbot.php`; never in Blade/JS |
| Prompt-injection resistance | `PromptInjectionGuard` (detection + system-prompt hardening) |
| Output redaction | `ResponseNormalizer::clean()` strips model names, URLs, `sk-`/`AIza` keys |
| **No invented prices** | `guardCommercialClaims()` discards replies with XAF/FCFA, "gratuit", discounts, availability claims |
| Input sanitisation | `MessageNormalizer::sanitize()` — control chars, 2 000-char cap |
| CSRF | `csrf_token()` on every widget POST |
| SQL injection | 100 % Eloquent bindings — no raw user SQL |
| XSS | Blade escaping + `escapeHtml()` in JS (only `**bold**` inlined) |
| Rate limiting | `throttle:chatbot` + persistent per-provider/model/IP tables |
| Circuit breaker | `chatbot_provider_health`: open → half-open → closed |
| RBAC | `role:admin,staff` on all `/admin/*` |
| Session isolation | `SESSION_DRIVER=database`, regeneration on login |
| Financial control | Chatbot **cannot** approve quotations, confirm bookings or mark invoices paid — staff-only endpoints |

## Administration dashboard (`/admin`)

Dashboard (counts, provider health, usage) · Conversations (transcripts,
slots, flags) · Prospects/CRM (stage, priority, scoring, follow-ups, notes) ·
Knowledge base (add/edit/publish/unpublish/delete) · AI monitoring (Groq &
Gemini status, failures, failover, latency, last 100 calls, unanswered
questions) · Analytics (calls per provider 14 days, language split) ·
Settings (API keys masked, managed only in `.env`).

## Tables created

**Business:** `users`, `sessions`, `password_reset_tokens`, `customers`,
`bookings`, `quotations`, `invoices`, `payments`

**Chatbot:** `chatbot_conversations`, `chatbot_messages`, `chatbot_memory`,
`chatbot_knowledge`, `chatbot_intents`, `chatbot_provider_health`,
`chatbot_rate_limits`, `chatbot_usage_logs`, `chatbot_feedback`,
`chatbot_settings`, `chatbot_requests`, `chatbot_leads`, `chatbot_lead_notes`,
`chatbot_followups`, `chatbot_event_requirements`, `chatbot_unanswered`

All migrations have a tested `down()`. Nothing destructive runs without
explicit approval.

## What was preserved from the original site

Every public URL, the full page set, the brand design system
(Ink `#14110F` / Gold `#C9A24B` / Crimson `#C41E24` / Cream `#FCF9F4`),
Playfair Display + DM Sans + Poppins + Allura typography, the FR/EN switcher,
the hero video (autoplay once, stops on smile, never loops, no scroll lock),
per-route SEO, `robots.txt`, `sitemap.xml`, JSON-LD `FoodEstablishment`,
skip link, `prefers-reduced-motion`, and the Cameroon phone validator.

The original React/TypeScript source remains in `/src` as the reference
implementation of the visual design.

## Not yet implemented (honest limitations)

These require your production credentials / hosting access and are documented
as remaining deployment actions rather than being faked:

1. **Live provider verification** — run `php artisan tinker` and call the
   gateway once against real Groq/Gemini keys to confirm model availability.
2. **SMTP delivery** — set `MAIL_*` and `CHATBOT_NOTIFY_EMAIL`, then send a test.
3. **PDF quotation generation** — `barryvdh/laravel-dompdf` is declared; a
   `QuotationPdfController` needs wiring to your approved template.
4. **Mobile Money** — `PAYMENTS_MODE=off` until the merchant account is approved.
5. **WhatsApp Business API** — disabled until an approved integration exists.
6. **Automated test suite** — `phpunit.xml` + feature tests for the gateway
   failover matrix (§3.2) are the next Stage-3 deliverable.
