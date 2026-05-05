import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import {
  Building2, Landmark, HeartPulse, Home, ShoppingBag, Zap,
  ArrowRight, TrendingUp, ChevronRight,
} from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from "recharts";

const projects = [
  {
    id: "gov",
    industry: "Government & Public Sector",
    location: "Riyadh, Saudi Arabia",
    title: "National Digital Transformation Platform",
    desc: "Unified data intelligence hub connecting 12+ ministries and government entities, enabling real-time KPI monitoring and cross-department performance reporting.",
    outcome: { value: "63%", label: "Faster reporting cycles" },
    features: ["Cross-department data unification", "Executive decision dashboards", "Real-time KPI monitoring"],
    icon: Landmark,
    color: "#E26B3D",
    accent: "#0F1B3D",
    chart: [{ m: "Q1", v: 58 }, { m: "Q2", v: 72 }, { m: "Q3", v: 81 }, { m: "Q4", v: 94 }],
    mockBg: "from-orange-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#E26B3D",
  },
  {
    id: "bank",
    industry: "Banking & Financial Services",
    location: "Riyadh, Saudi Arabia",
    title: "Enterprise Banking Intelligence Suite",
    desc: "Real-time financial analytics platform for a leading Saudi bank, powering regulatory reporting, risk management, and branch performance benchmarking.",
    outcome: { value: "3.2×", label: "Faster financial close" },
    features: ["Regulatory compliance reporting", "Real-time P&L tracking", "Risk & liquidity dashboards"],
    icon: Building2,
    color: "#0F1B3D",
    accent: "#E26B3D",
    chart: [{ m: "Q1", v: 62 }, { m: "Q2", v: 78 }, { m: "Q3", v: 85 }, { m: "Q4", v: 97 }],
    mockBg: "from-blue-950/60 via-slate-900/60 to-slate-950",
    mockAccent: "#3b82f6",
  },
  {
    id: "health",
    industry: "Healthcare",
    location: "Riyadh, Saudi Arabia",
    title: "Hospital Operations Intelligence",
    desc: "End-to-end hospital performance analytics covering patient flow, staff allocation, bed occupancy, and procurement — built for a major healthcare network.",
    outcome: { value: "28%", label: "Reduction in wait times" },
    features: ["Patient flow optimization", "Staff & resource allocation", "Procurement analytics"],
    icon: HeartPulse,
    color: "#2d9a6b",
    accent: "#0F1B3D",
    chart: [{ m: "Q1", v: 55 }, { m: "Q2", v: 67 }, { m: "Q3", v: 76 }, { m: "Q4", v: 88 }],
    mockBg: "from-emerald-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#2d9a6b",
  },
  {
    id: "realestate",
    industry: "Real Estate & Development",
    location: "Riyadh, Saudi Arabia",
    title: "Portfolio & Market Intelligence Platform",
    desc: "Comprehensive real estate analytics for a Vision 2030 mega-project developer, tracking sales velocity, market pricing, and project delivery milestones.",
    outcome: { value: "41%", label: "Faster sales decisions" },
    features: ["Portfolio performance tracking", "Market pricing intelligence", "Project milestone dashboards"],
    icon: Home,
    color: "#7c5cbf",
    accent: "#E26B3D",
    chart: [{ m: "Q1", v: 60 }, { m: "Q2", v: 70 }, { m: "Q3", v: 79 }, { m: "Q4", v: 91 }],
    mockBg: "from-purple-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#a855f7",
  },
  {
    id: "retail",
    industry: "Retail & FMCG",
    location: "Riyadh, Saudi Arabia",
    title: "Retail Performance & Supply Chain Hub",
    desc: "Multi-brand retail analytics covering 200+ store locations across the Kingdom, with real-time inventory, sales, and customer behavior intelligence.",
    outcome: { value: "19%", label: "Revenue uplift per store" },
    features: ["Store performance benchmarking", "Inventory demand forecasting", "Customer behavior analytics"],
    icon: ShoppingBag,
    color: "#E26B3D",
    accent: "#2d9a6b",
    chart: [{ m: "Q1", v: 65 }, { m: "Q2", v: 74 }, { m: "Q3", v: 82 }, { m: "Q4", v: 95 }],
    mockBg: "from-rose-900/30 via-slate-900/60 to-slate-950",
    mockAccent: "#f43f5e",
  },
  {
    id: "energy",
    industry: "Energy & Utilities",
    location: "Riyadh, Saudi Arabia",
    title: "Operations & Asset Intelligence Platform",
    desc: "Industrial IoT and operational analytics platform for a major energy company, unifying plant performance, maintenance scheduling, and energy output KPIs.",
    outcome: { value: "34%", label: "Reduction in downtime" },
    features: ["Plant performance monitoring", "Predictive maintenance", "Energy output optimization"],
    icon: Zap,
    color: "#0F1B3D",
    accent: "#E26B3D",
    chart: [{ m: "Q1", v: 52 }, { m: "Q2", v: 66 }, { m: "Q3", v: 80 }, { m: "Q4", v: 92 }],
    mockBg: "from-sky-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#06b6d4",
  },
];

