<?php

namespace App\Console\Commands;

use App\Models\ChatbotLead;
use App\Models\ChatbotRequest;
use App\Models\ChatbotUsageLog;
use App\Models\ChatbotConversation;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

final class DailyUsageReport extends Command
{
    protected $signature = 'chatbot:daily-usage-report';
    protected $description = 'Email the daily chatbot report to staff';

    public function handle(): int
    {
        $recipient = config('chatbot.notifications.email');
        if (! filled($recipient)) {
            $this->info('No recipient configured (CHATBOT_NOTIFY_EMAIL).');

            return self::SUCCESS;
        }

        $lines = [
            'Rapport quotidien — Assistant Royal Flavor by AFA',
            'Date : '.now()->format('d/m/Y'),
            '',
            'Conversations : '.ChatbotConversation::whereDate('created_at', today())->count(),
            'Demandes de devis : '.ChatbotRequest::whereDate('created_at', today())->count(),
            'Nouveaux prospects : '.ChatbotLead::whereDate('created_at', today())->count(),
            '',
            'Usage IA :',
        ];

        foreach (ChatbotUsageLog::whereDate('created_at', today())
            ->selectRaw('provider, COUNT(*) as calls, AVG(latency_ms) as lat')
            ->groupBy('provider')->get() as $row) {
            $lines[] = "  {$row->provider}: {$row->calls} appels, latence moyenne {$row->lat} ms";
        }

        Mail::raw(implode("\n", $lines), function ($mail) use ($recipient) {
            $mail->to($recipient)->subject('[Chatbot] Rapport quotidien');
        });

        return self::SUCCESS;
    }
}
