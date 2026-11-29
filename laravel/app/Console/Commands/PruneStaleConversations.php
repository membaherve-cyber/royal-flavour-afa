<?php

namespace App\Console\Commands;

use App\Models\ChatbotConversation;
use Illuminate\Console\Command;

final class PruneStaleConversations extends Command
{
    protected $signature = 'chatbot:prune-stale-conversations';
    protected $description = 'Close conversations idle for more than 24 hours';

    public function handle(): int
    {
        $closed = ChatbotConversation::where('status', 'active')
            ->where('last_activity_at', '<', now()->subDay())
            ->update(['status' => 'closed']);

        $this->info("Closed {$closed} stale conversations.");

        return self::SUCCESS;
    }
}
