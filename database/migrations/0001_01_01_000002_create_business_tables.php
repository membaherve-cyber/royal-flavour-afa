<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Core business entities (customers, bookings, quotations).
 * Reused by the chatbot — the chatbot NEVER approves quotations or
 * confirms bookings, and NEVER marks an invoice as paid.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('phone', 32)->unique();
            $table->string('email')->nullable()->index();
            $table->string('preferred_language', 5)->default('fr');
            $table->string('preferred_contact')->default('WhatsApp');
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained()->cascadeOnDelete();
            $table->string('reference', 32)->unique();          // RF-YYYYMMDD-XXXX
            $table->enum('event_type', ['prive', 'pro', 'asso'])->default('prive');
            $table->string('event_subtype')->nullable();
            $table->date('event_date')->nullable()->index();
            $table->time('event_time')->nullable();
            $table->boolean('date_flexible')->default(false);
            $table->string('city')->nullable();
            $table->string('venue')->nullable();
            $table->unsignedInteger('guest_count')->nullable();
            $table->string('catering_style')->nullable();
            $table->json('menu_preferences')->nullable();
            $table->json('services')->nullable();
            $table->text('dietary_requirements')->nullable();
            $table->text('special_instructions')->nullable();
            $table->string('source')->default('website');       // website | chatbot | manual
            $table->enum('status', [
                'new_enquiry', 'pending_review', 'availability_check',
                'quotation_requested', 'quotation_sent', 'awaiting_confirmation',
                'booking_confirmed', 'in_progress', 'completed', 'cancelled',
            ])->default('new_enquiry')->index();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['event_date', 'status'], 'bookings_date_status_idx');
        });

        Schema::create('quotations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('booking_id')->constrained()->cascadeOnDelete();
            $table->string('reference', 32)->unique();
            $table->string('currency', 8)->default('XAF');
            $table->unsignedBigInteger('total_amount')->nullable();
            $table->date('valid_until')->nullable();
            $table->json('line_items')->nullable();
            $table->enum('status', ['draft', 'pending_approval', 'approved', 'sent', 'accepted', 'rejected'])->default('draft')->index();
            $table->string('language', 5)->default('fr');
            $table->foreignId('prepared_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('sent_at')->nullable();
            $table->timestamps();
        });

        Schema::create('invoices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quotation_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('booking_id')->nullable()->constrained()->nullOnDelete();
            $table->enum('invoice_type', ['proforma', 'deposit', 'final', 'additional', 'credit_note'])->default('final');
            $table->date('due_on')->nullable();
            $table->json('line_items')->nullable();
            $table->string('reference', 32)->unique();
            $table->string('currency', 8)->default('XAF');
            $table->unsignedBigInteger('amount')->default(0);
            $table->unsignedBigInteger('amount_paid')->default(0);
            $table->enum('status', ['draft', 'issued', 'partially_paid', 'paid', 'cancelled'])->default('draft')->index();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('invoice_id')->constrained()->cascadeOnDelete();
            $table->string('reference', 40)->unique();
            $table->string('currency', 8)->default('XAF');
            $table->unsignedBigInteger('amount')->default(0);
            $table->string('method')->default('manual');          // manual | mobile_money | bank
            $table->string('provider_reference')->nullable();
            $table->timestamp('paid_at');
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
        Schema::dropIfExists('invoices');
        Schema::dropIfExists('quotations');
        Schema::dropIfExists('bookings');
        Schema::dropIfExists('customers');
    }
};
