export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  startedAt: string;
  lastMessageAt: string;
  pageUrl: string;
  messages: ChatMessage[];
}

const STORAGE_KEY = "bj_chat_sessions";

function now(): string {
  return new Date().toISOString();
}

export function generateSessionId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const chatStore = {
  getSessions(): ChatSession[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as ChatSession[]) : [];
      return parsed.sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());
    } catch {
      return [];
    }
  },

  saveSession(session: ChatSession): void {
    try {
      const sessions = this.getSessions();
      const idx = sessions.findIndex(s => s.id === session.id);
      if (idx >= 0) sessions[idx] = session;
      else sessions.unshift(session);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions.slice(0, 500)));
    } catch {
      // ignore storage errors
    }
  },

  deleteSession(id: string): void {
    try {
      const sessions = this.getSessions().filter(s => s.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore
    }
  },

  clearAll(): void {
    localStorage.removeItem(STORAGE_KEY);
  },

  seedDemoSessions(): void {
    const existing = this.getSessions();
    if (existing.length > 0) return;

    const make = (minsAgo: number, pageUrl: string, pairs: [string, string][]): ChatSession => {
      const base = new Date(Date.now() - minsAgo * 60 * 1000);
      const messages: ChatMessage[] = [
        { role: "assistant", content: "Hi! I'm BotJourney's AI assistant. I can answer questions about our Databricks-powered data intelligence platform. How can I help you?", timestamp: base.toISOString() },
      ];
      pairs.forEach(([q, a], i) => {
        const t = new Date(base.getTime() + (i * 2 + 1) * 60 * 1000);
        messages.push({ role: "user", content: q, timestamp: t.toISOString() });
        messages.push({ role: "assistant", content: a, timestamp: new Date(t.getTime() + 30 * 1000).toISOString() });
      });
      return {
        id: generateSessionId(),
        startedAt: base.toISOString(),
        lastMessageAt: messages[messages.length - 1].timestamp,
        pageUrl,
        messages,
      };
    };

    const demos: ChatSession[] = [
      make(25, "/", [
        ["What does BotJourney do?", "BotJourney builds enterprise-grade data intelligence platforms powered by Databricks. We help businesses in the MENA region turn raw data into actionable insights through custom dashboards, Agentic AI, and industry-specific consulting."],
        ["Which industries do you serve?", "We specialize in six key sectors: Government & Public Sector, Banking & Financial Services, Healthcare, Retail & FMCG, Energy & Utilities, and Real Estate. Each solution is tailored to the specific data challenges of your industry."],
        ["How do I get started?", "The best first step is a 60-minute discovery call where we learn about your data landscape and goals. You can book directly through our website — we typically deliver a scoped proposal within 48 hours after that conversation."],
      ]),
      make(180, "/databricks", [
        ["How does Databricks power your platform?", "Databricks is our core infrastructure layer. We use Unity Catalog for governed data access, Delta Lake for reliable data pipelines, and SQL Warehouses for high-performance analytics — all deployed within your own cloud environment so your data never leaves your control."],
        ["Are you a certified Databricks partner?", "Yes — BotJourney is a certified Databricks partner in the MENA region. This means we have validated technical expertise across the full Databricks stack and direct access to Databricks engineering support for our client projects."],
      ]),
      make(1440, "/projects", [
        ["What does BotJourney do?", "BotJourney builds enterprise-grade data intelligence platforms powered by Databricks. We help businesses in the MENA region turn raw data into actionable insights."],
        ["How long does implementation take?", "For a standard data intelligence platform, we typically deliver a working MVP in 2 weeks and a full production system in 6–10 weeks. We always agree on milestones and timelines upfront and don't drag out engagements."],
        ["What's the pricing model?", "We use a fixed-price project model for clearly scoped engagements, so you have full budget certainty. For ongoing managed support and AI monitoring, we offer monthly retainer options. We provide detailed proposals with no hidden costs before any engagement begins."],
        ["Do you offer a pilot?", "Absolutely. We offer structured pilot engagements — typically 2–4 weeks — that deliver a working prototype against a real use case. This lets you validate the approach and demonstrate internal value before committing to full-scale delivery."],
      ]),
      make(2880, "/blog", [
        ["Which industries do you serve?", "We have deep delivery experience in six sectors: Government & Public Sector, Banking & Financial Services, Healthcare, Retail & FMCG, Energy & Utilities, and Real Estate & Development."],
      ]),
    ];

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(demos));
    } catch {
      // ignore
    }
  },
};
