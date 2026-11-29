<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Chatbot schema. Every table is prefixed chatbot_ so it never collides
 * with any existing business structure.
 */
return new class extends Migration
{
    public function up(): void
    {
        // ------------------------------------------------------------------
        // Conversations & messages
        // ------------------------------------------------------------------
        Schema::create('chatbot_conversations', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('language', 5)->default('fr');
            $table->string('status', 24)->default('active')->index(); // active | handed_over | closed
            $table->text('rolling_summary')->nullable();              // token-optimised context
            $table->json('context')->nullable();                       // slots: event_type, guests, date, city...
            $table->unsignedInteger('message_count')->default(0);
            $table->unsignedInteger('input_tokens')->default(0);
            $table->unsignedInteger('output_tokens')->default(0);
            $table->string('last_provider', 32)->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->string('user_agent', 255)->nullable();
            $table->timestamp('last_activity_at')->nullable()->index();
            $table->timestamps();
        });

        Schema::create('chatbot_messages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('chatbot_conversations')->cascadeOnDelete();
            $table->enum('role', ['user', 'assistant', 'system', 'tool']);
            $table->text('content');
            $table->string('provider', 32)->nullable();        // local | groq | gemini | knowledge
            $table->string('model', 64)->nullable();
            $table->unsignedInteger('intent_id')->nullable();
            $table->float('confidence', 5, 4)->nullable();
            $table->unsignedInteger('input_tokens')->default(0);
            $table->unsignedInteger('output_tokens')->default(0);
            $table->unsignedInteger('latency_ms')->nullable();
            $table->boolean('is_flagged')->default(false);     // allergy / complaint / handover
            $table->timestamps();
            $table->index(['conversation_id', 'created_at']);
        });

        // ------------------------------------------------------------------
        // Long-term memory (preferences, unresolved questions, persistent facts)
        // ------------------------------------------------------------------
        Schema::create('chatbot_memory', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('chatbot_conversations')->cascadeOnDelete();
            $table->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $table->string('slot', 64)->index();               // event_type, guests, city, date, diet, language...
            $table->text('value')->nullable();
            $table->float('confidence', 5, 4)->default(1);
            $table->string('source_message_id', 64)->nullable();
            $table->timestamps();
            $table->unique(['conversation_id', 'slot']);
        });

        // ------------------------------------------------------------------
        // Knowledge base (admin managed, verified business information only)
        // ------------------------------------------------------------------
        Schema::create('chatbot_knowledge', function (Blueprint $table) {
            $table->id();
            $table->string('category', 64)->index();           // company | services | menu | booking | quotation | faq | policy
            $table->string('title', 180);
            $table->text('body_fr');
            $table->text('body_en')->nullable();
            $table->json('keywords')->nullable();              // FR + EN synonyms for matching
            $table->unsignedInteger('priority')->default(100); // lower = matched first
            $table->boolean('is_published')->default(true)->index();
            $table->string('source', 64)->default('admin');    // admin | seeded_from_site_config
            $table->foreignId('updated_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
            $table->fullText(['title', 'body_fr', 'body_en']);
        });

        // ------------------------------------------------------------------
        // Intents (local intelligence layer)
        // ------------------------------------------------------------------
        Schema::create('chatbot_intents', function (Blueprint $table) {
            $table->id();
            $table->string('key', 64)->unique();               // greeting, menu_wedding, quote_request...
            $table->string('label_fr', 120);
            $table->string('label_en', 120);
            $table->json('patterns_fr')->nullable();           // regex / keyword patterns
            $table->json('patterns_en')->nullable();
            $table->json('synonyms')->nullable();
            $table->string('handler', 64)->nullable();         // LocalIntelligenceEngine method
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('priority')->default(100);
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Provider health & circuit breakers (persistent)
        // ------------------------------------------------------------------
        Schema::create('chatbot_provider_health', function (Blueprint $table) {
            $table->id();
            $table->string('provider', 32)->unique();          // groq | gemini
            $table->string('model', 64)->nullable();
            $table->enum('status', ['healthy', 'degraded', 'open', 'half_open'])->default('healthy')->index();
            $table->unsignedInteger('failure_count')->default(0);
            $table->unsignedInteger('success_count')->default(0);
            $table->timestamp('last_failure_at')->nullable();
            $table->timestamp('last_success_at')->nullable();
            $table->timestamp('circuit_opened_at')->nullable();
            $table->timestamp('cooldown_until')->nullable()->index();
            $table->unsignedInteger('avg_latency_ms')->default(0);
            $table->string('last_error_code', 16)->nullable();
            $table->string('last_error_message', 255)->nullable();
            $table->timestamp('retry_after_until')->nullable();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Persistent rate limits (per provider / per model / daily)
        // ------------------------------------------------------------------
        Schema::create('chatbot_rate_limits', function (Blueprint $table) {
            $table->id();
            $table->string('scope', 48)->index();              // global | provider:groq | model:... | ip:x.x.x.x
            $table->string('period_key', 24)->index();         // 2026-11-28 | 2026-11-28T14 | ...
            $table->enum('window', ['minute', 'hour', 'day'])->index();
            $table->unsignedInteger('hits')->default(0);
            $table->unsignedInteger('limit')->default(0);
            $table->timestamp('window_starts_at');
            $table->timestamp('window_ends_at')->index();
            $table->timestamps();
            $table->unique(['scope', 'period_key', 'window']);
        });

        // ------------------------------------------------------------------
        // Usage logs (audit trail + analytics). Never fabricate token counts.
        // ------------------------------------------------------------------
        Schema::create('chatbot_usage_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->nullable()->constrained('chatbot_conversations')->nullOnDelete();
            $table->string('provider', 32)->index();           // local | groq | gemini | knowledge
            $table->string('model', 64)->nullable();
            $table->unsignedInteger('input_tokens')->default(0);
            $table->unsignedInteger('output_tokens')->default(0);
            $table->boolean('tokens_reported')->default(false); // true only if provider reported usage
            $table->unsignedInteger('latency_ms')->nullable();
            $table->unsignedSmallInteger('http_status')->nullable();
            $table->boolean('success')->default(true);
            $table->string('error_code', 24)->nullable();
            $table->string('fallback_from', 32)->nullable();
            $table->timestamp('created_at')->index();
        });

        // ------------------------------------------------------------------
        // Visitor feedback
        // ------------------------------------------------------------------
        Schema::create('chatbot_feedback', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('chatbot_conversations')->cascadeOnDelete();
            $table->foreignId('message_id')->nullable()->constrained('chatbot_messages')->nullOnDelete();
            $table->boolean('helpful')->index();
            $table->text('comment')->nullable();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Settings (admin editable, credentials masked in the UI)
        // ------------------------------------------------------------------
        Schema::create('chatbot_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 64)->unique();
            $table->text('value')->nullable();
            $table->boolean('is_secret')->default(false);
            $table->string('group', 32)->default('general');
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Structured quotation requests captured by the conversational engine
        // ------------------------------------------------------------------
        Schema::create('chatbot_requests', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid')->unique();
            $table->string('reference', 32)->unique();          // RF-YYYYMMDD-XXXX
            $table->foreignId('conversation_id')->nullable()->constrained('chatbot_conversations')->nullOnDelete();
            $table->foreignId('customer_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('booking_id')->nullable()->constrained()->nullOnDelete();
            $table->string('full_name');
            $table->string('phone', 32);
            $table->string('email')->nullable();
            $table->enum('event_type', ['prive', 'pro', 'asso'])->default('prive');
            $table->string('event_subtype')->nullable();
            $table->date('event_date')->nullable();
            $table->boolean('date_flexible')->default(false);
            $table->string('city')->nullable();
            $table->string('venue')->nullable();
            $table->unsignedInteger('guest_count')->nullable();
            $table->string('catering_style')->nullable();
            $table->json('menu_preferences')->nullable();
            $table->json('services')->nullable();
            $table->text('dietary_requirements')->nullable();
            $table->string('budget_range')->nullable();
            $table->text('special_instructions')->nullable();
            $table->string('language', 5)->default('fr');
            $table->enum('status', ['new', 'reviewing', 'quoted', 'converted', 'lost'])->default('new')->index();
            $table->boolean('requires_human_review')->default(true);
            $table->timestamps();
            $table->index(['event_date', 'guest_count']);
        });

        // ------------------------------------------------------------------
        // CRM leads
        // ------------------------------------------------------------------
        Schema::create('chatbot_leads', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 32)->unique();
            $table->foreignId('customer_id')->constrained()->cascadeOnDelete();
            $table->foreignId('conversation_id')->nullable()->constrained('chatbot_conversations')->nullOnDelete();
            $table->foreignId('request_id')->nullable()->constrained('chatbot_requests')->nullOnDelete();
            $table->string('full_name');
            $table->string('phone', 32);
            $table->string('email')->nullable();
            $table->enum('event_type', ['prive', 'pro', 'asso'])->nullable();
            $table->date('event_date')->nullable();
            $table->unsignedInteger('guest_count')->nullable();
            $table->string('city')->nullable();
            $table->unsignedTinyInteger('score')->default(0)->index();  // configurable qualification
            $table->enum('stage', [
                'new_lead', 'contacted', 'requirements_collected', 'quotation_preparation',
                'quotation_sent', 'negotiation', 'booking_confirmed', 'completed', 'lost',
            ])->default('new_lead')->index();
            $table->enum('priority', ['low', 'normal', 'high', 'urgent'])->default('normal')->index();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->string('phone_hash', 64)->nullable()->index();      // duplicate detection
            $table->string('email_hash', 64)->nullable()->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('chatbot_lead_notes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lead_id')->constrained('chatbot_leads')->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('body');
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Follow-ups
        // ------------------------------------------------------------------
        Schema::create('chatbot_followups', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lead_id')->constrained('chatbot_leads')->cascadeOnDelete();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->enum('status', ['pending', 'scheduled', 'contacted', 'responded', 'completed'])->default('pending')->index();
            $table->timestamp('due_at')->nullable()->index();
            $table->timestamp('completed_at')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Structured event requirements collected progressively
        // ------------------------------------------------------------------
        Schema::create('chatbot_event_requirements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->constrained('chatbot_conversations')->cascadeOnDelete();
            $table->foreignId('request_id')->nullable()->constrained('chatbot_requests')->nullOnDelete();
            $table->string('field', 64)->index();               // event_type, guests, date, city, dishes...
            $table->text('value')->nullable();
            $table->boolean('is_complete')->default(false);
            $table->timestamp('collected_at');
            $table->timestamps();
            $table->unique(['conversation_id', 'field']);
        });

        // ------------------------------------------------------------------
        // Unanswered questions (knowledge-base gaps)
        // ------------------------------------------------------------------
        Schema::create('chatbot_unanswered', function (Blueprint $table) {
            $table->id();
            $table->foreignId('conversation_id')->nullable()->constrained('chatbot_conversations')->nullOnDelete();
            $table->text('question');
            $table->string('language', 5)->default('fr');
            $table->string('detected_intent', 64)->nullable();
            $table->unsignedInteger('occurrences')->default(1);
            $table->boolean('resolved')->default(false)->index();
            $table->timestamps();
            $table->index(['question', 'language']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('chatbot_unanswered');
        Schema::dropIfExists('chatbot_event_requirements');
        Schema::dropIfExists('chatbot_followups');
        Schema::dropIfExists('chatbot_lead_notes');
        Schema::dropIfExists('chatbot_leads');
        Schema::dropIfExists('chatbot_requests');
        Schema::dropIfExists('chatbot_settings');
        Schema::dropIfExists('chatbot_feedback');
        Schema::dropIfExists('chatbot_usage_logs');
        Schema::dropIfExists('chatbot_rate_limits');
        Schema::dropIfExists('chatbot_provider_health');
        Schema::dropIfExists('chatbot_intents');
        Schema::dropIfExists('chatbot_knowledge');
        Schema::dropIfExists('chatbot_memory');
        Schema::dropIfExists('chatbot_messages');
        Schema::dropIfExists('chatbot_conversations');
    }
};
