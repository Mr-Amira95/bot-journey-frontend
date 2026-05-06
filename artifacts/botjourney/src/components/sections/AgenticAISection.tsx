import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import {
  Bot, BrainCircuit, Zap, ArrowDown, ArrowRight,
  MessageSquare, BarChart3, ShieldCheck, RefreshCw,
  CheckCircle2, Clock, Database, Cpu,
} from "lucide-react";

const ACCENT = "#E26B3D";
const NAVY = "#0F1B3D";

const agentUseCases = [
  {
    id: "ops",
    icon: BarChart3,
    color: ACCENT,
    title: "Operations Monitor Agent",
    desc: "Watches KPIs 24/7, detects anomalies, and triggers alerts or automated escalations — no human babysitting required.",
    tags: ["Auto-escalation", "Anomaly detection", "SLA tracking"],
  },
  {
    id: "support",
    icon: MessageSquare,
    color: "#2d9a6b",
    title: "Customer Support Copilot",
    desc: "Reads tickets, checks order history, drafts responses, and resolves tier-1 issues autonomously — escalating only what needs a human.",
    tags: ["Ticket triage", "Auto-resolution", "Sentiment analysis"],
  },
  {
    id: "analytics",
    icon: BrainCircuit,
    color: "#4f6ef7",
    title: "Analytics Copilot",
    desc: "Ask business questions in plain language. The agent pulls from your data lake, runs queries, and explains findings in context.",
    tags: ["Natural language queries", "Data lake access", "Insight summaries"],
  },
  {
    id: "procurement",
    icon: RefreshCw,
    color: "#7c5cbf",
    title: "Procurement Workflow Agent",
    desc: "Monitors supplier performance, auto-generates purchase orders when inventory drops below threshold, and flags pricing outliers.",
    tags: ["Auto-PO generation", "Supplier scoring", "Inventory triggers"],
  },
];

const workflowSteps = [
  { icon: Database, label: "Data / Trigger", sublabel: "Event, schedule, or user input", color: ACCENT },
  { icon: BrainCircuit, label: "Agent Reasons", sublabel: "Plans, decides, selects tools", color: "#4f6ef7" },
  { icon: Zap, label: "Agent Acts", sublabel: "Calls APIs, queries data, sends messages", color: "#2d9a6b" },
  { icon: CheckCircle2, label: "Result Delivered", sublabel: "Report, action, or alert surfaced", color: NAVY },
];

