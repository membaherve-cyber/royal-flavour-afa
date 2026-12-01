<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * Backoffice schema: procurement, inventory, recipes, labour, expenses,
 * double-entry accounting, and project financial statements.
 *
 * Money is stored as unsignedBigInteger in WHOLE FCFA (XAF has no subunit),
 * which avoids floating-point arithmetic entirely. Tax rates use decimal(5,2).
 *
 * Every catering engagement (bookings row) is an independent cost centre.
 * The chatbot tables (chatbot_leads / chatbot_requests) are linked, not duplicated.
 */
return new class extends Migration
{
    public function up(): void
    {
        // ------------------------------------------------------------------
        // Expand users: 7 roles per section 19
        // ------------------------------------------------------------------
        Schema::table('users', function (Blueprint $table) {
            if (! Schema::hasColumn('users', 'phone')) {
                $table->string('phone', 32)->nullable()->after('password');
            }
        });
        DB::statement("ALTER TABLE users MODIFY COLUMN role ENUM(
            'owner','general_manager','accountant','procurement_officer',
            'event_manager','kitchen_manager','staff','admin','viewer'
        ) NOT NULL DEFAULT 'staff'");

        // ------------------------------------------------------------------
        // Expand customers: profile fields per section 5
        // ------------------------------------------------------------------
        Schema::table('customers', function (Blueprint $table) {
            if (! Schema::hasColumn('customers', 'address')) {
                $table->string('address')->nullable()->after('email');
                $table->enum('category', [
                    'individual', 'corporate', 'organisation', 'institution', 'event_planner', 'recurring',
                ])->default('individual')->after('address')->index();
                $table->text('preferences')->nullable();
                $table->unsignedBigInteger('total_business')->default(0);
                $table->unsignedBigInteger('outstanding_balance')->default(0);
                $table->timestamp('first_contact_at')->nullable();
            }
        });

        // ------------------------------------------------------------------
        // Expand bookings: financial fields per section 6
        // ------------------------------------------------------------------
        Schema::table('bookings', function (Blueprint $table) {
            if (! Schema::hasColumn('bookings', 'quoted_amount')) {
                $table->unsignedBigInteger('quoted_amount')->default(0);
                $table->unsignedBigInteger('contract_amount')->default(0);
                $table->unsignedBigInteger('approved_budget')->default(0);
                $table->unsignedBigInteger('estimated_cost')->default(0);
                $table->unsignedBigInteger('deposit_paid')->default(0);
                $table->unsignedBigInteger('actual_cost')->default(0);
                $table->unsignedBigInteger('total_invoiced')->default(0);
                $table->unsignedBigInteger('total_paid')->default(0);
                $table->unsignedTinyInteger('margin_target')->default(30);      // percent
                $table->decimal('overhead_rate', 5, 2)->default(0);             // percent allocated
                $table->string('manager_name')->nullable();
                $table->enum('budget_status', ['ok', 'warning', 'exceeded'])->default('ok')->index();
                $table->boolean('is_finalised')->default(false);
                $table->timestamp('finalised_at')->nullable();
                $table->integer('servings')->nullable();
                $table->text('equipment_requirements')->nullable();
                $table->text('transport_notes')->nullable();
                $table->text('decoration_notes')->nullable();
                $table->text('venue_requirements')->nullable();
                $table->json('financial_snapshot')->nullable();
            }
        });

        // ------------------------------------------------------------------
        // Chart of accounts (section 14.A) — OHADA-aligned top level
        // ------------------------------------------------------------------
        Schema::create('accounts', function (Blueprint $table) {
            $table->id();
            $table->string('code', 16)->unique();                            // 101, 241, 701, 601...
            $table->string('name', 160);
            $table->enum('type', ['asset', 'liability', 'equity', 'revenue', 'expense'])->index();
            $table->string('subtype', 48)->nullable();                       // cash, bank, momo, ar, ap, direct_food...
            $table->boolean('is_system')->default(false);                    // seeded, protected
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Fiscal periods (section 14.J)
        // ------------------------------------------------------------------
        Schema::create('fiscal_periods', function (Blueprint $table) {
            $table->id();
            $table->string('name', 32)->unique();                            // 2026-01
            $table->date('starts_on');
            $table->date('ends_on');
            $table->boolean('is_closed')->default(false)->index();
            $table->foreignId('closed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('closed_at')->nullable();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Double-entry journal (section 14.B)
        // ------------------------------------------------------------------
        Schema::create('journal_entries', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 40)->unique();                       // JE-YYYYMMDD-XXXX
            $table->date('entry_date')->index();
            $table->string('description', 200)->nullable();
            $table->string('source_type', 32)->nullable()->index();          // payment|purchase|expense|invoice|consumption|manual|opening
            $table->unsignedBigInteger('source_id')->nullable();
            $table->foreignId('fiscal_period_id')->nullable()->constrained()->nullOnDelete();
            $table->boolean('is_posted')->default(true)->index();
            $table->boolean('is_reversal')->default(false);
            $table->unsignedBigInteger('reverses_entry_id')->nullable();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['entry_date', 'is_posted']);
        });

        Schema::create('journal_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('entry_id')->constrained('journal_entries')->cascadeOnDelete();
            $table->foreignId('account_id')->constrained('accounts');
            $table->unsignedBigInteger('debit')->default(0);
            $table->unsignedBigInteger('credit')->default(0);
            $table->string('memo', 200)->nullable();
            $table->timestamps();
            $table->index(['account_id', 'entry_id']);
        });

        // ------------------------------------------------------------------
        // Suppliers (section 8)
        // ------------------------------------------------------------------
        Schema::create('suppliers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160)->unique();
            $table->string('contact_person', 120)->nullable();
            $table->string('phone', 32)->nullable();
            $table->string('email')->nullable();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('products_supplied', 255)->nullable();
            $table->string('payment_terms', 48)->default('cash');            // cash | 7_days | 15_days | 30_days | credit
            $table->boolean('is_preferred')->default(false)->index();
            $table->unsignedTinyInteger('rating')->default(3);               // 1..5
            $table->unsignedBigInteger('total_purchases')->default(0);
            $table->unsignedBigInteger('outstanding_balance')->default(0);
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        // ------------------------------------------------------------------
        // Supplier products + retained price history (section 8)
        // ------------------------------------------------------------------
        Schema::create('supplier_products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('supplier_id')->constrained('suppliers')->cascadeOnDelete();
            $table->string('product_name', 160);
            $table->string('unit', 24)->default('kg');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
            $table->unique(['supplier_id', 'product_name', 'unit']);
        });

        Schema::create('supplier_prices', function (Blueprint $table) {
            $table->id();
            $table->foreignId('supplier_product_id')->constrained('supplier_products')->cascadeOnDelete();
            $table->unsignedBigInteger('price');                             // FCFA per unit
            $table->date('quoted_on')->index();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['supplier_product_id', 'quoted_on']);
        });

        // ------------------------------------------------------------------
        // Inventory (section 10)
        // ------------------------------------------------------------------
        Schema::create('inventory_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();
            $table->timestamps();
        });

        Schema::create('inventory_items', function (Blueprint $table) {
            $table->id();
            $table->string('sku', 32)->unique();
            $table->string('name', 160);
            $table->foreignId('category_id')->constrained('inventory_categories');
            $table->string('unit', 24)->default('kg');
            $table->decimal('current_qty', 12, 3)->default(0);
            $table->decimal('min_qty', 12, 3)->default(0);
            $table->unsignedBigInteger('avg_price')->default(0);
            $table->unsignedBigInteger('last_price')->default(0);
            $table->foreignId('supplier_id')->nullable()->constrained('suppliers')->nullOnDelete();
            $table->date('expires_on')->nullable();
            $table->string('location', 80)->nullable();
            $table->boolean('alerts_on')->default(true);
            $table->timestamps();
            $table->softDeletes();
            $table->index(['category_id', 'name']);
        });

        Schema::create('inventory_movements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('item_id')->constrained('inventory_items')->cascadeOnDelete();
            $table->enum('type', ['purchase', 'receipt', 'consumption', 'allocation', 'wastage', 'damage', 'adjustment'])->index();
            $table->decimal('qty', 12, 3);                                   // signed: + in / - out
            $table->unsignedBigInteger('unit_price')->default(0);
            $table->unsignedBigInteger('total_value')->default(0);
            $table->foreignId('project_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->foreignId('purchase_order_id')->nullable();
            $table->string('reason', 200)->nullable();                       // mandatory for non-purchase
            $table->decimal('qty_before', 12, 3)->default(0);
            $table->decimal('qty_after', 12, 3)->default(0);
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->index(['item_id', 'created_at']);
        });

        // ------------------------------------------------------------------
        // Menus & recipe costing (section 11)
        // ------------------------------------------------------------------
        Schema::create('menus', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160)->unique();
            $table->text('description')->nullable();
            $table->string('category', 48)->nullable();                      // starter|main|side|dessert|drink|package
            $table->string('image_path')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('recipes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('menu_id')->constrained('menus')->cascadeOnDelete();
            $table->unsignedInteger('servings')->default(10);
            $table->text('instructions')->nullable();
            $table->unsignedBigInteger('labour_cost')->default(0);
            $table->unsignedBigInteger('other_cost')->default(0);
            $table->unsignedBigInteger('total_cost')->default(0);
            $table->unsignedBigInteger('cost_per_serving')->default(0);
            $table->unsignedTinyInteger('target_margin')->default(40);       // percent
            $table->unsignedBigInteger('selling_price')->default(0);         // per serving
            $table->unsignedBigInteger('recommended_price')->default(0);
            $table->timestamps();
        });

        Schema::create('recipe_ingredients', function (Blueprint $table) {
            $table->id();
            $table->foreignId('recipe_id')->constrained('recipes')->cascadeOnDelete();
            $table->foreignId('inventory_item_id')->constrained('inventory_items');
            $table->decimal('qty_per_serving', 12, 3);
            $table->string('unit', 24)->nullable();
            $table->unsignedBigInteger('unit_price')->default(0);            // snapshot at costing time
            $table->unsignedBigInteger('line_cost')->default(0);
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Staff & labour (section 12)
        // ------------------------------------------------------------------
        Schema::create('employees', function (Blueprint $table) {
            $table->id();
            $table->string('name', 160);
            $table->string('position', 80)->nullable();
            $table->string('phone', 32)->nullable();
            $table->enum('category', [
                'permanent', 'chef', 'assistant_chef', 'waiter', 'supervisor', 'temporary', 'external',
            ])->default('temporary')->index();
            $table->enum('pay_type', ['monthly_salary', 'daily_rate', 'hourly', 'contract'])->default('daily_rate');
            $table->unsignedBigInteger('salary_monthly')->default(0);
            $table->unsignedBigInteger('daily_rate')->default(0);
            $table->enum('status', ['active', 'inactive', 'suspended'])->default('active')->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('labour_allocations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('bookings')->cascadeOnDelete();
            $table->foreignId('employee_id')->constrained('employees');
            $table->string('role_on_project', 80)->nullable();
            $table->unsignedTinyInteger('days')->default(1);
            $table->unsignedBigInteger('daily_rate')->default(0);
            $table->unsignedBigInteger('overtime')->default(0);
            $table->unsignedBigInteger('allowances')->default(0);
            $table->unsignedBigInteger('transport')->default(0);
            $table->unsignedBigInteger('total_cost')->default(0);
            $table->boolean('counts_as_project_cost')->default(true);        // false for salaried staff already in overhead
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Expenses (section 13)
        // ------------------------------------------------------------------
        Schema::create('expense_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();
            $table->string('code', 16)->nullable();
            $table->boolean('is_direct')->default(false);                    // direct project cost?
            $table->foreignId('account_id')->nullable()->constrained('accounts')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('expenses', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 40)->unique();                       // EX-YYYYMMDD-XXXX
            $table->date('expense_date')->index();
            $table->foreignId('category_id')->constrained('expense_categories');
            $table->string('description', 200)->nullable();
            $table->unsignedBigInteger('amount')->default(0);
            $table->string('payment_method', 32)->default('cash');           // cash|momo_mtn|momo_orange|bank|transfer|credit
            $table->string('beneficiary', 160)->nullable();
            $table->foreignId('project_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->string('receipt_path')->nullable();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->enum('approval_status', ['pending', 'approved', 'rejected'])->default('approved')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->enum('expense_class', ['project', 'operating', 'capital', 'prepaid'])->default('operating')->index();
            $table->timestamps();
            $table->softDeletes();
            $table->index(['expense_date', 'project_id']);
        });

        // ------------------------------------------------------------------
        // Purchasing (section 9)
        // ------------------------------------------------------------------
        Schema::create('purchase_requests', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 40)->unique();                       // PR-YYYYMMDD-XXXX
            $table->foreignId('requested_by')->constrained('users');
            $table->foreignId('project_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->date('needed_by')->nullable();
            $table->text('purpose')->nullable();
            $table->enum('status', ['pending', 'approved', 'rejected', 'ordered', 'received'])->default('pending')->index();
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
        });

        Schema::create('purchase_request_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained('purchase_requests')->cascadeOnDelete();
            $table->string('item_name', 160);
            $table->decimal('qty', 12, 3);
            $table->string('unit', 24)->default('kg');
            $table->foreignId('inventory_item_id')->nullable()->constrained('inventory_items')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('purchase_orders', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 40)->unique();                       // PO-YYYYMMDD-XXXX
            $table->foreignId('supplier_id')->constrained('suppliers');
            $table->foreignId('project_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->foreignId('request_id')->nullable()->constrained('purchase_requests')->nullOnDelete();
            $table->date('ordered_on')->index();
            $table->date('expected_on')->nullable();
            $table->string('payment_terms', 48)->default('cash');
            $table->unsignedBigInteger('total_amount')->default(0);
            $table->unsignedBigInteger('amount_paid')->default(0);
            $table->enum('status', ['draft', 'sent', 'partially_received', 'received', 'cancelled'])->default('draft')->index();
            $table->boolean('to_inventory')->default(true);                  // true = stock; false = consumed immediately
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('purchase_order_lines', function (Blueprint $table) {
            $table->id();
            $table->foreignId('purchase_order_id')->constrained('purchase_orders')->cascadeOnDelete();
            $table->string('item_name', 160);
            $table->foreignId('inventory_item_id')->nullable()->constrained('inventory_items')->nullOnDelete();
            $table->decimal('qty_ordered', 12, 3);
            $table->decimal('qty_received', 12, 3)->default(0);
            $table->string('unit', 24)->default('kg');
            $table->unsignedBigInteger('unit_price')->default(0);
            $table->unsignedBigInteger('line_total')->default(0);
            $table->unsignedBigInteger('actual_unit_price')->nullable();
            $table->timestamps();
        });

        Schema::create('goods_receipts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('purchase_order_id')->constrained('purchase_orders')->cascadeOnDelete();
            $table->date('received_on')->index();
            $table->text('notes')->nullable();
            $table->string('delivery_note_ref', 64)->nullable();
            $table->foreignId('received_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        Schema::create('supplier_payments', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 40)->unique();                       // SP-YYYYMMDD-XXXX
            $table->foreignId('purchase_order_id')->constrained('purchase_orders')->cascadeOnDelete();
            $table->foreignId('supplier_id')->constrained('suppliers');
            $table->unsignedBigInteger('amount')->default(0);
            $table->string('method', 32)->default('cash');
            $table->date('paid_on')->index();
            $table->string('provider_reference', 64)->nullable();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Cash & bank (section 14.E)
        // ------------------------------------------------------------------
        Schema::create('bank_accounts', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80)->unique();                            // Main cashbox, Ecobank, MTN MoMo...
            $table->enum('type', ['cash', 'bank', 'momo_mtn', 'momo_orange'])->default('cash')->index();
            $table->unsignedBigInteger('opening_balance')->default(0);
            $table->foreignId('account_id')->nullable()->constrained('accounts')->nullOnDelete();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('bank_transactions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bank_account_id')->constrained('bank_accounts')->cascadeOnDelete();
            $table->string('reference', 40)->nullable();
            $table->date('transacted_on')->index();
            $table->enum('direction', ['in', 'out']);
            $table->unsignedBigInteger('amount')->default(0);
            $table->string('description', 200)->nullable();
            $table->string('source_type', 32)->nullable()->index();          // customer_payment|supplier_payment|expense|transfer
            $table->unsignedBigInteger('source_id')->nullable();
            $table->boolean('is_reconciled')->default(false)->index();
            $table->foreignId('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
        });

        // ------------------------------------------------------------------
        // Receivables / payables ledgers (section 14.F / 14.G)
        // ------------------------------------------------------------------
        Schema::create('ar_ledger', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained('customers')->cascadeOnDelete();
            $table->foreignId('invoice_id')->nullable()->constrained('invoices')->nullOnDelete();
            $table->foreignId('project_id')->nullable()->constrained('bookings')->nullOnDelete();
            $table->date('entry_date')->index();
            $table->string('description', 200)->nullable();
            $table->unsignedBigInteger('debit')->default(0);                 // invoiced
            $table->unsignedBigInteger('credit')->default(0);                // paid
            $table->timestamps();
            $table->index(['customer_id', 'entry_date']);
        });

        Schema::create('ap_ledger', function (Blueprint $table) {
            $table->id();
            $table->foreignId('supplier_id')->constrained('suppliers')->cascadeOnDelete();
            $table->foreignId('purchase_order_id')->nullable()->constrained('purchase_orders')->nullOnDelete();
            $table->date('entry_date')->index();
            $table->string('description', 200)->nullable();
            $table->unsignedBigInteger('debit')->default(0);                 // paid
            $table->unsignedBigInteger('credit')->default(0);                // owed
            $table->timestamps();
            $table->index(['supplier_id', 'entry_date']);
        });

        // ------------------------------------------------------------------
        // Per-project cost lines (section 15)
        // ------------------------------------------------------------------
        Schema::create('project_costs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained('bookings')->cascadeOnDelete();
            $table->enum('category', [
                'food', 'beverage', 'labour', 'transport', 'equipment', 'venue',
                'decoration', 'other_direct', 'overhead',
            ])->index();
            $table->string('description', 200)->nullable();
            $table->unsignedBigInteger('amount')->default(0);
            $table->string('source_type', 32)->nullable()->index();          // expense|inventory|labour|purchase|manual
            $table->unsignedBigInteger('source_id')->nullable();
            $table->boolean('is_estimated')->default(false);
            $table->timestamps();
            $table->index(['project_id', 'category']);
        });

        // ------------------------------------------------------------------
        // Audit trail (section 20)
        // ------------------------------------------------------------------
        Schema::create('audit_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('action', 64)->index();                           // created|updated|deleted|posted|approved|reversed
            $table->string('entity', 48)->index();
            $table->unsignedBigInteger('entity_id')->nullable()->index();
            $table->json('before')->nullable();
            $table->json('after')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->timestamp('created_at')->index();
        });

        // ------------------------------------------------------------------
        // Settings (thresholds, taxes) — section 18 / Cameroon considerations
        // ------------------------------------------------------------------
        Schema::create('backoffice_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key', 64)->unique();
            $table->text('value')->nullable();
            $table->string('group', 32)->default('general');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('backoffice_settings');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('project_costs');
        Schema::dropIfExists('ap_ledger');
        Schema::dropIfExists('ar_ledger');
        Schema::dropIfExists('bank_transactions');
        Schema::dropIfExists('bank_accounts');
        Schema::dropIfExists('supplier_payments');
        Schema::dropIfExists('goods_receipts');
        Schema::dropIfExists('purchase_order_lines');
        Schema::dropIfExists('purchase_orders');
        Schema::dropIfExists('purchase_request_lines');
        Schema::dropIfExists('purchase_requests');
        Schema::dropIfExists('expense_categories');
        Schema::dropIfExists('expenses');
        Schema::dropIfExists('labour_allocations');
        Schema::dropIfExists('employees');
        Schema::dropIfExists('recipe_ingredients');
        Schema::dropIfExists('recipes');
        Schema::dropIfExists('menus');
        Schema::dropIfExists('inventory_movements');
        Schema::dropIfExists('inventory_items');
        Schema::dropIfExists('inventory_categories');
        Schema::dropIfExists('supplier_prices');
        Schema::dropIfExists('supplier_products');
        Schema::dropIfExists('suppliers');
        Schema::dropIfExists('journal_lines');
        Schema::dropIfExists('journal_entries');
        Schema::dropIfExists('fiscal_periods');
        Schema::dropIfExists('accounts');
    }
};
