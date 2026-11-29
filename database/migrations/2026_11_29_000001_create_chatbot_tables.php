<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Leads / CRM Table
        if (!Schema::hasTable('chatbot_leads')) {
            Schema::create('chatbot_leads', function (Blueprint $table) {
                $table->id();
                $table->string('full_name');
                $table->string('phone')->nullable();
                $table->string('email')->nullable();
                $table->string('city')->nullable();
                $table->integer('lead_score')->default(10);
                $table->string('status')->default('new'); // new, contacted, qualified, lost, converted
                $table->string('assigned_to')->nullable();
                $table->text('internal_notes')->nullable();
                $table->timestamps();
            });
        }

        // 2. Conversations Table
        if (!Schema::hasTable('chatbot_conversations')) {
            Schema::create('chatbot_conversations', function (Blueprint $table) {
                $table->id();
                $table->string('session_uuid')->unique();
                $table->string('language', 5)->default('fr');
                $table->foreignId('lead_id')->nullable()->constrained('chatbot_leads')->nullOnDelete();
                $table->string('status')->default('active');
                $table->text('summary')->nullable();
                $table->string('last_intent')->nullable();
                $table->timestamps();
            });
        }

        // 3. Messages Table
        if (!Schema::hasTable('chatbot_messages')) {
            Schema::create('chatbot_messages', function (Blueprint $table) {
                $table->id();
                $table->foreignId('conversation_id')->constrained('chatbot_conversations')->cascadeOnDelete();
                $table->enum('role', ['user', 'assistant', 'system']);
                $table->text('content');
                $table->string('provider', 30)->default('local');
                $table->string('model', 60)->nullable();
                $table->integer('tokens_in')->default(0);
                $table->integer('tokens_out')->default(0);
                $table->integer('latency_ms')->default(0);
                $table->json('metadata')->nullable();
                $table->timestamps();
            });
        }

        // 4. Quotations Table
        if (!Schema::hasTable('chatbot_quotations')) {
            Schema::create('chatbot_quotations', function (Blueprint $table) {
                $table->id();
                $table->string('reference_code', 30)->unique();
                $table->foreignId('lead_id')->nullable()->constrained('chatbot_leads')->nullOnDelete();
                $table->string('event_family', 50)->nullable();
                $table->string('event_type', 100);
                $table->date('event_date')->nullable();
                $table->string('event_location')->nullable();
                $table->integer('guest_count')->default(10);
                $table->string('budget_estimate')->nullable();
                $table->string('formula_pack')->nullable();
                $table->json('selected_dishes')->nullable();
                $table->string('status')->default('submitted');
                $table->timestamps();
            });
        }

        // 5. Bookings Table
        if (!Schema::hasTable('chatbot_bookings')) {
            Schema::create('chatbot_bookings', function (Blueprint $table) {
                $table->id();
                $table->string('booking_reference', 30)->unique();
                $table->foreignId('lead_id')->nullable()->constrained('chatbot_leads')->nullOnDelete();
                $table->foreignId('quotation_id')->nullable()->constrained('chatbot_quotations')->nullOnDelete();
                $table->string('event_title');
                $table->date('event_date');
                $table->time('start_time')->nullable();
                $table->time('end_time')->nullable();
                $table->string('location')->nullable();
                $table->string('status')->default('new_enquiry');
                $table->string('confirmed_by')->nullable();
                $table->boolean('deposit_received')->default(false);
                $table->timestamps();
            });
        }

        // 6. Knowledge Base Table
        if (!Schema::hasTable('chatbot_knowledge')) {
            Schema::create('chatbot_knowledge', function (Blueprint $table) {
                $table->id();
                $table->string('category', 60);
                $table->json('keywords')->nullable();
                $table->text('question_fr');
                $table->text('answer_fr');
                $table->text('question_en')->nullable();
                $table->text('answer_en')->nullable();
                $table->boolean('is_published')->default(true);
                $table->timestamps();
            });
        }

        // 7. Provider Health & Monitoring Table
        if (!Schema::hasTable('chatbot_provider_health')) {
            Schema::create('chatbot_provider_health', function (Blueprint $table) {
                $table->id();
                $table->string('provider', 30)->unique();
                $table->boolean('is_healthy')->default(true);
                $table->integer('failure_count')->default(0);
                $table->integer('last_latency_ms')->default(0);
                $table->text('last_error')->nullable();
                $table->timestamp('cooldown_until')->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('chatbot_provider_health');
        Schema::dropIfExists('chatbot_knowledge');
        Schema::dropIfExists('chatbot_bookings');
        Schema::dropIfExists('chatbot_quotations');
        Schema::dropIfExists('chatbot_messages');
        Schema::dropIfExists('chatbot_conversations');
        Schema::dropIfExists('chatbot_leads');
    }
};
