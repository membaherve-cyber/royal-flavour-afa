<?php

namespace App\Console\Commands;

use App\Models\ChatbotProviderHealth;
use App\Services\AI\Support\CircuitBreaker;
use Illuminate\Console\Command;

final class ResetCircuitBreakers extends Command
{
    protected $signature = 'chatbot:reset-circuit-breakers';
    protected $description = 'Release expired circuit-breaker cooldowns so providers can be probed again';

    public function handle(CircuitBreaker $breaker): int
    {
        $stale = ChatbotProviderHealth::query()
            ->whereIn('status', ['open', 'degraded'])
            ->where(function ($q) {
                $q->whereNull('cooldown_until')->orWhere('cooldown_until', '<=', now());
            })
            ->get();

        foreach ($stale as $health) {
            $breaker->reset($health->provider);
            $this->info("Circuit reset for [{$health->provider}]");
        }

        return self::SUCCESS;
    }
}
