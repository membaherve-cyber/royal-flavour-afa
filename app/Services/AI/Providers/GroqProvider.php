<?php

namespace App\Services\AI\Providers;

use App\Services\AI\Contracts\AIProviderInterface;
use App\Services\AI\ResponseNormalizer;

class GroqProvider implements AIProviderInterface
{
    private string $apiKey;
    private string $model;
    private string $baseUrl;
    private int $timeout;

    public function __construct(?string $apiKey = null, ?string $model = null)
    {
        $this->apiKey = $apiKey ?: (getenv('GROQ_API_KEY') ?: '');
        $this->model = $model ?: (getenv('GROQ_MODEL') ?: 'llama-3.3-70b-versatile');
        $this->baseUrl = getenv('GROQ_BASE_URL') ?: 'https://api.groq.com/openai/v1';
        $this->timeout = (int)(getenv('AI_REQUEST_TIMEOUT') ?: 15);
    }

    public function getIdentifier(): string
    {
        return 'groq';
    }

    public function isAvailable(): bool
    {
        return !empty($this->apiKey);
    }

    public function chatCompletion(array $messages, array $options = []): array
    {
        if (!$this->isAvailable()) {
            return ResponseNormalizer::error('groq', 'Groq API key not configured', 401);
        }

        $url = rtrim($this->baseUrl, '/') . '/chat/completions';
        $payload = [
            'model' => $options['model'] ?? $this->model,
            'messages' => $messages,
            'temperature' => $options['temperature'] ?? 0.5,
            'max_tokens' => $options['max_tokens'] ?? 450,
        ];

        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => json_encode($payload),
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => [
                'Content-Type: application/json',
                'Authorization: Bearer ' . $this->apiKey,
            ],
            CURLOPT_TIMEOUT => $this->timeout,
        ]);

        $startTime = microtime(true);
        $raw = curl_exec($ch);
        $latency = (int) round((microtime(true) - $startTime) * 1000);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);

        if ($error || $httpCode !== 200) {
            return ResponseNormalizer::error('groq', "Groq request failed (HTTP {$httpCode}): {$error}", $httpCode ?: 500);
        }

        $json = json_decode($raw, true);
        $content = $json['choices'][0]['message']['content'] ?? '';
        $inTokens = $json['usage']['prompt_tokens'] ?? 0;
        $outTokens = $json['usage']['completion_tokens'] ?? 0;

        return ResponseNormalizer::normalize(
            'groq',
            $json['model'] ?? $this->model,
            $content,
            $inTokens,
            $outTokens,
            $latency
        );
    }
}
