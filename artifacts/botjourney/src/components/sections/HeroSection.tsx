import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap, Database } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, AreaChart, Area } from "recharts";

const miniData = [
  { v: 40 }, { v: 55 }, { v: 45 }, { v: 70 }, { v: 60 }, { v: 85 }, { v: 75 }, { v: 95 },
];
const miniBarData = [{ v: 60 }, { v: 80 }, { v: 45 }, { v: 90 }, { v: 70 }];

function FloatingWidget({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute bg-background/80 backdrop-blur-md border border-border/60 rounded-xl shadow-xl p-3 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function AuroraHero() {
  const { t } = useLanguage();
  const { chartColors } = useStyle();
  return (
    <section
      id="platform"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
      style={{ background: "linear-gradient(135deg, #050415 0%, #0a051f 60%, #040d1a 100%)" }}
    >
      {/* Aurora background */}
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
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #a855f7 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Scan lines */}
        {[...Array(3)].map((_, i) => (
          <motion.div key={i} className="absolute left-0 right-0 h-px opacity-10"
            style={{ background: "linear-gradient(90deg, transparent, #a855f7, #06b6d4, transparent)" }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "linear", delay: i * 2.5 }} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-32">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-4 auto-rows-auto">

          {/* Main headline tile — spans 7 cols */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-7 rounded-3xl p-8 md:p-12 flex flex-col justify-between"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(168,85,247,0.2)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 0 80px rgba(168,85,247,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Powered by AI & Databricks
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.9 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6"
                style={{
                  background: "linear-gradient(135deg, #ffffff 0%, #e9d5ff 30%, #7dd3fc 70%, #ffffff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {t("hero.headline")}
              </motion.h1>

              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                className="text-lg text-white/50 max-w-lg leading-relaxed mb-8">
                {t("hero.subheadline")}
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(168,85,247,0.6)" }}
                whileTap={{ scale: 0.97 }}
                className="relative flex items-center justify-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base overflow-hidden"
                style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}
                data-testid="btn-book-demo-hero"
              >
                <motion.div className="absolute inset-0 bg-white/10"
                  initial={{ x: "-100%" }} whileHover={{ x: "100%" }} transition={{ duration: 0.5 }} />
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
          </motion.div>

          {/* KPI tiles — right column */}
          <div className="col-span-12 lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: t("hero.kpi.revenue"), value: 2.4, fmt: (v: number) => "$" + v.toFixed(1) + "M", color: "#a855f7", icon: TrendingUp, change: "+23%" },
              { label: t("hero.kpi.activeUsers"), value: 12847, fmt: (v: number) => Math.round(v).toLocaleString(), color: "#06b6d4", icon: Users, change: "+8%" },
              { label: t("hero.kpi.opsEfficiency"), value: 94.2, fmt: (v: number) => v.toFixed(1) + "%", color: "#34d399", icon: Zap, change: "+5%" },
              { label: t("hero.kpi.dataSources"), value: 47, fmt: (v: number) => Math.round(v).toString(), color: "#ec4899", icon: Database, change: "+12" },
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.04, y: -4 }}
                className="rounded-2xl p-5 flex flex-col justify-between cursor-default"
                style={{
                  background: `rgba(${i === 0 ? "168,85,247" : i === 1 ? "6,182,212" : i === 2 ? "52,211,153" : "236,72,153"},0.08)`,
                  border: `1px solid ${kpi.color}30`,
                  backdropFilter: "blur(12px)",
                  boxShadow: `0 8px 32px ${kpi.color}12`,
                  minHeight: "130px",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: kpi.color + "20" }}>
                    <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: kpi.color + "20", color: kpi.color }}>
                    {kpi.change}
                  </span>
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-1">{kpi.label}</div>
                  <div className="text-2xl font-black text-white">
                    <AnimatedCounter to={kpi.value} duration={2 + i * 0.3} formatter={kpi.fmt} delay={0.5 + i * 0.1} />
                  </div>
                </div>
                <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: kpi.color + "20" }}>
                  <motion.div className="h-full rounded-full" style={{ background: kpi.color }}
                    initial={{ width: "0%" }} animate={{ width: `${60 + i * 10}%` }}
                    transition={{ delay: 1 + i * 0.2, duration: 1.2, ease: "easeOut" }} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom bar — live chart tile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="col-span-12 rounded-2xl p-5 flex items-center gap-6"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(168,85,247,0.15)",
              backdropFilter: "blur(12px)",
            }}
          >
            <div className="flex-shrink-0">
              <div className="text-xs text-white/40 mb-1">Revenue Trend (Q2)</div>
              <div className="text-2xl font-black text-white">$2.89M <span className="text-sm text-green-400 font-medium">↑ 18.4%</span></div>
            </div>
            <div className="flex-1 h-12 min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={miniData}>
                  <defs>
                    <linearGradient id="auroraGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="v" stroke="#a855f7" strokeWidth={2} fill="url(#auroraGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
              {[{ label: "Databricks", color: "#a855f7" }, { label: "Connected", color: "#06b6d4" }, { label: "Live AI", color: "#34d399" }].map((s) => (
                <div key={s.label} className="flex items-center gap-1.5 text-xs text-white/40">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: s.color }} />
                  {s.label}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export function HeroSection() {
  const { style, chartColors } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraHero />;

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} id="platform"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      data-testid="hero-section">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.12] dark:opacity-[0.18]"
          style={{ background: "radial-gradient(circle, #E26B3D 0%, transparent 70%)" }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.12] dark:opacity-[0.18]"
          style={{ background: "radial-gradient(circle, #0F1B3D 0%, transparent 70%)" }}
          animate={{ x: [0, -20, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{ backgroundImage: "linear-gradient(#E26B3D 1px, transparent 1px), linear-gradient(90deg, #E26B3D 1px, transparent 1px)", backgroundSize: "50px 50px" }} />
      </div>

      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        <FloatingWidget className="top-[22%] left-[5%] lg:left-[8%] w-48" delay={0.8}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.revenue")}</div>
          <div className="text-xl font-bold text-foreground">$<AnimatedCounter to={2.4} duration={2} formatter={(v) => v.toFixed(1) + "M"} /></div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs font-semibold text-green-500">+23%</span>
            <div className="h-8 w-20 ms-auto"><ResponsiveContainer width="100%" height="100%"><LineChart data={miniData}><Line type="monotone" dataKey="v" stroke="#22c55e" strokeWidth={1.5} dot={false} /></LineChart></ResponsiveContainer></div>
          </div>
        </FloatingWidget>
        <FloatingWidget className="bottom-[28%] left-[6%] lg:left-[10%] w-44" delay={1.0}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.activeUsers")}</div>
          <div className="text-xl font-bold" style={{ color: "#0F1B3D" }}><AnimatedCounter to={12847} duration={2.5} /></div>
          <div className="flex gap-0.5 mt-2">{miniBarData.map((d, i) => (<motion.div key={i} className="flex-1 rounded-sm" style={{ height: `${d.v * 0.3}px`, background: "#0F1B3D99" }} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }} />))}</div>
        </FloatingWidget>
        <FloatingWidget className="top-[18%] right-[5%] lg:right-[8%] w-44" delay={1.2}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.opsEfficiency")}</div>
          <div className="text-xl font-bold" style={{ color: "#E26B3D" }}><AnimatedCounter to={94.2} duration={2} formatter={(v) => v.toFixed(1) + "%"} /></div>
          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden"><motion.div className="h-full rounded-full" style={{ background: "#E26B3D" }} initial={{ width: "0%" }} animate={{ width: "94.2%" }} transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }} /></div>
        </FloatingWidget>
        <FloatingWidget className="bottom-[25%] right-[5%] lg:right-[9%] w-48" delay={1.4}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.dataSources")}</div>
          <div className="text-xl font-bold text-foreground"><AnimatedCounter to={47} duration={1.8} /> <span className="text-sm font-normal text-muted-foreground">connected</span></div>
          <div className="flex items-center gap-1 mt-2">{["Databricks", "CRM", "ERP"].map((s) => (<span key={s} className="text-[10px] px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{s}</span>))}</div>
        </FloatingWidget>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />Powered by Databricks
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35 }} className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-foreground mb-6">
          {t("hero.headline").split(" ").map((word, i) => (
            <motion.span key={i} className="inline-block me-3" style={{ color: word === "Data" || word === "بياناتك" ? "#E26B3D" : word === "Instant" || word === "فورية" ? "#0F1B3D" : undefined }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.07, duration: 0.6 }}>{word}</motion.span>
          ))}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }} className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">{t("hero.subheadline")}</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(226,107,61,0.5)" }} whileTap={{ scale: 0.97 }} className="relative px-8 py-4 bg-[#E26B3D] text-white font-semibold rounded-xl text-base shadow-lg shadow-[#E26B3D]/30 overflow-hidden group" data-testid="btn-book-demo-hero">
            <span className="relative z-10 flex items-center gap-2">{t("hero.bookDemo")}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
            <motion.div className="absolute inset-0 bg-white/20" initial={{ x: "-100%" }} whileHover={{ x: "100%" }} transition={{ duration: 0.5 }} />
          </motion.button>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex items-center gap-3 px-8 py-4 border border-border rounded-xl text-foreground font-semibold text-base hover:bg-muted/50 transition-colors" data-testid="btn-see-how-hero">
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center"><Play className="w-3 h-3 fill-current ms-0.5" /></div>
            {t("hero.seeHowItWorks")}
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 2 }}>
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <motion.div className="w-0.5 h-8 bg-gradient-to-b from-primary to-transparent" animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
    </section>
  );
}
