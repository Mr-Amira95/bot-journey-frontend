import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { Database, Zap, BarChart2, MessageSquare } from "lucide-react";

const steps = [
  { key: "connect", icon: Database, num: "01", corporate: "#0F1B3D", aurora: "#a855f7" },
  { key: "transform", icon: Zap, num: "02", corporate: "#E26B3D", aurora: "#06b6d4" },
  { key: "visualize", icon: BarChart2, num: "03", corporate: "#22c55e", aurora: "#34d399" },
  { key: "ask", icon: MessageSquare, num: "04", corporate: "#a855f7", aurora: "#ec4899" },
];

const stepDescs = [
  "Connect your databases, CRMs, and ERPs in minutes using pre-built connectors for every major platform.",
  "Raw data processed at massive scale via Databricks — our certified partner platform for Unity Catalog, Delta Lake, and SQL Warehouses.",
  "Generate beautiful, custom dashboards instantly tailored to your team's exact workflow and needs.",
  "Ask questions in plain language and get instant, accurate answers with charts and actionable insight.",
];

function AuroraHowItWorks() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="how-it-works" ref={ref} className="py-24 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #050415 0%, #070522 100%)" }} data-testid="how-it-works-section">
      {/* Diagonal accent line */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <motion.div className="absolute top-0 left-1/3 w-px h-full" style={{ background: "linear-gradient(180deg, transparent, #a855f7, transparent)" }}
          animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity }} />
        <motion.div className="absolute top-0 left-2/3 w-px h-full" style={{ background: "linear-gradient(180deg, transparent, #06b6d4, transparent)" }}
          animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 4, repeat: Infinity, delay: 2 }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            Simple 4-step process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("pipeline.title")}
          </h2>
        </motion.div>

        {/* Steps — large numbered layout */}
        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.01, x: i % 2 === 0 ? 8 : -8 }}
              className="group relative rounded-2xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${step.aurora}25`, backdropFilter: "blur(12px)" }}
              data-testid={`step-${step.key}`}
            >
              {/* Hover fill */}
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(${i % 2 === 0 ? "135deg" : "225deg"}, ${step.aurora}10, transparent)` }} />

              {/* Left accent bar */}
              <motion.div className="absolute left-0 top-0 w-1 h-full rounded-l-2xl"
                style={{ background: `linear-gradient(180deg, ${step.aurora}, ${steps[(i + 1) % steps.length].aurora})` }}
                initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }} />

              <div className="relative p-6 sm:p-8 flex items-center gap-6 sm:gap-10">
                {/* Giant number */}
                <div className="flex-shrink-0 text-6xl sm:text-8xl font-black leading-none select-none"
                  style={{ color: step.aurora + "20", fontVariantNumeric: "tabular-nums", WebkitTextStroke: `1px ${step.aurora}40` }}>
                  {step.num}
                </div>

                {/* Icon */}
                <motion.div whileHover={{ rotate: 15, scale: 1.1 }} transition={{ type: "spring", stiffness: 400 }}
                  className="flex-shrink-0 w-14 h-14 rounded-2xl hidden sm:flex items-center justify-center"
                  style={{ background: `${step.aurora}15`, border: `1px solid ${step.aurora}30`, boxShadow: `0 0 20px ${step.aurora}20` }}>
                  <step.icon className="w-7 h-7" style={{ color: step.aurora }} />
                </motion.div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">{t(`pipeline.steps.${step.key}`)}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{stepDescs[i]}</p>
                </div>

                {/* Connector arrow */}
                {i < steps.length - 1 && (
                  <motion.div className="flex-shrink-0 hidden lg:flex items-center justify-center w-10 h-10 rounded-full"
                    style={{ border: `1px solid ${step.aurora}30`, color: step.aurora }}
                    animate={{ x: [0, 4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0L6.59 1.41 12.17 7H0v2h12.17l-5.58 5.59L8 16l8-8z" /></svg>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-16 max-w-4xl mx-auto rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(6,182,212,0.08))", border: "1px solid rgba(168,85,247,0.2)" }}>
          <div>
            <div className="text-2xl font-black text-white">Rapid implementation</div>
            <div className="text-white/50 text-sm mt-1">From data connection to live dashboard, fast</div>
          </div>
          <motion.button whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }} whileTap={{ scale: 0.97 }}
            className="px-8 py-3 rounded-xl text-white font-semibold text-sm flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }} data-testid="btn-get-started">
            Get Started →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  const { style, chartColors } = useStyle();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraHowItWorks />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const colors = ["#4472CA", "#E26B3D", "#2d9a6b", "#7c5cbf"];

  return (
    <section id="how-it-works" ref={ref} className="py-24 bg-muted/30 overflow-hidden" data-testid="how-it-works-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">Simple 4-step process</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">{t("pipeline.title")}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 relative">
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-px bg-border z-0">
            <div className="relative h-full overflow-visible">
              <motion.div className="absolute inset-0" style={{ background: `linear-gradient(90deg, #0F1B3D, #E26B3D, #2d9a6b, #7c5cbf)` }}
                initial={{ scaleX: 0, transformOrigin: "left" }} animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 1.5, delay: 0.5 }} />
            </div>
          </div>
          {steps.map((step, i) => (
            <motion.div key={step.key} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }} className="relative z-10 flex flex-col items-center text-center px-4">
              <div className="w-6 h-6 rounded-full bg-background border-2 border-border flex items-center justify-center text-xs font-bold text-muted-foreground mb-4">{i + 1}</div>
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ background: colors[i] + "18", boxShadow: `0 0 20px ${colors[i]}30`, border: `1px solid ${colors[i]}30` }}>
                <step.icon className="w-7 h-7" style={{ color: colors[i] }} />
              </motion.div>
              <h3 className="font-bold text-lg text-foreground mb-3">{t(`pipeline.steps.${step.key}`)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{stepDescs[i]}</p>
              {i < steps.length - 1 && <div className="lg:hidden mt-6 w-px h-8 bg-gradient-to-b from-border to-transparent" />}
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.9 }} className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 rounded-2xl px-8 py-6 bg-background shadow-lg border border-border">
            <div className="text-center sm:text-start"><div className="text-2xl font-black text-foreground">Rapid implementation</div><div className="text-muted-foreground text-sm mt-1">From data connection to live dashboard, fast</div></div>
            <div className="w-px h-12 bg-border hidden sm:block" />
            <motion.button whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(226,107,61,0.4)" }} whileTap={{ scale: 0.97 }} className="px-6 py-3 text-white font-semibold rounded-xl text-sm bg-[#E26B3D] shadow-lg shadow-[#E26B3D]/20" data-testid="btn-get-started">Get Started</motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
