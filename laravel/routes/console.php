<?php

use Illuminate\Support\Facades\Schedule;

/*
|--------------------------------------------------------------------------
| Chatbot housekeeping (cron: * * * * * php artisan schedule:run)
|--------------------------------------------------------------------------
*/
Schedule::command('chatbot:reset-circuit-breakers')->everyFifteenMinutes();
Schedule::command('chatbot:aggregate-usage')->hourly();
Schedule::command('chatbot:prune-stale-conversations')->dailyAt('03:00');
Schedule::command('chatbot:daily-usage-report')->dailyAt('08:00');
