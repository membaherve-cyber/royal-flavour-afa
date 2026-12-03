<?php

use App\Http\Controllers\Admin\ChatbotAdminController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\KnowledgeController;
use App\Http\Controllers\Admin\LeadController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Backoffice\BackofficeController;
use App\Http\Controllers\Backoffice\CustomerController;
use App\Http\Controllers\Backoffice\ExpenseController;
use App\Http\Controllers\Backoffice\ProjectController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| AUTH — Login / Logout (section I)
|--------------------------------------------------------------------------
*/
Route::middleware('guest')->group(function () {
    Route::get('login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
});

Route::middleware('auth')->group(function () {
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');

    // Password change (forced on first login with temporary credentials)
    Route::get('change-password', [\App\Http\Controllers\Auth\PasswordChangeController::class, 'show'])->name('password.change');
    Route::post('change-password', [\App\Http\Controllers\Auth\PasswordChangeController::class, 'update'])->name('password.update');
});

/*
|--------------------------------------------------------------------------
| PUBLIC WEBSITE — serves the compiled React SPA (preserves all 24 URLs)
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    $path = public_path('index.html');
    if (file_exists($path)) {
        return response()->file($path, ['Content-Type' => 'text/html; charset=UTF-8']);
    }
    return redirect()->route('login');
})->name('site.home');

Route::get('/{any}', function () {
    $path = public_path('index.html');
    if (file_exists($path)) {
        return response()->file($path, ['Content-Type' => 'text/html; charset=UTF-8']);
    }
    abort(404, 'Compiled site not found. Run: npm run build');
})->where('any', '.*')->name('site.spa');

/*
|--------------------------------------------------------------------------
| ADMIN BACKOFFICE — Business Management & Accounting (sections 3-20)
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->name('admin.')->middleware(['auth', \App\Http\Middleware\EnsurePasswordChanged::class])->group(function () {

    // ---- Dashboard (section 4) ----
    Route::get('/', [BackofficeController::class, 'dashboard'])->name('dashboard');
    Route::get('/my-business', [BackofficeController::class, 'myBusiness'])
        ->middleware('role:owner,general_manager,admin')->name('my-business');

    // ---- Customers (section 5) ----
    Route::get('/customers', [CustomerController::class, 'index'])->name('customers');
    Route::get('/customers/create', [CustomerController::class, 'create'])->name('customers.create');
    Route::post('/customers', [CustomerController::class, 'store'])->name('customers.store');
    Route::get('/customers/{customer}', [CustomerController::class, 'show'])->name('customers.show');
    Route::get('/customers/{customer}/edit', [CustomerController::class, 'edit'])->name('customers.edit');
    Route::put('/customers/{customer}', [CustomerController::class, 'update'])->name('customers.update');
    Route::post('/customers/json', [CustomerController::class, 'storeJson'])->name('customers.json');

    // ---- Projects & Events (section 6) ----
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects');
    Route::get('/projects/create', [ProjectController::class, 'create'])->name('projects.create');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
    Route::get('/projects/{project}/edit', [ProjectController::class, 'edit'])->name('projects.edit');
    Route::put('/projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
    Route::get('/projects/{project}/statement', [ProjectController::class, 'statement'])->name('projects.statement');
    Route::post('/projects/{project}/payment', [ProjectController::class, 'recordPayment'])->name('projects.payment');
    Route::post('/projects/{project}/labour', [ProjectController::class, 'addLabour'])->name('projects.labour');
    Route::post('/projects/{project}/finalise', [ProjectController::class, 'finalise'])->name('projects.finalise');
    Route::get('/projects/{project}', [ProjectController::class, 'show'])->name('projects.show');

    // ---- Expenses (section 13) ----
    Route::get('/expenses', [ExpenseController::class, 'index'])->name('expenses');
    Route::get('/expenses/create', [ExpenseController::class, 'create'])->name('expenses.create');
    Route::post('/expenses', [ExpenseController::class, 'store'])->name('expenses.store');

    // ---- AI Chatbot admin ----
    Route::get('/conversations', [ChatbotAdminController::class, 'conversations'])->name('conversations');
    Route::get('/conversations/{conversation}', [ChatbotAdminController::class, 'conversation'])->name('conversations.show');
    Route::get('/ai-monitoring', [ChatbotAdminController::class, 'monitoring'])->name('monitoring');
    Route::get('/analytics', [ChatbotAdminController::class, 'analytics'])->name('analytics');
    Route::get('/settings', [ChatbotAdminController::class, 'settings'])->name('settings');
    Route::post('/settings', [ChatbotAdminController::class, 'saveSettings'])->name('settings.save');

    // ---- Knowledge Base ----
    Route::get('/knowledge', [KnowledgeController::class, 'index'])->name('knowledge');
    Route::post('/knowledge', [KnowledgeController::class, 'store'])->name('knowledge.store');
    Route::put('/knowledge/{entry}', [KnowledgeController::class, 'update'])->name('knowledge.update');
    Route::delete('/knowledge/{entry}', [KnowledgeController::class, 'destroy'])->name('knowledge.destroy');
    Route::post('/knowledge/{entry}/publish', [KnowledgeController::class, 'togglePublish'])->name('knowledge.publish');

    // ---- Leads ----
    Route::get('/leads', [LeadController::class, 'index'])->name('leads');
    Route::get('/leads/{lead}', [LeadController::class, 'show'])->name('leads.show');
    Route::put('/leads/{lead}', [LeadController::class, 'update'])->name('leads.update');
    Route::post('/leads/{lead}/followup', [LeadController::class, 'addFollowUp'])->name('leads.followup');
});