function MockScreenshot({ color, accent, bg, chartData }: {
  color: string; accent: string; bg: string; chartData: { m: string; v: number }[];
}) {
  return (
    <div className="w-full aspect-[16/9] rounded-xl overflow-hidden relative" style={{ background: "#0c111d" }}>
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${bg}`} />

      {/* Browser chrome */}
      <div className="relative flex items-center gap-1.5 px-3 py-1.5 border-b" style={{ background: "rgba(255,255,255,0.03)", borderColor: color + "20" }}>
        <div className="w-2 h-2 rounded-full bg-red-500/60" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
        <div className="w-2 h-2 rounded-full bg-green-500/60" />
        <div className="flex-1 mx-2 h-3.5 rounded-full flex items-center px-2" style={{ background: "rgba(255,255,255,0.05)" }}>
          <span className="text-[8px] text-white/20">app.botjourney.ai</span>
        </div>
        {/* Dummy logo */}
        <div className="flex items-center gap-1 pe-1">
          <div className="w-3 h-3 rounded-sm flex items-center justify-center" style={{ background: color + "30" }}>
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
          </div>
          <div className="w-8 h-1.5 rounded-sm" style={{ background: "rgba(255,255,255,0.12)" }} />
        </div>
      </div>

      {/* App layout */}
      <div className="relative flex h-full">
        {/* Sidebar */}
        <div className="w-10 flex-shrink-0 border-e" style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex items-center justify-center py-1.5">
            <div className="w-4 h-4 rounded-sm" style={{ background: color + "40" }} />
          </div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="mx-1.5 mb-1 h-3 rounded-sm" style={{ background: i === 1 ? color + "30" : "rgba(255,255,255,0.04)" }} />
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-2 space-y-1.5 overflow-hidden">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-1">
            {[color, "#2d9a6b", accent].map((c, i) => (
              <div key={i} className="rounded p-1.5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${c}20` }}>
                <div className="h-1 w-6 rounded mb-1" style={{ background: "rgba(255,255,255,0.08)" }} />
                <div className="h-2.5 w-8 rounded" style={{ background: c + "70" }} />
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded p-1.5 overflow-hidden" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}15` }}>
            <div className="h-1 w-14 rounded mb-1.5" style={{ background: "rgba(255,255,255,0.06)" }} />
            <div className="flex items-end gap-0.5 h-8">
              {chartData.map((d, i) => (
                <div key={i} className="flex-1 rounded-t" style={{
                  height: `${d.v}%`,
                  background: i === chartData.length - 1 ? color : color + "50"
                }} />
              ))}
            </div>
          </div>

          {/* Table rows */}
          <div className="space-y-0.5">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex gap-1 items-center">
                <div className="flex-1 h-2 rounded" style={{ background: "rgba(255,255,255,0.05)" }} />
                <div className="w-6 h-2 rounded" style={{ background: "rgba(255,255,255,0.04)" }} />
                <div className="w-4 h-2 rounded" style={{ background: color + "30" }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay: "Screenshot coming soon" / white branding hint */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(2px)" }}>
        <div className="text-center px-4">
          <div className="text-white/60 text-xs font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
            [ Project Screenshot ]
          </div>
          <div className="text-white/30 text-[10px] mt-1">Client branding redacted</div>
        </div>
      </div>
    </div>
  );
}

