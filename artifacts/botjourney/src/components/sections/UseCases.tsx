import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { Settings, DollarSign, Users, Headphones, ArrowRight } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";

const caseData = {
  ops: { color: "#E26B3D", auroraColor: "#a855f7", icon: Settings, stat: { value: "42%", label: "Reduction in downtime" }, metrics: ["Supply chain visibility", "Predictive alerts", "SLA tracking"], chart: [{ m: "Jan", v: 58 }, { m: "Feb", v: 65 }, { m: "Mar", v: 72 }, { m: "Apr", v: 68 }, { m: "May", v: 79 }, { m: "Jun", v: 87 }] },
  finance: { color: "#0F1B3D", auroraColor: "#06b6d4", icon: DollarSign, stat: { value: "3.2x", label: "Faster close cycle" }, metrics: ["Real-time P&L", "Cash flow modeling", "Forecast vs actual"], chart: [{ m: "Jan", v: 62 }, { m: "Feb", v: 71 }, { m: "Mar", v: 68 }, { m: "Apr", v: 82 }, { m: "May", v: 88 }, { m: "Jun", v: 95 }] },
  hr: { color: "#22c55e", auroraColor: "#34d399", icon: Users, stat: { value: "28%", label: "Improved retention" }, metrics: ["Retention analytics", "Performance scoring", "Hiring pipeline"], chart: [{ m: "Jan", v: 55 }, { m: "Feb", v: 60 }, { m: "Mar", v: 63 }, { m: "Apr", v: 72 }, { m: "May", v: 76 }, { m: "Jun", v: 83 }] },
  cx: { color: "#a855f7", auroraColor: "#ec4899", icon: Headphones, stat: { value: "91%", label: "CSAT improvement" }, metrics: ["Support ticket trends", "Product usage data", "NPS tracking"], chart: [{ m: "Jan", v: 70 }, { m: "Feb", v: 75 }, { m: "Mar", v: 80 }, { m: "Apr", v: 77 }, { m: "May", v: 85 }, { m: "Jun", v: 92 }] },
};
type CaseKey = keyof typeof caseData;

const radarData = [
  { axis: "Performance", ops: 87, finance: 92, hr: 78, cx: 84 },
  { axis: "Adoption", ops: 72, finance: 85, hr: 90, cx: 88 },
  { axis: "ROI", ops: 91, finance: 76, hr: 65, cx: 82 },
  { axis: "Speed", ops: 95, finance: 68, hr: 74, cx: 79 },
  { axis: "Accuracy", ops: 88, finance: 94, hr: 82, cx: 86 },
];

