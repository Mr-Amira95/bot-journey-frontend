import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useStyle } from "@/context/StyleContext";
import { CheckCircle2, Shield, Zap, Database, BarChart3, BrainCircuit } from "lucide-react";

const DB_RED = "#FF3621";

const capabilities = [
  { icon: Database, label: "Unity Catalog", desc: "Unified governance across all your data and AI assets" },
  { icon: Zap, label: "Databricks SQL", desc: "Sub-second query performance on petabyte-scale data" },
  { icon: BrainCircuit, label: "MLflow & AI", desc: "End-to-end ML lifecycle management built in" },
  { icon: BarChart3, label: "Delta Lake", desc: "ACID transactions and time-travel on your data lake" },
  { icon: Shield, label: "Data Security", desc: "Enterprise-grade encryption, RBAC, and audit logging" },
  { icon: CheckCircle2, label: "99.99% SLA", desc: "Guaranteed uptime backed by Databricks infrastructure" },
];

export function DatabricksPartner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { style } = useStyle();
  const isAurora = style === "aurora";

  const sectionBg = isAurora
    ? "linear-gradient(135deg, #0d0520 0%, #1a0810 60%, #0a0520 100%)"
    : "linear-gradient(135deg, #0a0e1a 0%, #150608 60%, #0a0e1a 100%)";

  return (
    <section
      ref={ref}
      data-testid="databricks-partner-section"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: sectionBg }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full blur-[120px] opacity-15"
          style={{ background: DB_RED }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,54,33,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,54,33,0.5) 1px, transparent 1px)", backgroundSize: "64px 64px" }} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8">

        {/* Top: Partner announcement */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20 mb-16">

          {/* Left: Badge + headline */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 max-w-xl"
          >
            {/* Official partner pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-bold tracking-wide border"
              style={{ background: "rgba(255,54,33,0.12)", borderColor: "rgba(255,54,33,0.35)", color: DB_RED }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              Official Databricks Partner
            </div>

            {/* "Databricks" wordmark */}
            <div className="mb-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-4xl sm:text-5xl font-black text-white leading-tight mb-2"
                style={{ fontFamily: "'Spectral', serif" }}
              >
                Built on
                <span style={{ color: DB_RED }}> Databricks.</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="text-lg font-semibold text-white/70"
              >
                Certified Partner — Data Intelligence Platform
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="text-white/50 text-base leading-relaxed mb-8"
            >
              As a certified Databricks partner, BotJourney leverages the full power of the Databricks Data Intelligence Platform — giving your team enterprise-grade data processing, AI, and governance with zero infrastructure overhead.
            </motion.p>

            {/* Partner tier badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="flex flex-wrap gap-3"
            >
              {[
                { label: "Select Partner", icon: "🏅" },
                { label: "Certified Engineers", icon: "🎓" },
                { label: "MENA Region", icon: "🌍" },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold border"
                  style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
                >
                  <span>{badge.icon}</span>
                  {badge.label}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 gap-4 w-full max-w-sm"
          >
            {[
              { value: "10×", label: "Faster data processing", color: DB_RED },
              { value: "99.9%", label: "Platform uptime SLA", color: "#34d399" },
              { value: "47+", label: "Native Databricks connectors", color: "#60a5fa" },
              { value: "< 2s", label: "Avg. query response time", color: "#c084fc" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                className="rounded-2xl p-5 border"
                style={{ background: "rgba(255,255,255,0.03)", borderColor: `${stat.color}20` }}
              >
                <div className="text-3xl font-black mb-1" style={{ color: stat.color, fontFamily: "'Spectral', serif" }}>
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 leading-snug">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom: Capability grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <div className="text-sm text-white/30 font-medium uppercase tracking-widest" style={{ fontFamily: "'DM Mono', monospace" }}>
              Databricks capabilities we bring to your organization
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.6 }}
                whileHover={{ y: -4, borderColor: `${DB_RED}40` }}
                className="group flex items-start gap-4 rounded-2xl p-5 border transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.07)" }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: "rgba(255,54,33,0.12)", border: "1px solid rgba(255,54,33,0.2)" }}>
                  <cap.icon className="w-5 h-5" style={{ color: DB_RED }} />
                </div>
                <div>
                  <div className="font-bold text-white text-sm mb-1">{cap.label}</div>
                  <div className="text-xs text-white/40 leading-relaxed">{cap.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Divider line with Databricks wordmark */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex items-center gap-4"
        >
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,54,33,0.4), transparent)" }} />
          <div className="text-xs font-bold tracking-widest uppercase flex items-center gap-2" style={{ color: "rgba(255,54,33,0.6)", fontFamily: "'DM Mono', monospace" }}>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            Databricks Partner
          </div>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,54,33,0.4), transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
