import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Settings, DollarSign, Users, Headphones } from "lucide-react";

const cases = [
  {
    key: "ops",
    icon: Settings,
    color: "#fd7112",
    gradient: "from-[#fd7112]/20 to-[#fd7112]/5",
    border: "border-[#fd7112]/30",
    metrics: ["Supply chain visibility", "Predictive alerts", "SLA tracking"],
    stat: { value: "42%", label: "Reduction in downtime" },
  },
  {
    key: "finance",
    icon: DollarSign,
    color: "#1474aa",
    gradient: "from-[#1474aa]/20 to-[#1474aa]/5",
    border: "border-[#1474aa]/30",
    metrics: ["Real-time P&L", "Cash flow modeling", "Forecast vs actual"],
    stat: { value: "3.2x", label: "Faster close cycle" },
  },
  {
    key: "hr",
    icon: Users,
    color: "#22c55e",
    gradient: "from-green-500/20 to-green-500/5",
    border: "border-green-500/30",
    metrics: ["Retention analytics", "Performance scoring", "Hiring pipeline"],
    stat: { value: "28%", label: "Improved retention" },
  },
  {
    key: "cx",
    icon: Headphones,
    color: "#a855f7",
    gradient: "from-purple-500/20 to-purple-500/5",
    border: "border-purple-500/30",
    metrics: ["Support ticket trends", "Product usage data", "NPS tracking"],
    stat: { value: "91%", label: "CSAT improvement" },
  },
];

export function UseCases() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="use-cases"
      ref={ref}
      className="py-24 bg-background overflow-hidden"
      data-testid="use-cases-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Use Cases
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">
            {t("useCases.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.key}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`group relative rounded-2xl border ${c.border} p-6 cursor-pointer overflow-hidden bg-background transition-all duration-300`}
              data-testid={`card-usecase-${c.key}`}
            >
              {/* Hover gradient bg */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${c.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative z-10">
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: c.color + "20" }}
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <c.icon className="w-6 h-6" style={{ color: c.color }} />
                </motion.div>

                <h3 className="font-bold text-lg text-foreground mb-2">
                  {t(`useCases.${c.key}.title`)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                  {t(`useCases.${c.key}.desc`)}
                </p>

                {/* Metrics list */}
                <ul className="space-y-1.5 mb-5">
                  {c.metrics.map((m) => (
                    <li key={m} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                      {m}
                    </li>
                  ))}
                </ul>

                {/* Stat callout */}
                <div className="pt-4 border-t border-border">
                  <div className="text-2xl font-black" style={{ color: c.color }}>
                    {c.stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{c.stat.label}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
