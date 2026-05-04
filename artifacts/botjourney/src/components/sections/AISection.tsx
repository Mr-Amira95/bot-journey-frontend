import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Bot, User, TrendingUp } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const topProducts = [
  { product: "Pro Suite", revenue: 312000 },
  { product: "Analytics+", revenue: 248000 },
  { product: "Data Bridge", revenue: 187000 },
  { product: "AI Assist", revenue: 156000 },
  { product: "Mobile SDK", revenue: 98000 },
];

const salesTrend = [
  { day: "Mon", sales: 720000 },
  { day: "Tue", sales: 680000 },
  { day: "Wed", sales: 810000 },
  { day: "Thu", sales: 756000 },
  { day: "Fri", sales: 847000 },
];

function TypingIndicator() {
  return (
    <div className="flex gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-muted-foreground/60 rounded-full"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

interface Message {
  role: "user" | "ai";
  content: string;
  chart?: "bar" | "line" | "table";
  insight?: string;
}

const conversations: Message[][] = [
  [
    { role: "user", content: "What were yesterday's total sales?" },
    {
      role: "ai",
      content: "Yesterday's total sales reached $847,293 — up 12% from last week. Finance branch led with $312K.",
      chart: "line",
      insight: "Highest single-day in Q2",
    },
  ],
  [
    { role: "user", content: "Which branch is underperforming?" },
    {
      role: "ai",
      content: "The Northern branch is tracking 18% below target. Key factors: lower conversion rate (2.1% vs 4.3% avg) and delayed shipment processing.",
      insight: "Action recommended: review logistics SLA",
    },
  ],
  [
    { role: "user", content: "Show me top 5 products by revenue" },
    {
      role: "ai",
      content: "Here are the top 5 products by revenue this quarter:",
      chart: "table",
    },
  ],
];

export function AISection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [conversationIndex, setConversationIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    async function runConversation() {
      while (true) {
        for (let ci = 0; ci < conversations.length; ci++) {
          if (cancelled) return;
          setConversationIndex(ci);
          setVisibleMessages([]);
          const conv = conversations[ci];

          // Show user message
          await new Promise((r) => setTimeout(r, 800));
          if (cancelled) return;
          setVisibleMessages([conv[0]]);

          // Show typing
          await new Promise((r) => setTimeout(r, 400));
          if (cancelled) return;
          setIsTyping(true);

          // Wait for "typing"
          await new Promise((r) => setTimeout(r, 1800));
          if (cancelled) return;
          setIsTyping(false);
          setVisibleMessages([conv[0], conv[1]]);

          // Hold for display
          await new Promise((r) => setTimeout(r, 3500));
          if (cancelled) return;
        }
      }
    }

    runConversation();
    return () => { cancelled = true; };
  }, [inView]);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-24 bg-background overflow-hidden"
      data-testid="ai-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#fd7112]/10 border border-[#fd7112]/20 text-[#fd7112] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Bot className="w-3.5 h-3.5" />
            AI Assistant
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4">
            {t("ai.title")}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          {/* Chat Window Chrome */}
          <div className="rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#fd7112]/10 to-[#1474aa]/10 border-b border-border px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fd7112] to-[#1474aa] flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">BotJourney AI</div>
                <div className="flex items-center gap-1.5 text-xs text-green-500">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  Online — connected to 47 data sources
                </div>
              </div>
              <div className="ms-auto flex gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
            </div>

            {/* Messages Area */}
            <div className="p-4 space-y-4 min-h-[380px] bg-muted/20">
              {/* Conversation switcher dots */}
              <div className="flex justify-center gap-2 pb-2">
                {conversations.map((_, i) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      i === conversationIndex ? "bg-primary w-4" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <AnimatePresence mode="popLayout">
                {visibleMessages.map((msg, idx) => (
                  <motion.div
                    key={`${conversationIndex}-${idx}`}
                    initial={{ opacity: 0, y: 15, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "ai" && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fd7112] to-[#1474aa] flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}

                    <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-2`}>
                      <div
                        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-[#fd7112] text-white rounded-br-sm"
                            : "bg-background border border-border text-foreground rounded-bl-sm"
                        }`}
                      >
                        {msg.content}
                      </div>

                      {/* Mini inline chart */}
                      {msg.chart === "line" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ delay: 0.3 }}
                          className="w-full bg-background border border-border rounded-xl p-3"
                        >
                          <div className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-green-500" />
                            Weekly sales trend
                          </div>
                          <ResponsiveContainer width="100%" height={80}>
                            <LineChart data={salesTrend}>
                              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} />
                              <Tooltip
                                formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]}
                                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 11 }}
                              />
                              <Line type="monotone" dataKey="sales" stroke="#fd7112" strokeWidth={2} dot={{ r: 3, fill: "#fd7112" }} />
                            </LineChart>
                          </ResponsiveContainer>
                          {msg.insight && (
                            <div className="mt-2 text-xs text-green-500 font-medium flex items-center gap-1">
                              <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                              {msg.insight}
                            </div>
                          )}
                        </motion.div>
                      )}

                      {msg.chart === "table" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          transition={{ delay: 0.3 }}
                          className="w-full bg-background border border-border rounded-xl overflow-hidden"
                        >
                          <div className="p-2">
                            <ResponsiveContainer width="100%" height={100}>
                              <BarChart data={topProducts} layout="vertical">
                                <XAxis type="number" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "K"} />
                                <YAxis type="category" dataKey="product" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} width={70} />
                                <Tooltip
                                  formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]}
                                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 11 }}
                                />
                                <Bar dataKey="revenue" fill="#1474aa" radius={[0, 4, 4, 0]} />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </motion.div>
                      )}

                      {msg.role === "ai" && msg.insight && !msg.chart && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 px-3 py-2 rounded-lg"
                        >
                          {msg.insight}
                        </motion.div>
                      )}
                    </div>

                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3 justify-start"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fd7112] to-[#1474aa] flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-background border border-border rounded-2xl rounded-bl-sm">
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input bar */}
            <div className="border-t border-border p-3 flex gap-2 bg-background">
              <div className="flex-1 bg-muted/50 rounded-xl px-4 py-2.5 text-sm text-muted-foreground flex items-center">
                <span className="opacity-50">Ask anything about your data...</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-[#fd7112] text-white rounded-xl flex items-center justify-center shadow-md shadow-[#fd7112]/30 flex-shrink-0"
                data-testid="btn-send-ai"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