function AuroraUseCases() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="use-cases" ref={ref} className="py-20 md:py-28 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #070522 0%, #050415 100%)" }} data-testid="use-cases-section">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle at 25% 50%, #a855f7 0%, transparent 40%), radial-gradient(circle at 75% 50%, #06b6d4 0%, transparent 40%)" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
            🇸🇦 Client Projects · Saudi Arabia
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Spectral', serif" }}>
            Real Impact. Real Projects.
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-base">
            Working with leading organizations across government, finance, healthcare, and more — all across the Kingdom.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08 }}
              className="group rounded-2xl overflow-hidden"
              style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.mockAccent}20`, backdropFilter: "blur(10px)" }}
              data-testid={`card-project-${p.id}`}
            >
              {/* Screenshot area */}
              <div className="p-3 pb-0">
                <MockScreenshot color={p.mockAccent} accent={p.accent} bg={p.mockBg} chartData={p.chart} />
              </div>

              {/* Card content */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{ background: p.mockAccent + "18", color: p.mockAccent, border: `1px solid ${p.mockAccent}25` }}>
                    <p.icon className="w-3 h-3" />
                    {p.industry}
                  </span>
                  <span className="text-[11px] text-white/30">{p.location}</span>
                </div>

                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{p.title}</h3>
                <p className="text-[12px] text-white/40 leading-relaxed mb-4 line-clamp-3">{p.desc}</p>

                <div className="flex items-end justify-between pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  <div>
                    <div className="text-2xl font-black" style={{ color: p.mockAccent, fontFamily: "'Spectral', serif" }}>{p.outcome.value}</div>
                    <div className="text-[11px] text-white/30">{p.outcome.label}</div>
                  </div>
                  <ul className="space-y-0.5 text-end">
                    {p.features.slice(0, 2).map((f) => (
                      <li key={f} className="text-[10px] text-white/30 flex items-center gap-1 justify-end">
                        <span>{f}</span>
                        <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: p.mockAccent + "60" }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function UseCases() {
  const { t } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraUseCases />;

  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="use-cases" ref={ref} className="py-20 md:py-28 bg-background overflow-hidden" data-testid="use-cases-section">
      <div className="container mx-auto px-4 md:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span>🇸🇦</span>
            Client Projects · Saudi Arabia
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
            Real Impact. Real Projects.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            Working with leading organizations across government, finance, healthcare, and more — all across the Kingdom.
          </p>
        </motion.div>

        {/* Project cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.08 + i * 0.08 }}
              className="group rounded-2xl border overflow-hidden hover:shadow-xl transition-shadow duration-300"
              style={{ borderColor: p.color + "30" }}
              data-testid={`card-project-${p.id}`}
            >
              {/* Screenshot mock */}
              <div className="p-3 bg-muted/30">
                <div className="w-full aspect-[16/9] rounded-xl overflow-hidden relative" style={{ background: "#0c111d" }}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${p.mockBg}`} />

                  {/* Browser chrome */}
                  <div className="relative flex items-center gap-1.5 px-3 py-1.5 border-b" style={{ background: "rgba(255,255,255,0.03)", borderColor: p.mockAccent + "20" }}>
                    <div className="w-2 h-2 rounded-full bg-red-500/60" />
                    <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                    <div className="w-2 h-2 rounded-full bg-green-500/60" />
                    <div className="flex-1 mx-2 h-3.5 rounded-full flex items-center px-2" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <span className="text-[8px] text-white/20">app.botjourney.ai</span>
                    </div>
                    <div className="flex items-center gap-1 pe-1">
                      <div className="w-3 h-3 rounded-sm" style={{ background: p.mockAccent + "30" }} />
                      <div className="w-8 h-1.5 rounded-sm" style={{ background: "rgba(255,255,255,0.10)" }} />
                    </div>
                  </div>

                  {/* App body */}
                  <div className="relative flex h-full overflow-hidden">
                    <div className="w-10 flex-shrink-0 border-e" style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" }}>
                      {[...Array(5)].map((_, j) => (
                        <div key={j} className="mx-1.5 mt-1.5 h-3 rounded-sm" style={{ background: j === 1 ? p.mockAccent + "30" : "rgba(255,255,255,0.04)" }} />
                      ))}
                    </div>
                    <div className="flex-1 p-2 space-y-1.5">
                      <div className="grid grid-cols-3 gap-1">
                        {[p.mockAccent, "#2d9a6b", "rgba(255,255,255,0.15)"].map((c, j) => (
                          <div key={j} className="rounded p-1.5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${c}20` }}>
                            <div className="h-1 w-5 rounded mb-1" style={{ background: "rgba(255,255,255,0.07)" }} />
                            <div className="h-2 w-7 rounded" style={{ background: c + "70" }} />
                          </div>
                        ))}
                      </div>
                      <div className="rounded p-1.5" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${p.mockAccent}15` }}>
                        <div className="flex items-end gap-0.5 h-10">
                          {p.chart.map((d, j) => (
                            <div key={j} className="flex-1 rounded-t" style={{ height: `${d.v}%`, background: j === p.chart.length - 1 ? p.mockAccent : p.mockAccent + "50" }} />
                          ))}
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        {[...Array(2)].map((_, j) => (
                          <div key={j} className="flex gap-1">
                            <div className="flex-1 h-2 rounded" style={{ background: "rgba(255,255,255,0.05)" }} />
                            <div className="w-5 h-2 rounded" style={{ background: p.mockAccent + "30" }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(3px)" }}>
                    <div className="text-center">
                      <div className="text-white/60 text-xs font-medium" style={{ fontFamily: "'DM Mono', monospace" }}>
                        [ Project Screenshot ]
                      </div>
                      <div className="text-white/30 text-[10px] mt-1">Client branding redacted</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{ background: p.color + "15", color: p.color, border: `1px solid ${p.color}25` }}
                  >
                    <p.icon className="w-3 h-3" />
                    {p.industry}
                  </span>
                  <span className="text-[11px] text-muted-foreground">{p.location}</span>
                </div>

                <h3 className="font-bold text-foreground mb-2 leading-snug">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{p.desc}</p>

                <div className="flex items-end justify-between pt-4 border-t border-border">
                  <div>
                    <div className="text-2xl font-black" style={{ color: p.color, fontFamily: "'Spectral', serif" }}>
                      {p.outcome.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{p.outcome.label}</div>
                  </div>
                  <ul className="space-y-1 text-end">
                    {p.features.slice(0, 2).map((f) => (
                      <li key={f} className="text-[11px] text-muted-foreground flex items-center gap-1.5 justify-end">
                        <span>{f}</span>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color + "70" }} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-sm">
            Client identities are kept confidential.{" "}
            <button className="text-primary hover:underline font-medium">
              Request a reference call →
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
