<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ChatbotConversation;
use App\Models\ChatbotProviderHealth;
use App\Models\ChatbotSetting;
use App\Models\ChatbotUsageLog;
use App\Models\ChatbotUnanswered;
use Illuminate\Http\Request;

final class ChatbotAdminController extends Controller
{
    public function conversations(Request $request)
    {
        $conversations = ChatbotConversation::withCount('messages')
            ->when($request->query('status'), fn ($q, $s) => $q->where('status', $s))
            ->orderByDesc('last_activity_at')
            ->paginate(25);

        return view('admin.conversations', compact('conversations'));
    }

    public function conversation(ChatbotConversation $conversation)
    {
        return view('admin.conversation', [
            'conversation' => $conversation->load(['messages', 'memory']),
        ]);
    }

    public function monitoring()
    {
        return view('admin.monitoring', [
            'health' => ChatbotProviderHealth::orderBy('provider')->get(),
            'logs'   => ChatbotUsageLog::orderByDesc('created_at')->limit(100)->get(),
            'unanswered' => ChatbotUnanswered::orderByDesc('occurrences')->limit(50)->get(),
        ]);
    }

    public function analytics()
    {
        $daily = ChatbotUsageLog::selectRaw('DATE(created_at) as day, provider, COUNT(*) as calls')
            ->where('created_at', '>=', now()->subDays(14))
            ->groupBy('day', 'provider')
            ->orderBy('day')
            ->get();

        return view('admin.analytics', [
            'daily' => $daily,
            'byProvider' => ChatbotUsageLog::selectRaw('provider, COUNT(*) as calls, AVG(latency_ms) as lat')
                ->groupBy('provider')->get(),
            'byLanguage' => \App\Models\ChatbotConversation::selectRaw('language, COUNT(*) as c')
                ->groupBy('language')->get(),
        ]);
    }

    public function settings()
    {
        return view('admin.settings', [
            'settings' => ChatbotSetting::orderBy('group')->orderBy('key')->get(),
        ]);
    }

    public function saveSettings(Request $request)
    {
        $request->validate([
            'settings'   => ['required', 'array'],
        ]);

        foreach ($request->input('settings', []) as $key => $value) {
            $setting = ChatbotSetting::where('key', $key)->first();
            if (! $setting) {
                continue;
            }

            // Secret fields left blank are preserved (never overwritten by "")
            if ($setting->is_secret && trim((string) $value) === '') {
                continue;
            }

            $setting->update(['value' => $value]);
        }

        return back()->with('status', __('Paramètres enregistrés.'));
    }
}
