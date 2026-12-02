{{-- Enterprise Hybrid AI Chatbot — Royal Flavor by AFA --}}
<div id="rf-chatbot" class="rfcb" data-lang="{{ app()->getLocale() }}" data-uuid="">
    <button type="button" class="rfcb-launcher" id="rfcb-launcher"
            aria-label="Ouvrir l'assistant Royal Flavor by AFA"
            aria-expanded="false" title="Assistant Royal Flavor by AFA">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" class="rfcb-launcher-icon" aria-hidden="true">
            <path d="M21 12a8 8 0 1 1-3.2-6.4" stroke-linecap="round"/>
            <path d="M21 4v5h-5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>
            <circle cx="8.6" cy="12" r="1.2" fill="currentColor" stroke="none"/>
            <circle cx="15.4" cy="12" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
        <span class="rfcb-launcher-badge" id="rfcb-badge" hidden>1</span>
    </button>

    <div class="rfcb-panel" id="rfcb-panel" role="dialog" aria-modal="false"
         aria-label="Assistant Royal Flavor by AFA" hidden>
        <header class="rfcb-header">
            <div class="rfcb-header-brand">
                <img src="{{ asset('images/royal-flavors-logo.png') }}" alt="" class="rfcb-logo">
                <div>
                    <p class="rfcb-title">Royal Flavor by AFA</p>
                    <p class="rfcb-subtitle" id="rfcb-status">{{ __('En ligne') }}</p>
                </div>
            </div>
            <div class="rfcb-header-actions">
                <div class="rfcb-lang" role="group" aria-label="Langue">
                    <button type="button" class="rfcb-lang-btn is-active" data-lang="fr">FR</button>
                    <button type="button" class="rfcb-lang-btn" data-lang="en">EN</button>
                </div>
                <button type="button" class="rfcb-icon-btn" id="rfcb-clear" title="{{ __('Effacer la conversation') }}" aria-label="{{ __('Effacer la conversation') }}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </button>
                <button type="button" class="rfcb-icon-btn" id="rfcb-close" title="{{ __('Fermer') }}" aria-label="{{ __('Fermer') }}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg>
                </button>
            </div>
        </header>

        <div class="rfcb-messages" id="rfcb-messages" role="log" aria-live="polite" aria-atomic="false"></div>

        <div class="rfcb-suggestions" id="rfcb-suggestions"></div>

        {{-- Persistent WhatsApp referral: one tap to the business number --}}
        <div class="rfcb-wa" id="rfcb-wa">
            <a href="#" id="rfcb-wa-link" target="_blank" rel="noopener noreferrer" class="rfcb-wa-link">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="rfcb-wa-icon">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.24c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z"/>
                </svg>
                <span id="rfcb-wa-label">{{ __('Continuer sur WhatsApp') }}</span>
            </a>
        </div>

        <div class="rfcb-handover" id="rfcb-handover" hidden>
            <button type="button" class="rfcb-handover-btn" id="rfcb-handover-btn">
                {{ __('Parler à un membre de l\'équipe') }}
            </button>
            <a href="#" id="rfcb-handover-wa" target="_blank" rel="noopener noreferrer" class="rfcb-handover-wa" hidden>
                {{ __('Ouvrir WhatsApp avec mes informations') }} →
            </a>
        </div>

        <form class="rfcb-composer" id="rfcb-form" autocomplete="off">
            <label class="sr-only" for="rfcb-input">{{ __('Votre message') }}</label>
            <textarea id="rfcb-input" name="message" rows="1" class="rfcb-input"
                      placeholder="{{ __('Écrivez votre message…') }}" maxlength="2000"></textarea>
            <button type="submit" class="rfcb-send" id="rfcb-send" aria-label="{{ __('Envoyer') }}" disabled>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
                    <path d="M4 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </button>
        </form>

        <div class="rfcb-footer">
            <span class="rfcb-disclaimer">{{ __('Assistant virtuel — devis confirmés par notre équipe.') }}</span>
            <div class="rfcb-feedback" id="rfcb-feedback" hidden>
                <span>{{ __('Utile ?') }}</span>
                <button type="button" data-helpful="1" aria-label="{{ __('Oui') }}">👍</button>
                <button type="button" data-helpful="0" aria-label="{{ __('Non') }}">👎</button>
            </div>
        </div>
    </div>
</div>

@php
    $chatbotBootstrap = [
        'routes' => [
            'message'     => route('chatbot.message'),
            'bootstrap'   => route('chatbot.bootstrap'),
            'suggestions' => route('chatbot.suggestions'),
        ],
        'language' => app()->getLocale(),
        'csrf'     => csrf_token(),
        'whatsapp' => config('chatbot.business.whatsapp'),
    ];
@endphp
<script>window.RF_CHATBOT = @js($chatbotBootstrap);</script>
