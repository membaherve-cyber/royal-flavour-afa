import { allDishes, faqData } from '../../utils/rf';
import { ChatMessage, AIProvider } from '../../types/chatbot';

export interface AIResponsePayload {
  content: string;
  provider: AIProvider;
  model: string;
  latencyMs: number;
  dishSuggestions?: Array<{
    id: string;
    name: string;
    category: string;
    description: string;
    image?: string;
  }>;
  quoteRecap?: {
    referenceCode: string;
    fullName?: string;
    phone?: string;
    eventType?: string;
    eventDate?: string;
    location?: string;
    guestCount?: number;
    selectedDishes?: string[];
    budget?: string;
  };
}

// Memory of quotation draft in current session
export interface QuotationDraft {
  fullName?: string;
  phone?: string;
  email?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  guestCount?: number;
  budget?: string;
  selectedDishes: string[];
}

export class HybridAIEngine {
  private static quoteDraft: QuotationDraft = {
    selectedDishes: [],
  };

  /**
   * Main entry point for processing chat messages through the 4-layer architecture.
   */
  public static async processMessage(
    userMessage: string,
    history: ChatMessage[],
    lang: 'fr' | 'en' = 'fr'
  ): Promise<AIResponsePayload> {
    const startTime = performance.now();
    const cleanMsg = userMessage.trim();

    // Check for dish search / mentions to attach visual cards
    const dishSuggestions = this.findMatchingDishes(cleanMsg, lang);

    // Update quote drafting state if event details are detected
    this.extractQuoteDetails(cleanMsg);

    // Layer 1: Local Rule Engine (Instant, verified business knowledge)
    const localMatch = this.matchLocalRules(cleanMsg, lang);
    if (localMatch) {
      const latency = Math.round(performance.now() - startTime);
      return {
        content: localMatch,
        provider: 'local',
        model: 'rule-engine-v1',
        latencyMs: latency,
        dishSuggestions: dishSuggestions.length > 0 ? dishSuggestions : undefined,
        quoteRecap: this.checkQuoteReadiness(cleanMsg, lang),
      };
    }

    // Layer 2: Groq (Primary External AI)
    const groqKey = import.meta.env.VITE_GROQ_API_KEY || '';
    if (groqKey) {
      try {
        const groqResult = await this.callGroq(cleanMsg, history, lang, groqKey);
        if (groqResult) {
          const latency = Math.round(performance.now() - startTime);
          return {
            content: groqResult,
            provider: 'groq',
            model: 'llama-3.3-70b-versatile',
            latencyMs: latency,
            dishSuggestions: dishSuggestions.length > 0 ? dishSuggestions : undefined,
            quoteRecap: this.checkQuoteReadiness(cleanMsg, lang),
          };
        }
      } catch (err) {
        console.warn('Groq provider error, initiating failover to Gemini...', err);
      }
    }

    // Layer 3: Google Gemini (Secondary External AI)
    const geminiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    if (geminiKey) {
      try {
        const geminiResult = await this.callGemini(cleanMsg, history, lang, geminiKey);
        if (geminiResult) {
          const latency = Math.round(performance.now() - startTime);
          return {
            content: geminiResult,
            provider: 'gemini',
            model: 'gemini-2.5-flash',
            latencyMs: latency,
            dishSuggestions: dishSuggestions.length > 0 ? dishSuggestions : undefined,
            quoteRecap: this.checkQuoteReadiness(cleanMsg, lang),
          };
        }
      } catch (err) {
        console.warn('Gemini provider error, using local knowledge fallback...', err);
      }
    }

    // Layer 4: Verified Local Knowledge Fallback
    const fallbackText = this.buildKnowledgeFallback(cleanMsg, lang);
    const latency = Math.round(performance.now() - startTime);
    return {
      content: fallbackText,
      provider: 'knowledge_fallback',
      model: 'verified-catalog-v1',
      latencyMs: latency,
      dishSuggestions: dishSuggestions.length > 0 ? dishSuggestions : undefined,
      quoteRecap: this.checkQuoteReadiness(cleanMsg, lang),
    };
  }

