<?php

namespace App\Console\Commands;

use App\Models\ChatbotUsageLog;
use Illuminate\Console\Command;

final class AggregateUsage extends Command
{
    protected $signature = 'chatbot:aggregate-usage';
    protected $description = 'Record daily AI usage snapshot for the analytics dashboard';

    public function handle(): int
    {
        $rows = ChatbotUsageLog::where('created_at', '>=', now()->startOfDay())
            ->selectRaw('provider, COUNT(*) as calls, SUM(input_tokens) as i, SUM(output_tokens) as o')
            ->groupBy('provider')
            ->get();

        foreach ($rows as $row) {
            $this->line(sprintf(
                '%s: %d calls, %d in / %d out tokens',
                $row->provider, $row->calls, (int) $row->i, (int) $row->o
            ));
        }

        return self::SUCCESS;
    }
}