function AgentWorkflowDiagram({ inView, isAurora }: { inView: boolean; isAurora: boolean }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => setActiveStep(p => (p + 1) % workflowSteps.length), 1400);
    return () => clearInterval(timer);
  }, [inView]);

  const cardBg = isAurora
    ? "rgba(255,255,255,0.04)"
    : "hsl(var(--card))";
  const cardBorder = isAurora
    ? "rgba(168,85,247,0.2)"
    : "hsl(var(--border))";
  const textColor = isAurora ? "rgba(255,255,255,0.85)" : "hsl(var(--foreground))";
  const subColor = isAurora ? "rgba(255,255,255,0.35)" : "hsl(var(--muted-foreground))";

  return (
    <div className="flex flex-col items-center gap-0 w-full max-w-xs mx-auto">
      {workflowSteps.map((step, i) => {
        const isActive = activeStep >= i;
        const isCurrent = activeStep === i;
        return (
          <div key={step.label} className="flex flex-col items-center w-full">
            <motion.div
              animate={{
                scale: isCurrent ? 1.04 : 1,
                boxShadow: isCurrent ? `0 0 24px ${step.color}40` : "none",
              }}
              transition={{ duration: 0.3 }}
              className="w-full rounded-xl px-4 py-3 flex items-center gap-3 border transition-all duration-300"
              style={{
                background: isActive ? step.color + "12" : cardBg,
                borderColor: isActive ? step.color + "50" : cardBorder,
              }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                style={{ background: isActive ? step.color : step.color + "20" }}
              >
                <step.icon className="w-4 h-4" style={{ color: isActive ? "white" : step.color }} />
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: isActive ? textColor : subColor }}>
                  {step.label}
                </div>
                <div className="text-xs" style={{ color: subColor }}>{step.sublabel}</div>
              </div>
              {isCurrent && (
                <motion.div
                  className="ms-auto w-2 h-2 rounded-full"
                  style={{ background: step.color }}
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </motion.div>

            {i < workflowSteps.length - 1 && (
              <motion.div
                className="flex flex-col items-center my-1"
                animate={{ opacity: activeStep > i ? 1 : 0.2 }}
                transition={{ duration: 0.4 }}
              >
                <div className="w-px h-3" style={{ background: activeStep > i ? step.color : "hsl(var(--border))" }} />
                <ArrowDown className="w-3 h-3" style={{ color: activeStep > i ? step.color : "hsl(var(--muted-foreground))" }} />
                <div className="w-px h-3" style={{ background: activeStep > i ? workflowSteps[i + 1].color : "hsl(var(--border))" }} />
              </motion.div>
            )}
          </div>
        );
      })}

      {/* Looping indicator */}
      <motion.div
        className="mt-4 flex items-center gap-1.5 text-xs"
        style={{ color: subColor }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <RefreshCw className="w-3 h-3" />
        Runs continuously, autonomously
      </motion.div>
    </div>
  );
}

// ─── Aurora variant ───────────────────────────────────────────────────────────
function AuroraAgenticAISection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveCard(p => (p + 1) % agentUseCases.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      id="agentic-ai"
      className="py-24 overflow-hidden relative"
      style={{ background: "linear-gradient(180deg, #050415 0%, #07051e 100%)" }}
      data-testid="agentic-ai-section"
    >
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(ellipse at 20% 50%, #a855f7 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #06b6d4 0%, transparent 50%)" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium"
            style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            <Cpu className="w-3.5 h-3.5" />
            {t("agenticAI.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Spectral', serif" }}>
            {t("agenticAI.title")}
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-base leading-relaxed">{t("agenticAI.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-start">
          {/* Left: workflow */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-5 text-center"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              How an agent works
            </div>
            <AgentWorkflowDiagram inView={inView} isAurora />
          </motion.div>

          {/* Right: use cases */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }} className="space-y-3">
            <div className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-5 text-center"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              Real-world agent deployments
            </div>
            {agentUseCases.map((uc, i) => (
              <motion.button
                key={uc.id}
                onClick={() => setActiveCard(i)}
                className="w-full text-start rounded-xl border p-4 transition-all duration-300 cursor-pointer"
                style={{
                  background: activeCard === i ? uc.color + "12" : "rgba(255,255,255,0.03)",
                  borderColor: activeCard === i ? uc.color + "50" : "rgba(255,255,255,0.07)",
                }}
                animate={{ scale: activeCard === i ? 1.01 : 1 }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: uc.color + "20", border: `1px solid ${uc.color}30` }}>
                    <uc.icon className="w-4 h-4" style={{ color: uc.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white mb-1">{uc.title}</div>
                    <AnimatePresence>
                      {activeCard === i && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                          <p className="text-xs text-white/40 leading-relaxed mb-2">{uc.desc}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {uc.tags.map(tag => (
                              <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                                style={{ background: uc.color + "15", color: uc.color, border: `1px solid ${uc.color}25` }}>
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 transition-transform duration-300"
                    style={{ color: activeCard === i ? uc.color : "rgba(255,255,255,0.2)", transform: activeCard === i ? "rotate(90deg)" : "none" }} />
                </div>
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Bottom stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { value: "24/7", label: "Autonomous operation" },
            { value: "< 2s", label: "Average response time" },
            { value: "90%", label: "Tier-1 auto-resolution" },
            { value: "∞", label: "Concurrent tasks" },
          ].map((stat) => (
            <div key={stat.label} className="text-center rounded-xl p-4"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(168,85,247,0.12)" }}>
              <div className="text-2xl font-black mb-1"
                style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Spectral', serif" }}>
                {stat.value}
              </div>
              <div className="text-[11px] text-white/30">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Standard (light/dark) variant ───────────────────────────────────────────
export function AgenticAISection() {
  const { style } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraAgenticAISection />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActiveCard(p => (p + 1) % agentUseCases.length), 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      id="agentic-ai"
      className="py-24 bg-background overflow-hidden"
      data-testid="agentic-ai-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border"
            style={{ background: ACCENT + "12", borderColor: ACCENT + "35", color: ACCENT }}>
            <Cpu className="w-3.5 h-3.5" />
            {t("agenticAI.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4"
            style={{ fontFamily: "'Spectral', serif" }}>
            {t("agenticAI.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
            {t("agenticAI.subtitle")}
          </p>
        </motion.div>

        {/* What is Agentic AI — explainer strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl border border-border p-6 mb-12 max-w-4xl mx-auto"
          style={{ background: `linear-gradient(135deg, ${ACCENT}08, ${NAVY}06)` }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: BrainCircuit,
                color: ACCENT,
                title: "What it is",
                desc: "AI agents are software programs that can plan, reason, and take multi-step actions — going far beyond answering questions.",
              },
              {
                icon: Zap,
                color: "#2d9a6b",
                title: "How it helps",
                desc: "They automate entire workflows end-to-end: monitoring, deciding, acting, and reporting — without waiting for a human to click.",
              },
              {
                icon: ShieldCheck,
                color: "#4f6ef7",
                title: "Why it's different",
                desc: "Unlike static automation, agents adapt to context. They handle exceptions, ask for clarification, and improve over time.",
              },
            ].map(item => (
              <div key={item.title} className="flex gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: item.color + "15", border: `1px solid ${item.color}25` }}>
                  <item.icon className="w-4 h-4" style={{ color: item.color }} />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm mb-1">{item.title}</div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Main grid: workflow + use cases */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-start">
          {/* Left: animated workflow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5 text-center"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              How an agent works
            </div>
            <AgentWorkflowDiagram inView={inView} isAurora={false} />
          </motion.div>

          {/* Right: use case accordion */}
          <motion.div
            initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-5 text-center"
              style={{ fontFamily: "'DM Mono', monospace" }}>
              Real-world deployments
            </div>
            <div className="space-y-2.5">
              {agentUseCases.map((uc, i) => (
                <motion.button
                  key={uc.id}
                  onClick={() => setActiveCard(i)}
                  className="w-full text-start rounded-xl border p-4 transition-all duration-300 cursor-pointer"
                  style={{
                    background: activeCard === i ? uc.color + "08" : "hsl(var(--card))",
                    borderColor: activeCard === i ? uc.color + "45" : "hsl(var(--border))",
                  }}
                  animate={{ scale: activeCard === i ? 1.01 : 1 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: uc.color + "12", border: `1px solid ${uc.color}25` }}>
                      <uc.icon className="w-4 h-4" style={{ color: uc.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-foreground mb-1">{uc.title}</div>
                      <AnimatePresence>
                        {activeCard === i && (
                          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }}>
                            <p className="text-xs text-muted-foreground leading-relaxed mb-2">{uc.desc}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {uc.tags.map(tag => (
                                <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                                  style={{ background: uc.color + "10", color: uc.color, border: `1px solid ${uc.color}20` }}>
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <ArrowRight
                      className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 transition-all duration-300"
                      style={{
                        color: activeCard === i ? uc.color : "hsl(var(--muted-foreground))",
                        transform: activeCard === i ? "rotate(90deg)" : "none",
                      }}
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { value: "24/7", label: "Autonomous operation" },
            { value: "< 2s", label: "Average response time" },
            { value: "90%", label: "Tier-1 auto-resolution" },
            { value: "∞", label: "Concurrent tasks" },
          ].map((stat) => (
            <div key={stat.label} className="text-center rounded-xl border border-border p-4 bg-card">
              <div className="text-2xl font-black mb-1" style={{ color: ACCENT, fontFamily: "'Spectral', serif" }}>
                {stat.value}
              </div>
              <div className="text-[11px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
