import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { Rocket, Palette, BrainCircuit, CheckCircle2, ArrowUpRight } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const features = [
  {
    key: "fast",
    icon: Rocket,
    corporateColor: "#E26B3D",
    auroraColor: "#a855f7",
    statValue: 3,
    statSuffix: "×",
    statPrefix: "",
    statLabel: "Faster than traditional implementations",
    bullets: ["Pre-built Databricks connectors", "Zero-code dashboard templates", "Dedicated onboarding team"],
  },
  {
    key: "custom",
    icon: Palette,
    corporateColor: "#0F1B3D",
    auroraColor: "#06b6d4",
    statValue: 100,
    statSuffix: "%",
    statLabel: "Custom branded experience",
    bullets: ["Pixel-perfect brand matching", "White-label options available", "Mobile-first responsive layouts"],
  },
  {
    key: "insights",
    icon: BrainCircuit,
    corporateColor: "#a855f7",
    auroraColor: "#ec4899",
    statValue: 10,
    statSuffix: "x",
    statLabel: "Faster decision-making",
    bullets: ["Natural language queries", "Automated anomaly detection", "Proactive insight alerts"],
  },
];

function AuroraWhyBotJourney() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #050415 0%, #07051e 100%)" }} data-testid="why-section">
      {/* Background glow orbs */}
      <motion.div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full blur-[120px] opacity-10"
        style={{ background: "#a855f7" }} animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute top-1/2 right-0 -translate-y-1/2 w-80 h-80 rounded-full blur-[100px] opacity-8"
        style={{ background: "#06b6d4" }} animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("why.title")}
          </h2>
        </motion.div>

        {/* Full-width horizontal cards */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative rounded-3xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${f.auroraColor}20`, backdropFilter: "blur(16px)" }}
              data-testid={`card-why-${f.key}`}
            >
              {/* Animated border glow on hover */}
              <motion.div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ boxShadow: `inset 0 0 0 1px ${f.auroraColor}40, 0 0 40px ${f.auroraColor}10` }} />

              {/* Top accent */}
              <motion.div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${f.auroraColor}60, transparent)` }}
                initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}} transition={{ delay: 0.4 + i * 0.15, duration: 1 }} />

              <div className="p-8 flex flex-col sm:flex-row items-start sm:items-center gap-8">
                {/* Left: Giant stat */}
                <div className="flex-shrink-0 text-center sm:text-start w-36">
                  <div className="text-5xl lg:text-6xl font-black leading-none mb-1" style={{ color: f.auroraColor }}>
                    {f.statPrefix}<AnimatedCounter to={f.statValue} duration={1.5} formatter={(v) => Math.round(v).toString()} />{f.statSuffix}
                  </div>
                  <div className="text-xs text-white/40 leading-snug">{f.statLabel}</div>
                </div>

                {/* Divider */}
                <div className="w-full sm:w-px h-px sm:h-16 flex-shrink-0" style={{ background: f.auroraColor + "25" }} />

                {/* Center: Icon + title + desc */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div whileHover={{ rotate: 15, scale: 1.15 }} transition={{ type: "spring", stiffness: 400 }}
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{ background: f.auroraColor + "18", border: `1px solid ${f.auroraColor}25` }}>
                      <f.icon className="w-5 h-5" style={{ color: f.auroraColor }} />
                    </motion.div>
                    <h3 className="font-bold text-xl text-white">{t(`why.${f.key}.title`)}</h3>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed">{t(`why.${f.key}.desc`)}</p>
                </div>

                {/* Right: Bullet list */}
                <div className="flex-shrink-0 space-y-2 hidden lg:block">
                  {f.bullets.map((b, bi) => (
                    <motion.div key={b} initial={{ opacity: 0, x: 10 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 + i * 0.15 + bi * 0.08 }}
                      className="flex items-center gap-2 text-sm text-white/50">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: f.auroraColor }} />
                      {b}
                    </motion.div>
                  ))}
                </div>

                {/* Arrow */}
                <motion.div whileHover={{ x: 4, y: -4 }} className="flex-shrink-0 hidden sm:flex opacity-20 group-hover:opacity-60 transition-opacity" style={{ color: f.auroraColor }}>
                  <ArrowUpRight className="w-6 h-6" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-8">
          {["SOC 2 Certified", "GDPR Compliant", "99.9% Uptime SLA", "Enterprise Support"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-white/30 text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-400" />{badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function WhyBotJourney() {
  const { t } = useLanguage();
  const { style, chartColors } = useStyle();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraWhyBotJourney />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-background overflow-hidden" data-testid="why-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">Why Choose Us</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">{t("why.title")}</h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.key} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 + i * 0.15 }}
              whileHover={{ y: -6 }} className="group rounded-2xl border p-8 transition-all duration-300" style={{ borderColor: f.corporateColor + "30" }} data-testid={`card-why-${f.key}`}>
              <motion.div whileHover={{ rotate: 15, scale: 1.15 }} transition={{ type: "spring", stiffness: 400 }}
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: f.corporateColor + "18", border: `1px solid ${f.corporateColor}25`, boxShadow: `0 0 20px ${f.corporateColor}25` }}>
                <f.icon className="w-7 h-7" style={{ color: f.corporateColor }} />
              </motion.div>
              <div className="mb-4">
                <div className="text-4xl font-black" style={{ color: f.corporateColor }}>
                  {f.statPrefix}<AnimatedCounter to={f.statValue} duration={1.5} formatter={(v) => Math.round(v).toString()} />{f.statSuffix}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{f.statLabel}</div>
              </div>
              <h3 className="font-bold text-xl text-foreground mb-3">{t(`why.${f.key}.title`)}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{t(`why.${f.key}.desc`)}</p>
              <ul className="space-y-2">
                {f.bullets.map((b) => (<li key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground"><CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: f.corporateColor }} />{b}</li>))}
              </ul>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8">
          {["SOC 2 Certified", "GDPR Compliant", "99.9% Uptime SLA", "Enterprise Support"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-muted-foreground text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-500" />{badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
