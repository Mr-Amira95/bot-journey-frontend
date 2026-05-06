import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import {
  Landmark, Building2, HeartPulse, ShoppingBag, Zap, Home,
  CheckCircle2, ArrowRight,
} from "lucide-react";

const ACCENT = "#E26B3D";
const NAVY = "#0F1B3D";

const industries = [
  {
    id: "gov",
    icon: Landmark,
    color: ACCENT,
    name: "Government & Public Sector",
    tagline: "Digital transformation that serves citizens",
    desc: "We help ministries and government entities unify data silos, build real-time KPI dashboards, and automate reporting across departments — aligned with Vision 2030 mandates.",
    capabilities: [
      "Cross-ministry data unification",
      "Executive performance dashboards",
      "Regulatory compliance reporting",
      "Citizen services analytics",
    ],
  },
  {
    id: "finance",
    icon: Building2,
    color: "#4f6ef7",
    name: "Banking & Financial Services",
    tagline: "Precision analytics for high-stakes decisions",
    desc: "From real-time P&L tracking to risk surveillance and Basel reporting, we deliver financial intelligence platforms that keep pace with market velocity.",
    capabilities: [
      "Regulatory & compliance reporting",
      "Risk & liquidity dashboards",
      "Real-time P&L monitoring",
      "Anti-fraud AI agents",
    ],
  },
  {
    id: "health",
    icon: HeartPulse,
    color: "#2d9a6b",
    name: "Healthcare",
    tagline: "Better outcomes through smarter data",
    desc: "We build patient flow systems, procurement analytics, and clinical KPI platforms that reduce operational waste and improve care quality across hospital networks.",
    capabilities: [
      "Patient flow optimization",
      "Bed & resource allocation",
      "Procurement cost analytics",
      "Clinical outcomes tracking",
    ],
  },
  {
    id: "retail",
    icon: ShoppingBag,
    color: "#e05c97",
    name: "Retail & FMCG",
    tagline: "Shelf to checkout, fully visible",
    desc: "Multi-location inventory intelligence, demand forecasting, and customer behavior analytics that help retailers stock smarter and sell more.",
    capabilities: [
      "Demand forecasting",
      "Store performance benchmarking",
      "Customer behavior analytics",
      "Supply chain visibility",
    ],
  },
  {
    id: "energy",
    icon: Zap,
    color: "#f59e0b",
    name: "Energy & Utilities",
    tagline: "Operational excellence at industrial scale",
    desc: "IoT-connected plant monitoring, predictive maintenance scheduling, and energy output optimization for O&G, utilities, and renewable energy companies.",
    capabilities: [
      "Plant performance monitoring",
      "Predictive maintenance AI",
      "Energy output KPIs",
      "Asset lifecycle analytics",
    ],
  },
  {
    id: "realestate",
    icon: Home,
    color: "#7c5cbf",
    name: "Real Estate & Development",
    tagline: "Portfolio intelligence for bold decisions",
    desc: "Market pricing intelligence, sales velocity tracking, and project milestone dashboards built for developers navigating Vision 2030 mega-projects and competitive markets.",
    capabilities: [
      "Portfolio performance tracking",
      "Market pricing intelligence",
      "Project milestone dashboards",
      "Sales velocity analytics",
    ],
  },
];

// ─── Aurora variant ────────────────────────────────────────────────────────────
function AuroraIndustryConsultancy() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="industry-consulting"
      className="py-24 overflow-hidden relative"
      style={{ background: "linear-gradient(180deg, #07051e 0%, #050415 100%)" }}
      data-testid="industry-consultancy-section"
    >
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: "linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium"
            style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            <Building2 className="w-3.5 h-3.5" />
            {t("industryConsult.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Spectral', serif" }}>
            {t("industryConsult.title")}
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto text-base leading-relaxed">{t("industryConsult.subtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08 + i * 0.07 }}
              className="group rounded-2xl border p-5 transition-all duration-300 cursor-default hover:scale-[1.02]"
              style={{
                background: "rgba(255,255,255,0.03)",
                borderColor: ind.color + "25",
                backdropFilter: "blur(10px)",
              }}
              data-testid={`card-industry-${ind.id}`}
            >
              {/* Icon + color bar */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: ind.color + "18", border: `1px solid ${ind.color}30` }}>
                  <ind.icon className="w-5 h-5" style={{ color: ind.color }} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white leading-tight">{ind.name}</div>
                  <div className="text-[11px] mt-0.5" style={{ color: ind.color }}>{ind.tagline}</div>
                </div>
              </div>

              <p className="text-xs text-white/35 leading-relaxed mb-4">{ind.desc}</p>

              {/* Capabilities */}
              <div className="space-y-1.5 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                {ind.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: ind.color + "90" }} />
                    <span className="text-[11px] text-white/40">{cap}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="text-white/30 text-sm mb-4">{t("industryConsult.cta")}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #a855f7, #06b6d4)" }}
          >
            {t("industryConsult.ctaBtn")} <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Standard (light/dark) variant ────────────────────────────────────────────
export function IndustryConsultancy() {
  const { style } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraIndustryConsultancy />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="industry-consulting"
      className="py-24 bg-muted/30 overflow-hidden"
      data-testid="industry-consultancy-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border"
            style={{ background: NAVY + "08", borderColor: NAVY + "25", color: NAVY }}>
            <Building2 className="w-3.5 h-3.5" />
            {t("industryConsult.badge")}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4"
            style={{ fontFamily: "'Spectral', serif" }}>
            {t("industryConsult.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
            {t("industryConsult.subtitle")}
          </p>
        </motion.div>

        {/* Industry grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08 + i * 0.07 }}
              className="group bg-card rounded-2xl border border-border p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] cursor-default"
              style={{ borderTop: `3px solid ${ind.color}` }}
              data-testid={`card-industry-${ind.id}`}
            >
              {/* Icon + header */}
              <div className="flex items-start gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: ind.color + "12", border: `1px solid ${ind.color}25` }}>
                  <ind.icon className="w-5 h-5" style={{ color: ind.color }} />
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm leading-tight">{ind.name}</div>
                  <div className="text-[11px] mt-0.5 font-medium" style={{ color: ind.color }}>{ind.tagline}</div>
                </div>
              </div>

              <p className="text-muted-foreground text-xs leading-relaxed mb-4">{ind.desc}</p>

              {/* Capability list */}
              <div className="space-y-1.5 pt-3 border-t border-border">
                {ind.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3 h-3 flex-shrink-0" style={{ color: ind.color }} />
                    <span className="text-[11px] text-muted-foreground">{cap}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-14 text-center"
        >
          <p className="text-muted-foreground text-sm mb-4">{t("industryConsult.cta")}</p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:shadow-lg"
            style={{ background: `linear-gradient(135deg, ${ACCENT}, ${NAVY})` }}
          >
            {t("industryConsult.ctaBtn")} <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