  /**
   * Layer 1: Rule Engine for common catering intents.
   */
  private static matchLocalRules(msg: string, lang: 'fr' | 'en'): string | null {
    const q = msg.toLowerCase();

    // 1. Greetings
    if (/^(bonjour|bonsoir|salut|hello|hi|coucou|bienvenue|hey)\b/i.test(q)) {
      return lang === 'en'
        ? "Hello and welcome to Royal Flavor by AFA! I am your catering & events virtual assistant. How can I help you today? You can ask about our Cameroonian, African, and European menus, plan a wedding or celebration, or request a custom quotation."
        : "Bonjour et bienvenue chez Royal Flavor by AFA ! Je suis votre assistante virtuelle traiteur & événementiel. Comment puis-je vous accompagner aujourd'hui ? Vous pouvez découvrir nos spécialités camerounaises et internationales, préparer un mariage ou une réception, ou demander un devis personnalisé.";
    }

    // 2. Capacity
    if (/(combien d'invit|capacit|combien de personnes|minimum d'invit|how many guests|capacity)/i.test(q)) {
      return lang === 'en'
        ? "Royal Flavor by AFA caters events from 10 up to 1,000 guests! From intimate family dinners and VIP birthdays to corporate galas and grand weddings, our team tailors the experience to your exact guest count."
        : "Royal Flavor by AFA prend en charge vos réceptions de 10 à 1 000 invités ! Qu'il s'agisse d'un repas de famille intimiste, d'un séminaire d'entreprise ou d'un grand mariage, nous adaptons notre brigade et nos formules à votre événement.";
    }

    // 3. Pricing Policy ("Sur devis")
    if (/(combien (coute|coûte|pour)|vos prix|vos tarifs|tarif|le prix|grille tarifaire|how much|prices|cost)/i.test(q)) {
      return lang === 'en'
        ? "At Royal Flavor by AFA, each reception is unique. Our catering services are exclusively offered on a custom quote basis (« Sur devis »), tailored to your guest count (10 to 1,000 guests), choice of dishes, and service options (buffet, plated service, equipment rental). Would you like to draft a quotation request now?"
        : "Chez Royal Flavor by AFA, chaque réception est unique. Nos prestations sont proposées exclusivement « Sur devis personnalisé », calculé au plus juste selon le nombre d'invités (10 à 1 000), les spécialités choisies et les prestations souhaitées (buffet, service à table, location de matériel). Souhaitez-vous que nous préparions votre devis ensemble dès maintenant ?";
    }

    // 4. Contact & WhatsApp
    if (/(numéro|telephone|téléphone|contact|appeler|joindre|whatsapp|adresse|phone|call)/i.test(q)) {
      return lang === 'en'
        ? "You can reach Royal Flavor by AFA directly on WhatsApp or by phone:\n• WhatsApp Business: +237 677 91 58 00\n• Phone line: +237 695 51 15 34\nOur coordinator Chef Afah is available to discuss your event!"
        : "Vous pouvez joindre Royal Flavor by AFA directement sur WhatsApp ou par téléphone :\n• WhatsApp Business : +237 677 91 58 00\n• Ligne téléphonique : +237 695 51 15 34\nNotre chargée de réception Chef Afah est à votre écoute pour concrétiser votre projet !";
    }

    // 5. Human Handover
    if (/(humain|conseiller|parler à quelqu'un|agent|responsable|directeur|human|representative|speak to someone)/i.test(q)) {
      return lang === 'en'
        ? "I am glad to connect you with our event director! You can click our direct WhatsApp button (+237 677 91 58 00) or call +237 695 51 15 34 to speak directly with Chef Afah and our hospitality team."
        : "Je vous mets en contact direct avec notre direction événementielle ! Vous pouvez cliquer sur le lien WhatsApp direct (+237 677 91 58 00) ou appeler au +237 695 51 15 34 pour échanger avec Chef Afah et notre équipe.";
    }

    return null;
  }

  /**
   * Extract quotation parameters from conversation turns.
   */
  private static extractQuoteDetails(msg: string): void {
    // Phone detection (Cameroon formats +237 6XXXXXXXX)
    const phoneMatch = msg.match(/(?:\+?237\s*)?(6\d{2}[\s.-]?\d{3}[\s.-]?\d{3}|6\d{8})/);
    if (phoneMatch) {
      this.quoteDraft.phone = phoneMatch[0].replace(/[\s.-]/g, '');
    }

    // Guest count detection (e.g., "150 personnes", "50 invités", "100 guests")
    const guestMatch = msg.match(/(\d{2,4})\s*(?:personnes?|invit[ée]s?|guests?|pax|couverts?)/i);
    if (guestMatch) {
      const count = parseInt(guestMatch[1], 10);
      if (count >= 10 && count <= 1000) {
        this.quoteDraft.guestCount = count;
      }
    }

    // Event type detection
    if (/mariage|wedding/i.test(msg)) this.quoteDraft.eventType = 'Mariage';
    else if (/anniversaire|birthday/i.test(msg)) this.quoteDraft.eventType = 'Anniversaire';
    else if (/s[ée]minaire|seminar|conf[ée]rence/i.test(msg)) this.quoteDraft.eventType = 'Séminaire';
    else if (/cocktail|r[ée]ception d['’]entreprise/i.test(msg)) this.quoteDraft.eventType = 'Cocktail';
    else if (/bapt[êe]me|communion/i.test(msg)) this.quoteDraft.eventType = 'Cérémonie religieuse';

    // City / Location
    if (/douala/i.test(msg)) this.quoteDraft.location = 'Douala';
    else if (/yaound[ée]/i.test(msg)) this.quoteDraft.location = 'Yaoundé';
    else if (/kribi/i.test(msg)) this.quoteDraft.location = 'Kribi';
    else if (/bafoussam/i.test(msg)) this.quoteDraft.location = 'Bafoussam';
    else if (/limbe/i.test(msg)) this.quoteDraft.location = 'Limbé';
  }

  /**
   * Check if enough quote details are collected to display a Quotation Recap Card.
   */
  private static checkQuoteReadiness(msg: string, lang: 'fr' | 'en') {
    if (this.quoteDraft.guestCount || this.quoteDraft.eventType || this.quoteDraft.phone || /devis|quote|récapitulatif/i.test(msg)) {
      const ref = 'RF-' + Math.floor(1000 + Math.random() * 9000);
      return {
        referenceCode: ref,
        fullName: this.quoteDraft.fullName,
        phone: this.quoteDraft.phone,
        eventType: this.quoteDraft.eventType || (lang === 'en' ? 'Private Event' : 'Événement privé'),
        eventDate: this.quoteDraft.eventDate,
        location: this.quoteDraft.location || 'Douala / Yaoundé',
        guestCount: this.quoteDraft.guestCount || 50,
        selectedDishes: this.quoteDraft.selectedDishes,
        budget: this.quoteDraft.budget || (lang === 'en' ? 'Custom Quote' : 'Sur devis'),
      };
    }
    return undefined;
  }

  /**
   * Search real dishes from `menus.json` to attach interactive suggestion pills.
   */
  private static findMatchingDishes(msg: string, lang: 'fr' | 'en') {
    const q = msg.toLowerCase();
    const matches: Array<{
      id: string;
      name: string;
      category: string;
      description: string;
      image?: string;
    }> = [];

    for (const d of allDishes) {
      const nameFr = (d.name.fr || '').toLowerCase();
      const nameEn = (d.name.en || '').toLowerCase();
      if (q.includes(nameFr) || (nameEn && q.includes(nameEn))) {
        matches.push({
          id: d.id,
          name: (lang === 'en' ? d.name.en : d.name.fr) || d.name.fr || '',
          category: d.cuisineTitle,
          description: (lang === 'en' ? d.description.en : d.description.fr) || d.description.fr || '',
          image: d.image,
        });
        if (matches.length >= 3) break;
      }
    }

    // If query asks for cameroonian food generally, suggest signature dishes
    if (matches.length === 0 && (q.includes('cameroun') || q.includes('specialit') || q.includes('menu'))) {
      const signatures = allDishes.filter((d) => ['d-ndole', 'd-poulet-dg', 'd-eru', 'd-poisson-braise'].includes(d.id));
      for (const d of signatures.slice(0, 3)) {
        matches.push({
          id: d.id,
          name: (lang === 'en' ? d.name.en : d.name.fr) || d.name.fr || '',
          category: d.cuisineTitle,
          description: (lang === 'en' ? d.description.en : d.description.fr) || d.description.fr || '',
          image: d.image,
        });
      }
    }

    return matches;
  }

  /**
   * Layer 2: Call Groq Chat Completions API.
   */
  private static async callGroq(
    userMessage: string,
    history: ChatMessage[],
    lang: 'fr' | 'en',
    apiKey: string
  ): Promise<string | null> {
    const systemPrompt = this.buildSystemPrompt(lang);
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6).map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: userMessage },
    ];

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.5,
        max_tokens: 450,
      }),
    });

    if (!res.ok) {
      throw new Error(`Groq HTTP ${res.status}`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || null;
  }

  /**
   * Layer 3: Call Google Gemini OpenAI-compatible Chat Completions API.
   */
  private static async callGemini(
    userMessage: string,
    history: ChatMessage[],
    lang: 'fr' | 'en',
    apiKey: string
  ): Promise<string | null> {
    const systemPrompt = this.buildSystemPrompt(lang);
    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-6).map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: userMessage },
    ];

    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gemini-2.5-flash',
        messages,
        temperature: 0.5,
        max_tokens: 450,
      }),
    });

    if (!res.ok) {
      throw new Error(`Gemini HTTP ${res.status}`);
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content || null;
  }

  /**
   * System Prompt with verified business constraints.
   */
  private static buildSystemPrompt(lang: 'fr' | 'en'): string {
    return `You are the official Enterprise AI Assistant for Royal Flavor by AFA, a premier catering and event service in Cameroon.
Language: Default to ${lang === 'en' ? 'English' : 'French'}.
Core Knowledge:
- Event capacity: 10 to 1,000 guests.
- Cuisines: Cameroonian (Ndolé, Poulet DG, Eru & Waterfufu, Poisson braisé, Koki), African, European.
- Services: Hot & cold buffets, seated table service (Maître d’hôtel & dedicated waitstaff), cocktail receptions, hot meals delivery, banquet equipment rental (tables, chairs, chinaware).
- PRICING POLICY: Strictly « Sur devis » (Custom quotation). NEVER invent prices, discounts, or fee amounts.
- Contact: WhatsApp Business +237 677 91 58 00, Phone +237 695 51 15 34.
- Tone: Regal, warm, hospitable, concise, commercially proactive. Help the customer collect details (guest count, date, location, dishes) to request a customized quote.`;
  }

  /**
   * Layer 4: Fallback based on verified catalogue and FAQ.
   */
  private static buildKnowledgeFallback(msg: string, lang: 'fr' | 'en'): string {
    const q = msg.toLowerCase();

    // Check FAQ
    for (const item of faqData) {
      const qFr = (item.q.fr || '').toLowerCase();
      if (q.includes('comment') || q.includes('livraison') || q.includes('service') || q.includes('avance')) {
        if (qFr.includes('livraison') && q.includes('livraison')) {
          return (lang === 'en' ? item.a.en : item.a.fr) || item.a.fr || '';
        }
        if (qFr.includes('service') && q.includes('service')) {
          return (lang === 'en' ? item.a.en : item.a.fr) || item.a.fr || '';
        }
      }
    }

    return lang === 'en'
      ? "Royal Flavor by AFA creates bespoke culinary experiences for private events, weddings, and corporate receptions (10 to 1,000 guests) across Cameroon. Every service is provided on custom quote (« Sur devis »). Would you like to share your event date, location, and guest count so we can prepare your quotation?"
      : "Royal Flavor by AFA sublime vos réceptions privées, mariages et événements d'entreprise de 10 à 1 000 invités au Cameroun (Douala, Yaoundé et régions). Toutes nos prestations sont personnalisées « Sur devis ». Souhaitez-vous nous indiquer la date, le lieu et le nombre d'invités pour préparer votre devis ?";
  }
}
