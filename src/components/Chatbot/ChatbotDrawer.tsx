import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Send,
  Sparkles,
  Bot,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  Phone,
  FileText,
  Utensils,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import { useLang } from '../../i18n/LanguageContext';
import { ChatMessage, AIProvider } from '../../types/chatbot';
import { HybridAIEngine } from './HybridAIEngine';
import chefAfahThumb from '../../assets/chargee-afah-detail.jpg';

interface ChatbotDrawerProps {
  onNavigate?: (path: string) => void;
  selectedDishes?: string[];
  onToggleDish?: (dishId: string) => void;
}

const STORAGE_KEY = 'rf_ai_chat_history_v1';

export const ChatbotDrawer: React.FC<ChatbotDrawerProps> = ({
  onNavigate,
  selectedDishes = [],
  onToggleDish,
}) => {
  const { lang, setLang, t } = useLang();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'up' | 'down'>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize messages from sessionStorage or default welcome
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [
      {
        id: 'msg-welcome',
        role: 'assistant',
        content:
          lang === 'en'
            ? "Welcome to Royal Flavor by AFA! I am your AI event & catering assistant. How can I help you today? You can explore our menus, plan your reception, or request a custom quotation."
            : "Bienvenue chez Royal Flavor by AFA ! Je suis votre assistante virtuelle traiteur & événementiel. Comment puis-je vous aider aujourd'hui ? Vous pouvez explorer nos menus, organiser votre réception ou demander un devis personnalisé.",
        timestamp: Date.now(),
        provider: 'local',
        model: 'welcome-v1',
      },
    ];
  });

  // Save conversation in session
  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Auto scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    try {
      const response = await HybridAIEngine.processMessage(text, messages, lang);

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: response.content,
        timestamp: Date.now(),
        provider: response.provider,
        model: response.model,
        latencyMs: response.latencyMs,
        dishSuggestions: response.dishSuggestions,
        quoteRecap: response.quoteRecap,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          lang === 'en'
            ? "Our catering team is available directly at +237 695 51 15 34 for personalized assistance!"
            : "Notre équipe traiteur reste joignable directement au +237 695 51 15 34 pour vous accompagner !",
        timestamp: Date.now(),
        provider: 'knowledge_fallback',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    const welcome: ChatMessage = {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      content:
        lang === 'en'
          ? "Conversation reset. How can I assist you with your catering or event project?"
          : "Conversation réinitialisée. Comment puis-je vous accompagner pour votre réception traiteur ?",
      timestamp: Date.now(),
      provider: 'local',
    };
    setMessages([welcome]);
  };

  const quickPrompts = [
    {
      fr: '📋 Demander un devis traiteur',
      en: '📋 Request a catering quote',
      promptFr: 'Je souhaite demander un devis traiteur pour mon événement.',
      promptEn: 'I would like to request a catering quote for my event.',
    },
    {
      fr: '🍲 Spécialités camerounaises',
      en: '🍲 Cameroonian specialties',
      promptFr: 'Quelles sont vos spécialités camerounaises emblématiques ?',
      promptEn: 'What are your iconic Cameroonian specialties?',
    },
    {
      fr: '💍 Mariage (150 invités)',
      en: '💍 Wedding (150 guests)',
      promptFr: 'J’organise un mariage pour 150 personnes, que proposez-vous ?',
      promptEn: 'I am organizing a wedding for 150 guests, what do you offer?',
    },
    {
      fr: '📞 Parler à un conseiller',
      en: '📞 Speak to a consultant',
      promptFr: 'Je souhaite échanger directement avec un conseiller.',
      promptEn: 'I want to speak directly with an event consultant.',
    },
  ];

  const getProviderBadge = (provider?: AIProvider) => {
    switch (provider) {
      case 'groq':
        return { label: 'Groq Primary AI', color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' };
      case 'gemini':
        return { label: 'Google Gemini', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' };
      case 'local':
        return { label: 'Intelligence Locale', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
      default:
        return { label: 'Base Vérifiée AFA', color: 'bg-gold/20 text-gold border-gold/30' };
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-24 right-5 z-40 sm:bottom-8 sm:right-24">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative flex size-14 items-center justify-center rounded-full border-2 border-gold bg-brand text-gold shadow-[0_8px_30px_rgba(20,17,15,0.7)] transition-all duration-300 hover:scale-110 hover:border-white focus:outline-none focus:ring-4 focus:ring-gold/30"
          aria-label={t('Ouvrir l’assistant IA Royal Flavor', 'Open Royal Flavor AI Assistant')}
        >
          {isOpen ? (
            <X className="size-6 text-gold transition-transform group-hover:rotate-90" />
          ) : (
            <>
              <div className="relative flex items-center justify-center">
                <Bot className="size-7 transition-transform group-hover:scale-110" />
                <span className="absolute -bottom-1 -right-1 flex size-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-3 rounded-full bg-emerald-500 border border-brand" />
                </span>
              </div>
              <span className="absolute -top-2 -left-2 rounded-full border border-gold/40 bg-gold px-1.5 py-0.5 text-[10px] font-bold text-brand-dark shadow">
                AI
              </span>
            </>
          )}
        </button>
      </div>

      {/* Slide-out / Popup Chat Window */}
      {isOpen && (
        <div
          className={`fixed bottom-24 right-4 z-50 flex flex-col overflow-hidden rounded-2xl border-2 border-gold/70 bg-brand text-text-light shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 sm:bottom-24 sm:right-8 ${
            isExpanded
              ? 'h-[85vh] w-[min(720px,94vw)]'
              : 'h-[580px] max-h-[82vh] w-[min(410px,94vw)]'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gold/30 bg-brand-dark px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="relative size-10 overflow-hidden rounded-full border-2 border-gold/60 shadow">
                <img
                  src={chefAfahThumb}
                  alt="Chef Afah"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-sm font-bold tracking-wide text-gold">
                    Royal Flavor AI
                  </h3>
                  <span className="flex size-2 rounded-full bg-emerald-500" />
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-[11px] text-text-light/75">
                    {t('Assistant Traiteur & Événements', 'Catering & Events Assistant')}
                  </p>
                  <a
                    href="https://wa.me/237695511534"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-emerald-600/30 border border-emerald-500/50 px-1.5 py-0.2 text-[9px] font-bold text-emerald-300 hover:bg-emerald-600 hover:text-white transition-colors"
                    title={t('Joindre directement sur WhatsApp (+237 695 51 15 34)', 'Chat directly on WhatsApp (+237 695 51 15 34)')}
                  >
                    <Phone className="size-2.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Language toggle */}
              <button
                type="button"
                onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                className="rounded border border-gold/40 px-2 py-0.5 text-[11px] font-bold uppercase text-gold hover:bg-gold hover:text-brand-dark transition-colors"
                title={t('Changer de langue', 'Switch language')}
              >
                {lang === 'fr' ? 'EN' : 'FR'}
              </button>

              {/* Reset chat */}
              <button
                type="button"
                onClick={handleResetChat}
                className="rounded p-1 text-text-light/70 hover:bg-white/10 hover:text-gold transition-colors"
                title={t('Réinitialiser la conversation', 'Reset conversation')}
              >
                <RotateCcw className="size-4" />
              </button>

              {/* Expand / Minimize */}
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="hidden rounded p-1 text-text-light/70 hover:bg-white/10 hover:text-gold transition-colors sm:block"
                title={isExpanded ? t('Réduire', 'Minimize') : t('Agrandir', 'Expand')}
              >
                {isExpanded ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
              </button>

              {/* Close */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded p-1 text-text-light/70 hover:bg-white/10 hover:text-red-400 transition-colors"
                title={t('Fermer', 'Close')}
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Quick Action Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-b border-gold/15 bg-brand-soft/40 px-3 py-2 no-scrollbar">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(lang === 'en' ? qp.promptEn : qp.promptFr)}
                className="shrink-0 rounded-full border border-gold/30 bg-brand-dark/70 px-2.5 py-1 text-[11px] text-text-light hover:border-gold hover:bg-gold hover:text-brand-dark transition-all duration-200"
              >
                {lang === 'en' ? qp.en : qp.fr}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto p-4 font-body text-[13px] leading-relaxed">
            {messages.map((m) => {
              const isUser = m.role === 'user';
              const badge = getProviderBadge(m.provider);

              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl p-3.5 shadow-md ${
                      isUser
                        ? 'rounded-br-sm bg-gradient-to-r from-gold-deep to-gold text-brand-dark font-medium'
                        : 'rounded-bl-sm border border-gold/25 bg-surface-muted/90 text-text-dark shadow-[0_4px_16px_rgba(0,0,0,0.2)]'
                    }`}
                  >
                    {!isUser && (
                      <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-gold/20 pb-1 text-[10px]">
                        <span className="font-serif font-bold text-gold">Royal Flavor AI</span>
                        <span className={`rounded border px-1.5 py-0.2 font-mono text-[9px] ${badge.color}`}>
                          {badge.label}
                        </span>
                      </div>
                    )}

                    <div className="whitespace-pre-line">{m.content}</div>

                    {/* Dish Suggestions */}
                    {m.dishSuggestions && m.dishSuggestions.length > 0 && (
                      <div className="mt-3 space-y-2 border-t border-gold/20 pt-2">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-gold">
                          <Utensils className="size-3.5" />
                          <span>{t('Spécialités recommandées :', 'Recommended Specialties:')}</span>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {m.dishSuggestions.map((dish) => {
                            const isSelected = selectedDishes.includes(dish.id);
                            return (
                              <div
                                key={dish.id}
                                className="flex items-center justify-between gap-2 rounded-lg border border-gold/30 bg-surface p-2 shadow-xs"
                              >
                                <div className="min-w-0 flex-1">
                                  <p className="truncate font-serif text-[12px] font-bold text-brand">
                                    {dish.name}
                                  </p>
                                  <p className="text-[10px] text-text-muted">{dish.category}</p>
                                </div>
                                {onToggleDish && (
                                  <button
                                    type="button"
                                    onClick={() => onToggleDish(dish.id)}
                                    className={`shrink-0 rounded px-2 py-1 text-[10px] font-bold transition-colors ${
                                      isSelected
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-gold text-brand-dark hover:brightness-110'
                                    }`}
                                  >
                                    {isSelected ? '✓ Ajouté' : '+ Devis'}
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Quotation Recap Card */}
                    {m.quoteRecap && (
                      <div className="mt-3 rounded-xl border-2 border-gold bg-brand p-3 text-text-light shadow-md">
                        <div className="flex items-center justify-between border-b border-gold/30 pb-1.5">
                          <span className="font-serif text-[12px] font-bold text-gold">
                            {t('Récapitulatif Devis', 'Quotation Summary')}
                          </span>
                          <span className="font-mono text-[11px] text-gold-tint">
                            {m.quoteRecap.referenceCode}
                          </span>
                        </div>
                        <div className="mt-2 grid grid-cols-2 gap-1 text-[11px]">
                          <div>
                            <span className="text-text-light/60">Événement :</span>{' '}
                            <strong>{m.quoteRecap.eventType}</strong>
                          </div>
                          <div>
                            <span className="text-text-light/60">Invités :</span>{' '}
                            <strong>{m.quoteRecap.guestCount} pers.</strong>
                          </div>
                          <div>
                            <span className="text-text-light/60">Lieu :</span>{' '}
                            <strong>{m.quoteRecap.location}</strong>
                          </div>
                          <div>
                            <span className="text-text-light/60">Tarif :</span>{' '}
                            <strong className="text-gold">Sur devis</strong>
                          </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="mt-3 flex flex-col gap-1.5 sm:flex-row">
                          <a
                            href={`https://wa.me/237695511534?text=${encodeURIComponent(
                              `Bonjour Royal Flavor by AFA, je souhaite finaliser ma demande de devis (${m.quoteRecap.referenceCode}) : ${m.quoteRecap.eventType} pour ${m.quoteRecap.guestCount} invités à ${m.quoteRecap.location}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-1 items-center justify-center gap-1 rounded bg-emerald-600 px-2.5 py-1.5 text-center text-[11px] font-bold text-white hover:bg-emerald-500 transition-colors"
                          >
                            <Phone className="size-3" />
                            WhatsApp Direct
                          </a>
                          {onNavigate && (
                            <button
                              type="button"
                              onClick={() => {
                                onNavigate('/devis');
                                setIsOpen(false);
                              }}
                              className="flex flex-1 items-center justify-center gap-1 rounded bg-gold px-2.5 py-1.5 text-center text-[11px] font-bold text-brand-dark hover:brightness-110 transition-colors"
                            >
                              <FileText className="size-3" />
                              {t('Formulaire complet', 'Full Form')}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions & Timestamp */}
                  <div className="mt-1 flex items-center gap-2 px-1 text-[10px] text-text-light/50">
                    <span>
                      {new Date(m.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    {!isUser && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleCopy(m.id, m.content)}
                          className="hover:text-gold transition-colors"
                          title={t('Copier', 'Copy')}
                        >
                          {copiedId === m.id ? (
                            <Check className="size-3 text-emerald-400" />
                          ) : (
                            <Copy className="size-3" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFeedback((prev) => ({ ...prev, [m.id]: 'up' }))}
                          className={`hover:text-emerald-400 transition-colors ${
                            feedback[m.id] === 'up' ? 'text-emerald-400' : ''
                          }`}
                          title="Utile"
                        >
                          <ThumbsUp className="size-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setFeedback((prev) => ({ ...prev, [m.id]: 'down' }))}
                          className={`hover:text-red-400 transition-colors ${
                            feedback[m.id] === 'down' ? 'text-red-400' : ''
                          }`}
                          title="Pas utile"
                        >
                          <ThumbsDown className="size-3" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-text-light/70">
                <div className="flex size-7 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Sparkles className="size-3.5 animate-spin" />
                </div>
                <div className="flex gap-1 rounded-full border border-gold/30 bg-brand-dark px-3 py-1.5">
                  <span className="size-1.5 animate-bounce rounded-full bg-gold" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold [animation-delay:0.2s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Persistent WhatsApp Referral Banner */}
          <div className="flex items-center justify-between gap-2 border-t border-gold/25 bg-brand-soft/80 px-3.5 py-2">
            <span className="text-[11px] font-medium text-text-light/85">
              {t('Échange direct avec Chef Afah :', 'Direct chat with Chef Afah:')}
            </span>
            <a
              href="https://wa.me/237695511534"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white shadow-sm transition-all hover:bg-emerald-500 hover:scale-105"
              title={t('Discuter sur WhatsApp (+237 695 51 15 34)', 'Chat on WhatsApp (+237 695 51 15 34)')}
            >
              <Phone className="size-3" />
              <span>WhatsApp Direct</span>
            </a>
          </div>

          {/* Footer / Input */}
          <div className="border-t border-gold/30 bg-brand-dark p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={t(
                  'Posez votre question (menus, devis, mariage...)...',
                  'Ask about menus, quotation, wedding...'
                )}
                className="flex-1 rounded-xl border border-gold/40 bg-brand-soft/70 px-3.5 py-2.5 text-xs text-text-light placeholder:text-text-light/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim() || isTyping}
                className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gold text-brand-dark transition-all hover:brightness-110 disabled:opacity-40"
                aria-label={t('Envoyer', 'Send')}
              >
                <Send className="size-4" />
              </button>
            </form>
            <p className="mt-1.5 text-center text-[10px] text-text-light/50">
              Royal Flavor by AFA • Tarifs sur devis • 10 à 1 000 invités
            </p>
          </div>
        </div>
      )}
    </>
  );
};
