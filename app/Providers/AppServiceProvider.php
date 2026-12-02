<?php

namespace App\Providers;

use App\Services\AI\AIGateway;
use App\Services\AI\LocalIntelligenceEngine;
use App\Services\AI\ProviderRegistry;
use App\Services\AI\Support\KnowledgeRetriever;
use App\Services\AI\Support\RateLimitManager;
use App\Services\AI\Support\ResponseNormalizer;
use App\Services\AI\Support\CircuitBreaker;
use App\Services\ConversationManager;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

final class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->singleton(ProviderRegistry::class);
        $this->app->singleton(CircuitBreaker::class);
        $this->app->singleton(RateLimitManager::class);
        $this->app->singleton(ResponseNormalizer::class);
        $this->app->singleton(KnowledgeRetriever::class);

        $this->app->singleton(AIGateway::class);
        $this->app->singleton(LocalIntelligenceEngine::class);
        $this->app->singleton(ConversationManager::class);
        $this->app->singleton(\App\Services\AI\SystemPromptBuilder::class);
    }

    public function boot(): void
    {
        // Per-IP throttle for the chatbot API (in addition to persistent limits)
        RateLimiter::for('chatbot', function ($request) {
            return [
                \Illuminate\Cache\RateLimiting\Limit::perMinute((int) config('chatbot.rate_limit.per_minute', 12)),
                \Illuminate\Cache\RateLimiting\Limit::perHour((int) config('chatbot.rate_limit.per_hour', 80)),
                \Illuminate\Cache\RateLimiting\Limit::perDay((int) config('chatbot.rate_limit.per_day', 300)),
            ];
        });
    }
}