function AuroraUseCases() {
  const { t } = useLanguage();
  const [active, setActive] = useState<CaseKey>("ops");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const cases = Object.entries(caseData) as [CaseKey, typeof caseData[CaseKey]][];
  const activeCase = caseData[active];

  const glassStyle = (color: string) => ({
    background: `rgba(${color === "#a855f7" ? "168,85,247" : color === "#06b6d4" ? "6,182,212" : color === "#34d399" ? "52,211,153" : "236,72,153"},0.06)`,
    border: `1px solid ${color}25`,
    backdropFilter: "blur(12px)",
  });

  return (
    <section id="use-cases" ref={ref} className="py-24 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #070522 0%, #050415 100%)" }} data-testid="use-cases-section">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle at 25% 50%, #a855f7 0%, transparent 40%), radial-gradient(circle at 75% 50%, #06b6d4 0%, transparent 40%)" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            Use Cases
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("useCases.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Selector tabs — left column */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-4 flex flex-row lg:flex-col gap-3">
            {cases.map(([key, c]) => (
              <motion.button key={key} onClick={() => setActive(key)} data-testid={`card-usecase-${key}`}
                className="flex items-center gap-3 p-4 rounded-2xl transition-all text-start"
                style={active === key
                  ? { ...glassStyle(c.auroraColor), borderColor: c.auroraColor + "50", boxShadow: `0 0 30px ${c.auroraColor}20` }
                  : { background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }
                }
                whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: active === key ? c.auroraColor + "20" : "rgba(255,255,255,0.05)" }}>
                  <c.icon className="w-5 h-5" style={{ color: active === key ? c.auroraColor : "rgba(255,255,255,0.3)" }} />
                </div>
                <div className="hidden sm:block lg:block">
                  <div className="text-sm font-semibold" style={{ color: active === key ? "white" : "rgba(255,255,255,0.4)" }}>{t(`useCases.${key}.title`)}</div>
                  <div className="text-xs mt-0.5" style={{ color: active === key ? c.auroraColor : "rgba(255,255,255,0.2)" }}>{c.stat.value} {c.stat.label}</div>
                </div>
                {active === key && <motion.div className="ms-auto w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.auroraColor }} layoutId="dot" />}
              </motion.button>
            ))}
          </motion.div>

          {/* Detail panel */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
                className="rounded-2xl overflow-hidden h-full" style={{ ...glassStyle(activeCase.auroraColor), borderColor: activeCase.auroraColor + "30" }}>
                {/* Header */}
                <div className="p-6 border-b" style={{ borderColor: activeCase.auroraColor + "20", background: `${activeCase.auroraColor}08` }}>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: activeCase.auroraColor + "20", border: `1px solid ${activeCase.auroraColor}30` }}>
                      <activeCase.icon className="w-7 h-7" style={{ color: activeCase.auroraColor }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{t(`useCases.${active}.title`)}</h3>
                      <p className="text-white/50 text-sm mt-1">{t(`useCases.${active}.desc`)}</p>
                    </div>
                    <div className="text-end">
                      <div className="text-3xl font-black" style={{ color: activeCase.auroraColor }}>{activeCase.stat.value}</div>
                      <div className="text-xs text-white/40">{activeCase.stat.label}</div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Chart */}
                  <div>
                    <div className="text-xs text-white/40 mb-3 font-medium uppercase tracking-wider">6-Month Performance</div>
                    <ResponsiveContainer width="100%" height={140}>
                      <BarChart data={activeCase.chart}>
                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: "rgba(255,255,255,0.3)" }} />
                        <YAxis hide />
                        <Tooltip contentStyle={{ background: "#0f0a24", border: `1px solid ${activeCase.auroraColor}40`, borderRadius: "8px", color: "white", fontSize: 11 }} />
                        <Bar dataKey="v" fill={activeCase.auroraColor} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  {/* Metrics list */}
                  <div>
                    <div className="text-xs text-white/40 mb-3 font-medium uppercase tracking-wider">Key Capabilities</div>
                    <div className="space-y-3">
                      {activeCase.metrics.map((m, i) => (
                        <motion.div key={m} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-3 p-3 rounded-xl" style={{ background: `${activeCase.auroraColor}10`, border: `1px solid ${activeCase.auroraColor}20` }}>
                          <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: activeCase.auroraColor + "25" }}>
                            <activeCase.icon className="w-3 h-3" style={{ color: activeCase.auroraColor }} />
                          </div>
                          <span className="text-sm text-white/70">{m}</span>
                          <ArrowRight className="w-3 h-3 ms-auto opacity-30" style={{ color: activeCase.auroraColor }} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function UseCases() {
  const { t } = useLanguage();
  const { style, chartColors } = useStyle();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraUseCases />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const cases = Object.entries(caseData) as [CaseKey, typeof caseData[CaseKey]][];

  return (
    <section id="use-cases" ref={ref} className="py-24 bg-background overflow-hidden" data-testid="use-cases-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">Use Cases</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">{t("useCases.title")}</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map(([key, c], i) => (
            <motion.div key={key} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }} className="group relative rounded-2xl border p-6 overflow-hidden" style={{ borderColor: c.color + "40" }} data-testid={`card-usecase-${key}`}>
              <motion.div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `linear-gradient(135deg, ${c.color}20 0%, ${c.color}08 100%)` }} />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: c.color + "20", border: `1px solid ${c.color}30` }}>
                  <c.icon className="w-6 h-6" style={{ color: c.color }} />
                </div>
                <h3 className="font-bold text-lg text-foreground mb-2">{t(`useCases.${key}.title`)}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{t(`useCases.${key}.desc`)}</p>
                <ul className="space-y-1.5 mb-5">{c.metrics.map((m) => (<li key={m} className="flex items-center gap-2 text-xs text-muted-foreground"><div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.color }} />{m}</li>))}</ul>
                <div className="pt-4 border-t border-border"><div className="text-2xl font-black" style={{ color: c.color }}>{c.stat.value}</div><div className="text-xs text-muted-foreground">{c.stat.label}</div></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
