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

        <div class="rfcb-handover" id="rfcb-handover" hidden>
            <button type="button" class="rfcb-handover-btn" id="rfcb-handover-btn">
                {{ __('Parler à un membre de l\'équipe') }}
            </button>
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
