import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { Bot, User, TrendingUp, Terminal, Cpu, Wifi } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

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
        <motion.div key={i} className="w-2 h-2 bg-muted-foreground/60 rounded-full"
          animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </div>
  );
}

interface Message { role: "user" | "ai"; content: string; chart?: "bar" | "line" | "table"; insight?: string; }

const conversations: Message[][] = [
  [
    { role: "user", content: "What were yesterday's total sales?" },
    { role: "ai", content: "Yesterday's total sales reached $847,293 — up 12% from last week. Finance branch led with $312K.", chart: "line", insight: "Highest single-day in Q2" },
  ],
  [
    { role: "user", content: "Which branch is underperforming?" },
    { role: "ai", content: "The Northern branch is tracking 18% below target. Key factors: lower conversion rate (2.1% vs 4.3% avg) and delayed shipment processing.", insight: "Action recommended: review logistics SLA" },
  ],
  [
    { role: "user", content: "Show me top 5 products by revenue" },
    { role: "ai", content: "Here are the top 5 products by revenue this quarter:", chart: "table" },
  ],
];

// ============================================================
// AURORA VARIANT — Holographic terminal aesthetic
// ============================================================
function AuroraAISection() {
  const { t } = useLanguage();
  const { chartColors } = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [conversationIndex, setConversationIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);

  const terminalLines = [
    "$ connecting to Databricks cluster...",
    "✓ 47 data sources online",
    "✓ NLP model loaded (bert-base-v3)",
    "✓ Real-time stream active",
    "$ ready for queries",
  ];

  useEffect(() => {
    if (!inView) return;
    const t2 = setInterval(() => setLineIndex(p => Math.min(p + 1, terminalLines.length - 1)), 500);
    return () => clearInterval(t2);
  }, [inView]);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    async function run() {
      while (true) {
        for (let ci = 0; ci < conversations.length; ci++) {
          if (cancelled) return;
          setConversationIndex(ci);
          setVisibleMessages([]);
          const conv = conversations[ci];
          await new Promise(r => setTimeout(r, 1000));
          if (cancelled) return;
          setVisibleMessages([conv[0]]);
          await new Promise(r => setTimeout(r, 500));
          if (cancelled) return;
          setIsTyping(true);
          await new Promise(r => setTimeout(r, 1800));
          if (cancelled) return;
          setIsTyping(false);
          setVisibleMessages([conv[0], conv[1]]);
          await new Promise(r => setTimeout(r, 3500));
          if (cancelled) return;
        }
      }
    }
    run();
    return () => { cancelled = true; };
  }, [inView]);

  const glassStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(168,85,247,0.2)",
    backdropFilter: "blur(16px)",
  };

  return (
    <section id="how-it-works" ref={ref} className="py-24 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #07051e 0%, #050415 100%)" }} data-testid="ai-section">
      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            <Cpu className="w-3.5 h-3.5" />AI-Powered Intelligence
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("ai.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">

          {/* Left: Terminal boot panel */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 rounded-2xl overflow-hidden flex flex-col" style={{ ...glassStyle, minHeight: "420px" }}>
            {/* Terminal header */}
            <div className="px-4 py-3 flex items-center gap-2 border-b" style={{ borderColor: "rgba(168,85,247,0.15)", background: "rgba(168,85,247,0.08)" }}>
              <Terminal className="w-4 h-4" style={{ color: "#a855f7" }} />
              <span className="text-xs font-mono text-white/60">botjourney-ai v3.2.1</span>
              <div className="ms-auto flex gap-1">
                <div className="w-2 h-2 rounded-full bg-red-500/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
              </div>
            </div>
            <div className="flex-1 p-5 font-mono text-xs space-y-2.5">
              {terminalLines.slice(0, lineIndex + 1).map((line, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}
                  className={line.startsWith("✓") ? "text-green-400" : line.startsWith("$") ? "text-purple-400" : "text-white/50"}>
                  {line}
                  {i === Math.min(lineIndex, terminalLines.length - 1) && (
                    <motion.span className="inline-block w-1.5 h-3 ms-1 align-middle" style={{ background: "#a855f7" }}
                      animate={{ opacity: [1, 0, 1] }} transition={{ duration: 0.8, repeat: Infinity }} />
                  )}
                </motion.div>
              ))}
            </div>
            {/* Connection status */}
            <div className="border-t p-4 grid grid-cols-3 gap-2" style={{ borderColor: "rgba(168,85,247,0.15)" }}>
              {[
                { icon: Wifi, label: "API", status: "LIVE", color: "#34d399" },
                { icon: Cpu, label: "GPU", status: "A100", color: "#a855f7" },
                { icon: Bot, label: "NLP", status: "v3.2", color: "#06b6d4" },
              ].map(s => (
                <div key={s.label} className="flex flex-col items-center gap-1 rounded-lg p-2" style={{ background: `${s.color}12`, border: `1px solid ${s.color}25` }}>
                  <s.icon className="w-3 h-3" style={{ color: s.color }} />
                  <span className="text-[9px] font-mono text-white/40">{s.label}</span>
                  <span className="text-[9px] font-mono font-bold" style={{ color: s.color }}>{s.status}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Chat panel */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-8 rounded-2xl overflow-hidden flex flex-col" style={{ ...glassStyle, minHeight: "420px" }}>
            {/* Header */}
            <div className="px-5 py-4 flex items-center gap-3 border-b" style={{ borderColor: "rgba(168,85,247,0.15)", background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(6,182,212,0.08))" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}>
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold text-white">BotJourney AI</div>
                <div className="flex items-center gap-1.5 text-xs" style={{ color: "#34d399" }}>
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#34d399" }} />
                  Online — 47 sources connected
                </div>
              </div>
              <div className="ms-auto flex gap-1.5">
                {conversationIndex === 0 ? null :
                  [...Array(conversations.length)].map((_, i) => (
                    <div key={i} className="h-1.5 rounded-full transition-all duration-300"
                      style={{ width: i === conversationIndex ? "16px" : "6px", background: i === conversationIndex ? "#a855f7" : "rgba(255,255,255,0.15)" }} />
                  ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-5 space-y-4 overflow-y-auto">
              <div className="flex justify-center gap-1.5 pb-1">
                {conversations.map((_, i) => (
                  <div key={i} className="h-1 rounded-full transition-all duration-300"
                    style={{ width: i === conversationIndex ? "20px" : "6px", background: i === conversationIndex ? "#a855f7" : "rgba(255,255,255,0.15)" }} />
                ))}
              </div>

              <AnimatePresence mode="popLayout">
                {visibleMessages.map((msg, idx) => (
                  <motion.div key={`${conversationIndex}-${idx}`} initial={{ opacity: 0, y: 15, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}
                    className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "ai" && (
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1" style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}>
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className={`max-w-[80%] flex flex-col gap-2 ${msg.role === "user" ? "items-end" : "items-start"}`}>
                      <div style={msg.role === "user"
                        ? { background: "linear-gradient(135deg, #a855f7, #7c3aed)", color: "white", borderRadius: "1rem 1rem 0.25rem 1rem", padding: "10px 14px", fontSize: "0.875rem", lineHeight: "1.5" }
                        : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(168,85,247,0.2)", color: "rgba(255,255,255,0.85)", borderRadius: "1rem 1rem 1rem 0.25rem", padding: "10px 14px", fontSize: "0.875rem", lineHeight: "1.5" }
                      }>
                        {msg.content}
                      </div>
                      {msg.chart === "line" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ delay: 0.3 }}
                          className="w-full rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(168,85,247,0.15)" }}>
                          <div className="text-[11px] mb-2 flex items-center gap-1" style={{ color: "#34d399" }}>
                            <TrendingUp className="w-3 h-3" />Weekly sales trend
                          </div>
                          <ResponsiveContainer width="100%" height={80}>
                            <AreaChart data={salesTrend}>
                              <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} /><stop offset="95%" stopColor="#a855f7" stopOpacity={0} /></linearGradient></defs>
                              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} />
                              <Tooltip formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]} contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", fontSize: 11, color: "white" }} />
                              <Area type="monotone" dataKey="sales" stroke="#a855f7" strokeWidth={2} fill="url(#sg)" dot={{ r: 3, fill: "#a855f7" }} />
                            </AreaChart>
                          </ResponsiveContainer>
                          {msg.insight && <div className="mt-2 text-[11px] font-medium" style={{ color: "#34d399" }}>✓ {msg.insight}</div>}
                        </motion.div>
                      )}
                      {msg.chart === "table" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ delay: 0.3 }}
                          className="w-full rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(6,182,212,0.2)" }}>
                          <ResponsiveContainer width="100%" height={100}>
                            <BarChart data={topProducts} layout="vertical">
                              <XAxis type="number" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "K"} />
                              <YAxis type="category" dataKey="product" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} width={70} />
                              <Tooltip formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]} contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", fontSize: 11, color: "white" }} />
                              <Bar dataKey="revenue" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </motion.div>
                      )}
                      {msg.role === "ai" && msg.insight && !msg.chart && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                          className="text-xs px-3 py-2 rounded-lg font-mono" style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)", color: "#fbbf24" }}>
                          ⚠ {msg.insight}
                        </motion.div>
                      )}
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-xl bg-white/10 border flex items-center justify-center flex-shrink-0 mt-1" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                        <User className="w-4 h-4 text-white/60" />
                      </div>
                    )}
                  </motion.div>
                ))}
                {isTyping && (
                  <motion.div key="typing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}>
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="rounded-xl rounded-bl-sm" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(168,85,247,0.2)" }}>
                      <TypingIndicator />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input */}
            <div className="border-t p-4 flex gap-3" style={{ borderColor: "rgba(168,85,247,0.15)" }}>
              <div className="flex-1 rounded-xl px-4 py-3 text-sm flex items-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(168,85,247,0.2)", color: "rgba(255,255,255,0.3)" }}>
                <span className="font-mono text-xs">Ask anything about your data...</span>
              </div>
              <motion.button whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(168,85,247,0.5)" }} whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }} data-testid="btn-send-ai">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
              </motion.button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export function AISection() {
  const { style, chartColors } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraAISection />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [conversationIndex, setConversationIndex] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;
    async function run() {
      while (true) {
        for (let ci = 0; ci < conversations.length; ci++) {
          if (cancelled) return;
          setConversationIndex(ci); setVisibleMessages([]);
          const conv = conversations[ci];
          await new Promise(r => setTimeout(r, 800));
          if (cancelled) return;
          setVisibleMessages([conv[0]]);
          await new Promise(r => setTimeout(r, 400));
          if (cancelled) return;
          setIsTyping(true);
          await new Promise(r => setTimeout(r, 1800));
          if (cancelled) return;
          setIsTyping(false); setVisibleMessages([conv[0], conv[1]]);
          await new Promise(r => setTimeout(r, 3500));
          if (cancelled) return;
        }
      }
    }
    run();
    return () => { cancelled = true; };
  }, [inView]);

  const botGrad = `linear-gradient(135deg, ${chartColors.brand1}, ${chartColors.brand2})`;

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-background overflow-hidden" data-testid="ai-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border" style={{ background: chartColors.brand1 + "15", borderColor: chartColors.brand1 + "40", color: chartColors.brand1 }}>
            <Bot className="w-3.5 h-3.5" />AI Assistant
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4">{t("ai.title")}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="max-w-3xl mx-auto">
          <div className="rounded-2xl border border-border shadow-2xl bg-background overflow-hidden">
            <div className="border-b border-border px-4 py-3 flex items-center gap-3" style={{ background: `linear-gradient(135deg, ${chartColors.brand1}18, ${chartColors.brand2}18)` }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: botGrad }}><Bot className="w-4 h-4 text-white" /></div>
              <div>
                <div className="text-sm font-semibold text-foreground">BotJourney AI</div>
                <div className="flex items-center gap-1.5 text-xs text-green-500"><span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />Online — connected to 47 data sources</div>
              </div>
              <div className="ms-auto flex gap-1"><div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" /></div>
            </div>
            <div className="p-4 space-y-4 min-h-[380px] bg-muted/20">
              <div className="flex justify-center gap-2 pb-2">
                {conversations.map((_, i) => (<div key={i} className="h-1.5 rounded-full transition-all duration-300" style={{ width: i === conversationIndex ? "16px" : "6px", background: i === conversationIndex ? chartColors.brand1 : "hsl(var(--muted-foreground) / 0.3)" }} />))}
              </div>
              <AnimatePresence mode="popLayout">
                {visibleMessages.map((msg, idx) => (
                  <motion.div key={`${conversationIndex}-${idx}`} initial={{ opacity: 0, y: 15, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "ai" && (<div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1" style={{ background: botGrad }}><Bot className="w-4 h-4 text-white" /></div>)}
                    <div className={`max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"} flex flex-col gap-2`}>
                      <div style={msg.role === "user" ? { background: chartColors.brand1, color: "white", borderRadius: "1rem 1rem 0.25rem 1rem", padding: "10px 14px", fontSize: "0.875rem" } : {}}>
                        {msg.role !== "user" && <span className="bg-background border border-border text-foreground px-4 py-3 rounded-2xl rounded-bl-sm block text-sm">{msg.content}</span>}
                        {msg.role === "user" && msg.content}
                      </div>
                      {msg.chart === "line" && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ delay: 0.3 }} className="w-full bg-background border border-border rounded-xl p-3"><div className="text-xs text-muted-foreground mb-2 flex items-center gap-1"><TrendingUp className="w-3 h-3 text-green-500" />Weekly sales trend</div><ResponsiveContainer width="100%" height={80}><LineChart data={salesTrend}><XAxis dataKey="day" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} /><Tooltip formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]} contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 11 }} /><Line type="monotone" dataKey="sales" stroke={chartColors.brand1} strokeWidth={2} dot={{ r: 3, fill: chartColors.brand1 }} /></LineChart></ResponsiveContainer>{msg.insight && <div className="mt-2 text-xs text-green-500 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-500 rounded-full" />{msg.insight}</div>}</motion.div>)}
                      {msg.chart === "table" && (<motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ delay: 0.3 }} className="w-full bg-background border border-border rounded-xl overflow-hidden"><div className="p-2"><ResponsiveContainer width="100%" height={100}><BarChart data={topProducts} layout="vertical"><XAxis type="number" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "K"} /><YAxis type="category" dataKey="product" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} width={70} /><Tooltip formatter={(v: number) => ["$" + (v / 1000).toFixed(0) + "K"]} contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: 11 }} /><Bar dataKey="revenue" fill={chartColors.brand2} radius={[0, 4, 4, 0]} /></BarChart></ResponsiveContainer></div></motion.div>)}
                      {msg.role === "ai" && msg.insight && !msg.chart && (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="text-xs bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 px-3 py-2 rounded-lg">{msg.insight}</motion.div>)}
                    </div>
                    {msg.role === "user" && (<div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center flex-shrink-0 mt-1"><User className="w-4 h-4 text-muted-foreground" /></div>)}
                  </motion.div>
                ))}
                {isTyping && (<motion.div key="typing" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3 justify-start"><div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: botGrad }}><Bot className="w-4 h-4 text-white" /></div><div className="bg-background border border-border rounded-2xl rounded-bl-sm"><TypingIndicator /></div></motion.div>)}
              </AnimatePresence>
            </div>
            <div className="border-t border-border p-3 flex gap-2 bg-background">
              <div className="flex-1 bg-muted/50 rounded-xl px-4 py-2.5 text-sm text-muted-foreground flex items-center"><span className="opacity-50">Ask anything about your data...</span></div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-10 h-10 text-white rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: chartColors.brand1 }} data-testid="btn-send-ai">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
