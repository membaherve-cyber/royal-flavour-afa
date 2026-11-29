<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ChatbotConversation;
use App\Models\ChatbotLead;
use App\Models\ChatbotRequest;
use App\Models\ChatbotUnanswered;
use App\Models\ChatbotUsageLog;
use App\Models\ChatbotProviderHealth;

final class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'conversations' => ChatbotConversation::count(),
            'active'        => ChatbotConversation::where('status', 'active')->count(),
            'requests'      => ChatbotRequest::count(),
            'leads'         => ChatbotLead::count(),
            'qualified'     => ChatbotLead::where('score', '>=', 40)->count(),
            'unanswered'    => ChatbotUnanswered::where('resolved', false)->count(),
            'flagged'       => \App\Models\ChatbotMessage::where('is_flagged', true)->count(),
        ];

        return view('admin.dashboard', [
            'stats'   => $stats,
            'health'  => ChatbotProviderHealth::orderBy('provider')->get(),
            'usage'   => $this->usageSummary(),
            'recent'  => ChatbotConversation::orderByDesc('last_activity_at')->limit(8)->get(),
        ]);
    }

    private function usageSummary(): array
    {
        $rows = ChatbotUsageLog::selectRaw('provider, COUNT(*) as calls, SUM(input_tokens) as in_tok, SUM(output_tokens) as out_tok, AVG(latency_ms) as avg_lat, SUM(success = 1) as ok')
            ->groupBy('provider')
            ->get();

        return $rows->map(fn ($r) => [
            'provider'   => $r->provider,
            'calls'      => (int) $r->calls,
            'input'      => (int) $r->in_tok,
            'output'     => (int) $r->out_tok,
            'latency'    => (int) $r->avg_lat,
            'success'    => $r->calls > 0 ? round(($r->ok / $r->calls) * 100, 1) : 0,
        ])->all();
    }
}
