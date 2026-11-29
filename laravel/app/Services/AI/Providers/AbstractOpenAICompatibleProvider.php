<?php

namespace App\Services\AI\Providers;

use App\Services\AI\AIProviderInterface;
use App\Services\AI\Support\AIResponse;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

/**
 * Shared implementation for OpenAI-compatible endpoints (Groq & Gemini both
 * expose /chat/completions). Provider-specific classes only supply config.
 */
abstract class AbstractOpenAICompatibleProvider implements AIProviderInterface
{
    abstract protected function configKey(): string;

    abstract protected function source(): string;

    /** HTTP status codes that should mark the circuit degraded/open. */
    protected const RETRYABLE_STATUS = [408, 429, 500, 502, 503, 504];

    private ?int $lastIn = null;
    private ?int $lastOut = null;

    public function lastInputTokens(): ?int  { return $this->lastIn; }
    public function lastOutputTokens(): ?int { return $this->lastOut; }

    public function key(): string      { return $this->source(); }
    public function model(): string    { return (string) config("chatbot.{$this->configKey()}.model"); }
    public function displayName(): string
    {
        return match ($this->source()) {
            'groq'   => 'Groq',
            'gemini' => 'Google Gemini',
            default  => ucfirst($this->source()),
        };
    }

    protected function cfg(string $key, mixed $default = null): mixed
    {
        return config("chatbot.{$this->configKey()}.{$key}", $default);
    }

    public function isEnabled(): bool
    {
        return (bool) $this->cfg('enabled', false)
            && filled($this->cfg('api_key'));
    }

    public function isAvailable(): bool
    {
        return app(\App\Services\AI\Support\CircuitBreaker::class)->isClosed($this->source())
            && app(\App\Services\AI\Support\RateLimitManager::class)->allows($this->source());
    }

    /**
     * @param  array<int, array{role:string, content:string}> $messages
     * @param  array<string, mixed> $options
     */
    public function complete(array $messages, array $options = []): AIResponse
    {
        if (! $this->isEnabled()) {
            return AIResponse::failure('provider_disabled', $this->displayName().' is not configured.', null, null, false);
        }

        $model  = $options['model'] ?? $this->model();
        $maxTok = (int) ($options['max_tokens'] ?? $this->cfg('max_output_tokens', 450));
        $temp   = (float) ($options['temperature'] ?? 0.5);
        $start  = microtime(true);

        $payload = [
            'model'       => $model,
            'messages'    => $messages,
            'temperature' => $temp,
            'max_tokens'  => $maxTok,
            'stream'      => false,
        ];

        try {
            $response = Http::withToken((string) $this->cfg('api_key'))
                ->baseUrl((string) $this->cfg('base_url'))
                ->timeout((int) $this->cfg('timeout', 20))
                ->connectTimeout(8)
                ->acceptJson()
                ->post($this->cfg('endpoint', '/chat/completions'), $payload);

            $latency = (int) ((microtime(true) - $start) * 1000);
            $status  = $response->status();
            $body    = $response->json() ?? [];

            // ---- Retry-After (429) -------------------------------------------------
            $retryAfter = null;
            if ($status === 429) {
                $header = $response->header('Retry-After');
                if ($header !== '' && ctype_digit($header)) {
                    $retryAfter = (int) $header;
                } elseif (isset($body['error']['retry_after'])) {
                    $retryAfter = (int) $body['error']['retry_after'];
                }
            }

            // ---- Failure paths -----------------------------------------------------
            if ($status === 401 || $status === 403) {
                return AIResponse::failure('auth_error', 'Invalid or unauthorized credentials.', $status, null, false, $this->source(), $latency);
            }

            if ($status === 400) {
                // Invalid model / malformed request → try the fallback model once.
                $fb = $this->cfg('model_fallback');
                if ($this->source() === 'groq' && filled($fb) && $model !== $fb) {
                    $options['model'] = $fb;
                    return $this->complete($messages, $options);
                }
                return AIResponse::failure('bad_request', (string) data_get($body, 'error.message', 'Bad request'), $status, null, false, $this->source(), $latency);
            }

            if (in_array($status, self::RETRYABLE_STATUS, true)) {
                return AIResponse::failure(
                    $status === 429 ? 'rate_limited' : 'provider_error',
                    (string) data_get($body, 'error.message', "HTTP {$status}"),
                    $status,
                    $retryAfter,
                    true,
                    $this->source(),
                    $latency,
                );
            }

            if ($status >= 400) {
                return AIResponse::failure('http_error', "HTTP {$status}", $status, null, true, $this->source(), $latency);
            }

            $content = (string) data_get($body, 'choices.0.message.content');
            if ($content === '') {
                return AIResponse::failure('empty_response', 'Provider returned no content.', $status, null, true, $this->source(), $latency);
            }

            // ---- Real reported usage (never fabricated) ----------------------------
            $in  = data_get($body, 'usage.prompt_tokens');
            $out = data_get($body, 'usage.completion_tokens');
            $this->lastIn  = is_numeric($in)  ? (int) $in  : null;
            $this->lastOut = is_numeric($out) ? (int) $out : null;
            $reported      = $this->lastIn !== null || $this->lastOut !== null;

            return AIResponse::success(
                content: trim($content),
                source: $this->source(),
                model: $model,
                in: $this->lastIn,
                out: $this->lastOut,
                reported: $reported,
                latency: $latency,
                meta: ['finish_reason' => data_get($body, 'choices.0.finish_reason')],
            );

        } catch (ConnectionException $e) {
            $latency = (int) ((microtime(true) - $start) * 1000);
            return AIResponse::failure('connection_error', 'Connection to provider failed: '.$e->getMessage(), null, null, true, $this->source(), $latency);
        } catch (\Throwable $e) {
            Log::error('AI provider unexpected failure', ['provider' => $this->source(), 'error' => $e->getMessage()]);
            return AIResponse::failure('unexpected_error', 'Unexpected provider error.', null, null, true, $this->source(), null);
        }
    }
}
