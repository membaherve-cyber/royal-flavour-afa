export type ChatRole = 'user' | 'assistant' | 'system';

export type AIProvider = 'local' | 'groq' | 'gemini' | 'knowledge_fallback';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: number;
  provider?: AIProvider;
  model?: string;
  latencyMs?: number;
  isStreaming?: boolean;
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

export interface ChatbotLead {
  fullName: string;
  phone: string;
  email?: string;
  city?: string;
  eventType?: string;
  eventDate?: string;
  guestCount?: number;
  budget?: string;
  notes?: string;
}

export interface ProviderHealth {
  provider: AIProvider;
  isAvailable: boolean;
  failureCount: number;
  lastChecked: number;
}
