import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Rocket, Palette, BrainCircuit, CheckCircle2 } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const features = [
  {
    key: "fast",
    icon: Rocket,
    color: "#fd7112",
    bg: "bg-[#fd7112]/10",
    border: "border-[#fd7112]/20",
    statValue: 2,
    statSuffix: " wks",
    statPrefix: "<",
    statLabel: "Average deployment time",
    bullets: [
      "Pre-built Databricks connectors",
      "Zero-code dashboard templates",
      "Dedicated onboarding team",
    ],
  },
  {
    key: "custom",
    icon: Palette,
    color: "#1474aa",
    bg: "bg-[#1474aa]/10",
    border: "border-[#1474aa]/20",
    statValue: 100,
    statSuffix: "%",
    statLabel: "Custom branded experience",
    bullets: [
      "Pixel-perfect design matching your brand",
      "White-label options available",
      "Mobile-first responsive layouts",
    ],
  },
  {
    key: "insights",
    icon: BrainCircuit,
    color: "#a855f7",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    statValue: 10,
    statSuffix: "x",
    statLabel: "Faster decision-making",
    bullets: [
      "Natural language queries",
      "Automated anomaly detection",
      "Proactive insight alerts",
    ],
  },
];

export function WhyBotJourney() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-24 bg-background overflow-hidden"
      data-testid="why-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">
            {t("why.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.key}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className={`group rounded-2xl border ${f.border} p-8 bg-background hover:shadow-xl transition-all duration-300`}
              data-testid={`card-why-${f.key}`}
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 15, scale: 1.15 }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-6`}
                style={{ boxShadow: `0 0 20px ${f.color}25` }}
              >
                <f.icon className="w-7 h-7" style={{ color: f.color }} />
              </motion.div>

              {/* Stat */}
              <div className="mb-4">
                <div className="text-4xl font-black" style={{ color: f.color }}>
                  {f.statPrefix}
                  <AnimatedCounter
                    to={f.statValue}
                    duration={1.5}
                    formatter={(v) => Math.round(v).toString()}
                  />
                  {f.statSuffix}
                </div>
                <div className="text-sm text-muted-foreground mt-1">{f.statLabel}</div>
              </div>

              <h3 className="font-bold text-xl text-foreground mb-3">
                {t(`why.${f.key}.title`)}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {t(`why.${f.key}.desc`)}
              </p>

              {/* Bullet list */}
              <ul className="space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: f.color }} />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Trust badges row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8"
        >
          {["SOC 2 Certified", "GDPR Compliant", "99.9% Uptime SLA", "Enterprise Support"].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-muted-foreground text-sm">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
