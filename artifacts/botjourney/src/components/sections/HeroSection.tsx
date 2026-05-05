import { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap, Database, MessageSquare, ChevronRight } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, Tooltip } from "recharts";

const trendData = [
  { v: 40 }, { v: 55 }, { v: 45 }, { v: 70 }, { v: 60 }, { v: 85 }, { v: 75 }, { v: 95 }, { v: 88 }, { v: 100 },
];

const miniData = [
  { v: 40 }, { v: 55 }, { v: 45 }, { v: 70 }, { v: 60 }, { v: 85 }, { v: 75 }, { v: 95 },
];

function DashboardPreview({ isAurora }: { isAurora: boolean }) {
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";
  const accentColor2 = isAurora ? "#06b6d4" : "#0F1B3D";

  return (
    <motion.div
      initial={{ opacity: 0, x: 40, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full"
    >
      {/* Glow behind card */}
      <div className="absolute inset-0 rounded-3xl blur-2xl opacity-20 scale-95"
        style={{ background: isAurora ? "linear-gradient(135deg, #a855f7, #06b6d4)" : `linear-gradient(135deg, #E26B3D, #0F1B3D)` }} />

      <div
        className="relative rounded-2xl overflow-hidden border shadow-2xl"
        style={{
          background: isAurora ? "rgba(5,4,21,0.9)" : "hsl(var(--card))",
          borderColor: isAurora ? "rgba(168,85,247,0.25)" : "hsl(var(--border))",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* App top bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b"
          style={{ borderColor: isAurora ? "rgba(168,85,247,0.15)" : "hsl(var(--border))" }}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
          </div>
          <div className="flex-1 mx-2 h-5 rounded-full flex items-center px-2 text-[10px]"
            style={{ background: isAurora ? "rgba(255,255,255,0.05)" : "hsl(var(--muted))", color: isAurora ? "rgba(255,255,255,0.3)" : "hsl(var(--muted-foreground))" }}>
            app.botjourney.ai/dashboard
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ background: accentColor + "20", color: accentColor }}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accentColor }} />
            Live
          </div>
        </div>

        {/* App body */}
        <div className="p-4 space-y-3">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Revenue", value: "+23%", color: accentColor },
              { label: "Efficiency", value: "94.2%", color: "#2d9a6b" },
              { label: "Data Sources", value: "47", color: accentColor2 },
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="rounded-xl p-2.5"
                style={{ background: isAurora ? "rgba(255,255,255,0.04)" : "hsl(var(--muted))", border: `1px solid ${kpi.color}20` }}
              >
                <div className="text-[10px] mb-1" style={{ color: isAurora ? "rgba(255,255,255,0.4)" : "hsl(var(--muted-foreground))" }}>
                  {kpi.label}
                </div>
                <div className="text-sm font-black" style={{ color: kpi.color }}>
                  {kpi.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-xl p-3" style={{ background: isAurora ? "rgba(255,255,255,0.03)" : "hsl(var(--muted))" }}>
            <div className="text-[10px] mb-2 font-medium" style={{ color: isAurora ? "rgba(255,255,255,0.4)" : "hsl(var(--muted-foreground))" }}>
              Revenue Trend — Q2 2025
            </div>
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="previewGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={accentColor} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={accentColor} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    contentStyle={{ background: isAurora ? "#0f0824" : "hsl(var(--card))", border: `1px solid ${accentColor}30`, borderRadius: "6px", fontSize: 10 }}
                    itemStyle={{ color: accentColor }}
                    cursor={false}
                  />
                  <Area type="monotone" dataKey="v" stroke={accentColor} strokeWidth={2} fill="url(#previewGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Chat bubble */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="rounded-xl p-3 space-y-2"
            style={{ background: isAurora ? "rgba(168,85,247,0.08)" : "hsl(var(--muted))", border: `1px solid ${accentColor}20` }}
          >
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0" style={{ background: accentColor + "25" }}>
                <MessageSquare className="w-3 h-3" style={{ color: accentColor }} />
              </div>
              <div className="flex-1 text-[10px] font-medium" style={{ color: isAurora ? "rgba(255,255,255,0.5)" : "hsl(var(--muted-foreground))" }}>
                What's driving Q2 revenue growth?
              </div>
            </div>
            <div className="ms-7 rounded-lg p-2 text-[10px] leading-relaxed"
              style={{ background: accentColor + "12", color: isAurora ? "rgba(255,255,255,0.7)" : "hsl(var(--foreground))" }}>
              <span style={{ color: accentColor, fontWeight: 600 }}>↑ 18.4% MoM</span> — Driven by 3 new enterprise accounts onboarded in May. Ops efficiency gains contributed <span style={{ color: "#2d9a6b", fontWeight: 600 }}>+$210K</span> in cost savings.
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-3 -start-4 px-3 py-2 rounded-xl border shadow-lg hidden sm:flex items-center gap-2 text-xs font-semibold"
        style={{
          background: isAurora ? "rgba(5,4,21,0.95)" : "hsl(var(--card))",
          borderColor: isAurora ? "rgba(52,211,153,0.3)" : "#2d9a6b40",
          color: "#2d9a6b",
          backdropFilter: "blur(12px)",
        }}
      >
        <span className="w-2 h-2 rounded-full bg-[#2d9a6b] animate-pulse" />
        Databricks Connected
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -top-3 -end-4 px-3 py-2 rounded-xl border shadow-lg hidden sm:flex items-center gap-2 text-xs font-semibold"
        style={{
          background: isAurora ? "rgba(5,4,21,0.95)" : "hsl(var(--card))",
          borderColor: `${accentColor}40`,
          color: accentColor,
          backdropFilter: "blur(12px)",
        }}
      >
        <TrendingUp className="w-3.5 h-3.5" />
        12,847 Active Users
      </motion.div>
    </motion.div>
  );
}

function AuroraHero() {
  const { t } = useLanguage();

  return (
    <section
      id="platform"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
      style={{ background: "linear-gradient(135deg, #050415 0%, #0a051f 60%, #040d1a 100%)" }}
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute top-[-30%] left-[-20%] w-[80%] h-[80%] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 65%)" }}
          animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 65%)" }}
          animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }} />
        <motion.div className="absolute top-[50%] left-[40%] w-[40%] h-[40%] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #ec4899 0%, transparent 65%)" }}
          animate={{ x: [0, 20, 0], y: [0, -40, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 6 }} />
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #a855f7 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {[...Array(3)].map((_, i) => (
          <motion.div key={i} className="absolute left-0 right-0 h-px opacity-10"
            style={{ background: "linear-gradient(90deg, transparent, #a855f7, #06b6d4, transparent)" }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear", delay: i * 2.5 }} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t("hero.badge") || "Powered by AI & Databricks"}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-6"
              style={{
                background: "linear-gradient(135deg, #ffffff 0%, #e9d5ff 40%, #7dd3fc 80%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontFamily: "'Spectral', serif",
              }}
            >
              {t("hero.headline")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="text-base sm:text-lg text-white/50 max-w-lg leading-relaxed mb-8"
            >
              {t("hero.subheadline")}
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-6 mb-10"
            >
              {[
                { label: t("hero.kpi.revenue"), value: 23, suffix: "%", prefix: "+", color: "#a855f7" },
                { label: t("hero.kpi.opsEfficiency"), value: 94.2, suffix: "%", color: "#34d399", fmt: (v: number) => v.toFixed(1) },
                { label: "Integrations", value: 47, color: "#06b6d4" },
              ].map((s, i) => (
                <div key={s.label} className="text-center sm:text-start">
                  <div className="text-2xl font-black text-white">
                    {s.prefix || ""}<AnimatedCounter to={s.value} duration={1.5 + i * 0.3} formatter={s.fmt} delay={0.8} />{s.suffix || ""}
                  </div>
                  <div className="text-xs text-white/40 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(168,85,247,0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="relative flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base overflow-hidden"
                style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}
                data-testid="btn-book-demo-hero"
              >
                <motion.div className="absolute inset-0 bg-white/10" initial={{ x: "-100%" }} whileHover={{ x: "100%" }} transition={{ duration: 0.5 }} />
                <span className="relative z-10">{t("hero.bookDemo")}</span>
                <ArrowRight className="w-4 h-4 relative z-10" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: "rgba(168,85,247,0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-white/70 font-semibold text-base transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}
                data-testid="btn-see-how-hero"
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
                  <Play className="w-3 h-3 fill-current ms-0.5" />
                </div>
                {t("hero.seeHowItWorks")}
              </motion.button>
            </motion.div>
          </div>

          {/* Right: dashboard preview */}
          <div className="relative lg:mt-0 mt-4">
            <DashboardPreview isAurora={true} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeroSection() {
  const { style } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraHero />;

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.10] dark:opacity-[0.15]"
          style={{ background: "radial-gradient(circle, #E26B3D 0%, transparent 70%)" }}
          animate={{ x: [0, 20, 0], y: [0, -15, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full opacity-[0.08] dark:opacity-[0.12]"
          style={{ background: "radial-gradient(circle, #0F1B3D 0%, transparent 70%)" }}
          animate={{ x: [0, -15, 0], y: [0, 15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05]"
          style={{ backgroundImage: "linear-gradient(#E26B3D 1px, transparent 1px), linear-gradient(90deg, #E26B3D 1px, transparent 1px)", backgroundSize: "48px 48px" }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-28 pb-16 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Copy */}
          <div>
            {/* Trust badges row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-wrap gap-2 mb-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold border"
                style={{ background: "rgba(255,54,33,0.08)", borderColor: "rgba(255,54,33,0.3)", color: "#FF3621" }}>
                <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                Official Databricks Partner
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border"
                style={{ background: "hsl(var(--primary) / 0.08)", borderColor: "hsl(var(--primary) / 0.2)", color: "hsl(var(--primary))" }}>
                <span>🇸🇦</span>
                Trusted in Saudi Arabia
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-foreground mb-6"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              {t("hero.headline").split(" ").map((word, i, arr) => (
                <motion.span
                  key={i}
                  className="inline-block me-3"
                  style={{
                    color: (i === 1 || word === "Data" || word === "بياناتك") ? "#E26B3D"
                      : (i === arr.length - 1 || word === "Intelligence" || word === "الذكاء") ? "#0F1B3D"
                      : undefined,
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }}
                >
                  {word}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8"
            >
              {t("hero.subheadline")}
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-x-8 gap-y-4 mb-10 pb-10 border-b border-border"
            >
              {[
                { label: "Revenue Growth", value: 23, prefix: "+", suffix: "%", color: "#E26B3D" },
                { label: "Avg. Efficiency", value: 94.2, suffix: "%", color: "#2d9a6b", fmt: (v: number) => v.toFixed(1) },
                { label: "Data Integrations", value: 47, color: "#0F1B3D" },
              ].map((s, i) => (
                <div key={s.label}>
                  <div className="text-2xl sm:text-3xl font-black" style={{ color: s.color, fontFamily: "'Spectral', serif" }}>
                    {s.prefix || ""}
                    <AnimatedCounter to={s.value} duration={1.5 + i * 0.3} formatter={s.fmt} delay={0.9} />
                    {s.suffix || ""}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(226,107,61,0.45)" }}
                whileTap={{ scale: 0.97 }}
                className="relative flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base overflow-hidden"
                style={{ background: "#E26B3D", boxShadow: "0 4px 20px rgba(226,107,61,0.25)" }}
                data-testid="btn-book-demo-hero"
              >
                <motion.div className="absolute inset-0 bg-white/15" initial={{ x: "-100%" }} whileHover={{ x: "100%" }} transition={{ duration: 0.45 }} />
                <span className="relative z-10">{t("hero.bookDemo")}</span>
                <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: "hsl(var(--muted))" }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl text-foreground font-semibold text-base border border-border transition-colors"
                data-testid="btn-see-how-hero"
              >
                <div className="w-7 h-7 rounded-full border border-border flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ms-0.5" />
                </div>
                {t("hero.seeHowItWorks")}
              </motion.button>
            </motion.div>

            {/* Integration logos row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="text-xs text-muted-foreground">Integrated with</span>
              {["Databricks", "Salesforce", "SAP", "Power BI", "Oracle"].map((name) => (
                <span key={name} className="px-2.5 py-1 rounded-lg border border-border bg-muted/40 text-[11px] font-medium text-muted-foreground">
                  {name}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Dashboard preview */}
          <div className="w-full max-w-lg mx-auto lg:mx-0">
            <DashboardPreview isAurora={false} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[11px] text-muted-foreground tracking-wider uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>
          scroll
        </span>
        <motion.div
          className="w-px h-8 bg-gradient-to-b from-primary to-transparent rounded-full"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
