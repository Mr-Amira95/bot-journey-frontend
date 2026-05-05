import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area
} from "recharts";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

const revenueData = [
  { month: "Jan", revenue: 1840000, target: 1700000 },
  { month: "Feb", revenue: 2100000, target: 1900000 },
  { month: "Mar", revenue: 1980000, target: 2000000 },
  { month: "Apr", revenue: 2350000, target: 2100000 },
  { month: "May", revenue: 2640000, target: 2300000 },
  { month: "Jun", revenue: 2890000, target: 2500000 },
];

const deptData = [
  { name: "Operations", score: 87 },
  { name: "Finance", score: 92 },
  { name: "HR", score: 78 },
  { name: "CX", score: 84 },
  { name: "IT", score: 90 },
];

const pieData = [
  { name: "Databricks", value: 42 },
  { name: "CRM", value: 28 },
  { name: "ERP", value: 18 },
  { name: "External APIs", value: 12 },
];

const hrData = [
  { month: "Jan", hires: 12, attrition: 4 },
  { month: "Feb", hires: 18, attrition: 6 },
  { month: "Mar", hires: 15, attrition: 3 },
  { month: "Apr", hires: 22, attrition: 7 },
  { month: "May", hires: 19, attrition: 5 },
  { month: "Jun", hires: 25, attrition: 4 },
];

const tabs = ["overview", "finance", "operations", "hr"] as const;
type Tab = typeof tabs[number];

const kpisByTab: Record<Tab, { label: string; value: number; suffix?: string; prefix?: string; colorKey: "brand1" | "brand2" | "green" | "purple" }[]> = {
  overview: [
    { label: "Total Revenue", value: 2890000, prefix: "$", colorKey: "brand1" },
    { label: "Active Users", value: 12847, colorKey: "brand2" },
    { label: "Efficiency", value: 91, suffix: "%", colorKey: "green" },
    { label: "Data Sources", value: 47, colorKey: "purple" },
  ],
  finance: [
    { label: "Net Revenue", value: 2890000, prefix: "$", colorKey: "brand1" },
    { label: "Target", value: 2500000, prefix: "$", colorKey: "brand2" },
    { label: "Margin", value: 68, suffix: "%", colorKey: "green" },
    { label: "Burn Rate", value: 340000, prefix: "$", colorKey: "purple" },
  ],
  operations: [
    { label: "Avg Score", value: 86, suffix: "%", colorKey: "brand1" },
    { label: "Incidents", value: 3, colorKey: "purple" },
    { label: "Uptime", value: 99.7, suffix: "%", colorKey: "green" },
    { label: "SLA Met", value: 94, suffix: "%", colorKey: "brand2" },
  ],
  hr: [
    { label: "Total Hires", value: 111, colorKey: "brand2" },
    { label: "Attrition", value: 29, colorKey: "purple" },
    { label: "Retention", value: 91, suffix: "%", colorKey: "green" },
    { label: "Headcount", value: 847, colorKey: "brand1" },
  ],
};

function AuroraDashboard() {
  const { t } = useLanguage();
  const { chartColors } = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const COLORS = [chartColors.brand1, chartColors.brand2, chartColors.green, chartColors.purple];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => tabs[(tabs.indexOf(prev) + 1) % tabs.length]);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const glassStyle = {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(168,85,247,0.15)",
    backdropFilter: "blur(16px)",
  };

  return (
    <section id="platform" ref={ref} className="py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, #050415 0%, #07051e 100%)" }} data-testid="dashboard-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(6,182,212,0.12)", border: "1px solid rgba(6,182,212,0.25)", color: "#67e8f9" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#06b6d4" }} />Live Dashboard
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("dashboard.title")}
          </h2>
        </motion.div>

        {/* Bento Dashboard Grid */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, delay: 0.2 }}>
          {/* Tab pills */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} data-testid={`tab-${tab}`}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap flex-shrink-0"
                style={activeTab === tab
                  ? { background: "linear-gradient(135deg, #a855f7, #06b6d4)", color: "white", boxShadow: "0 0 20px rgba(168,85,247,0.4)" }
                  : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }
                }>
                {t(`dashboard.tabs.${tab}`)}
              </button>
            ))}
            <div className="ms-auto flex items-center gap-1.5 text-xs text-white/30">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />Real-time
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
              className="grid grid-cols-12 gap-4 auto-rows-auto">

              {/* KPI tiles — 3 cols each on large */}
              {kpisByTab[activeTab].map((kpi, i) => (
                <motion.div key={kpi.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
                  className="col-span-6 sm:col-span-3 rounded-2xl p-5"
                  style={{ ...glassStyle, boxShadow: `0 0 30px ${chartColors[kpi.colorKey]}10` }}>
                  <div className="text-xs text-white/40 mb-2">{kpi.label}</div>
                  <div className="text-2xl font-black" style={{ color: chartColors[kpi.colorKey] }}>
                    {kpi.prefix}
                    <AnimatedCounter to={kpi.value} formatter={(v) => {
                      if (kpi.value >= 1000000) return (v / 1000000).toFixed(1) + "M";
                      if (kpi.value >= 1000) return Math.round(v / 1000) + "K";
                      if (kpi.suffix === "%" && kpi.value < 100) return v.toFixed(1);
                      return Math.round(v).toLocaleString();
                    }} duration={1.2} />
                    {kpi.suffix}
                  </div>
                  <div className="mt-3 h-1 rounded-full" style={{ background: chartColors[kpi.colorKey] + "20" }}>
                    <motion.div className="h-full rounded-full" style={{ background: chartColors[kpi.colorKey] }}
                      initial={{ width: "0%" }} animate={{ width: `${50 + i * 12}%` }} transition={{ delay: 0.3, duration: 1 }} />
                  </div>
                </motion.div>
              ))}

              {/* Main chart — 8 cols */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                className="col-span-12 lg:col-span-8 rounded-2xl p-6" style={glassStyle}>
                <div className="text-sm font-semibold text-white/70 mb-4">
                  {activeTab === "overview" || activeTab === "finance" ? "Revenue vs Target" : activeTab === "operations" ? "Department Performance" : "Hiring & Attrition"}
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  {activeTab === "operations" ? (
                    <BarChart data={deptData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <Tooltip contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "white" }} />
                      <Bar dataKey="score" fill={chartColors.brand1} radius={[6, 6, 0, 0]} />
                    </BarChart>
                  ) : activeTab === "hr" ? (
                    <BarChart data={hrData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <YAxis tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <Tooltip contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "white" }} />
                      <Bar dataKey="hires" fill={chartColors.brand2} radius={[4, 4, 0, 0]} />
                      <Bar dataKey="attrition" fill={chartColors.purple} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  ) : (
                    <AreaChart data={revenueData}>
                      <defs>
                        <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chartColors.brand1} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={chartColors.brand1} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="grad2" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={chartColors.brand2} stopOpacity={0.2} />
                          <stop offset="95%" stopColor={chartColors.brand2} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <YAxis tickFormatter={(v) => "$" + (v / 1000000).toFixed(1) + "M"} tick={{ fontSize: 11, fill: "rgba(255,255,255,0.3)" }} />
                      <Tooltip formatter={(value: number) => ["$" + (value / 1000000).toFixed(2) + "M"]} contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "white" }} />
                      <Area type="monotone" dataKey="revenue" stroke={chartColors.brand1} strokeWidth={2.5} fill="url(#grad1)" dot={{ fill: chartColors.brand1, r: 4 }} />
                      <Area type="monotone" dataKey="target" stroke={chartColors.brand2} strokeWidth={2} strokeDasharray="6 3" fill="url(#grad2)" dot={false} />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </motion.div>

              {/* Pie chart — 4 cols */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                className="col-span-12 lg:col-span-4 rounded-2xl p-6" style={glassStyle}>
                <div className="text-sm font-semibold text-white/70 mb-4">Data Sources</div>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                      {pieData.map((_, index) => (<Cell key={index} fill={COLORS[index % COLORS.length]} />))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#0f0a24", border: "1px solid rgba(168,85,247,0.3)", borderRadius: "8px", color: "white" }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {pieData.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-1.5 text-xs text-white/40">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                      <span className="truncate">{d.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function DashboardSection() {
  const { style, chartColors } = useStyle();
  const { t } = useLanguage();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraDashboard />;

  const COLORS = ["#E26B3D", "#0F1B3D", "#2d9a6b", "#7c5cbf"];
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => tabs[(tabs.indexOf(prev) + 1) % tabs.length]);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="platform" ref={ref} className="py-24 bg-muted/30 overflow-hidden" data-testid="dashboard-section">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#0F1B3D]/10 border border-[#0F1B3D]/20 text-[#0F1B3D] dark:bg-[#E26B3D]/10 dark:border-[#E26B3D]/20 dark:text-[#E26B3D] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-[#0F1B3D] dark:bg-[#E26B3D] rounded-full animate-pulse" />Live Dashboard
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4">{t("dashboard.title")}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="rounded-2xl border border-border bg-background shadow-2xl overflow-hidden">
          <div className="bg-muted/50 border-b border-border px-4 py-3 flex items-center gap-3">
            <div className="flex gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400" /><div className="w-3 h-3 rounded-full bg-yellow-400" /><div className="w-3 h-3 rounded-full bg-green-400" /></div>
            <div className="flex-1 flex items-center justify-center gap-1 text-xs text-muted-foreground"><span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />BotJourney Analytics — Live</div>
            <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold border" style={{ background: "rgba(255,54,33,0.08)", borderColor: "rgba(255,54,33,0.25)", color: "#FF3621" }}>
              <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Powered by Databricks
            </div>
          </div>
          <div className="flex items-center gap-1 px-4 pt-4 pb-2 border-b border-border overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} data-testid={`tab-${tab}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap flex-shrink-0 ${activeTab === tab ? "bg-primary text-white shadow-sm shadow-primary/30" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}>
                {t(`dashboard.tabs.${tab}`)}
              </button>
            ))}
            <div className="ms-auto"><span className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground"><span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />Real-time</span></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border">
            {kpisByTab[activeTab].map((kpi, i) => (
              <AnimatePresence key={`${activeTab}-${i}`} mode="wait">
                <motion.div key={`${activeTab}-${kpi.label}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ delay: i * 0.05 }} className="bg-background p-4">
                  <div className="text-xs text-muted-foreground mb-1">{kpi.label}</div>
                  <div className="text-xl sm:text-2xl font-bold" style={{ color: chartColors[kpi.colorKey] }}>
                    {kpi.prefix}<AnimatedCounter to={kpi.value} formatter={(v) => { if (kpi.value >= 1000000) return (v / 1000000).toFixed(1) + "M"; if (kpi.value >= 1000) return Math.round(v / 1000) + "K"; if (kpi.suffix === "%" && kpi.value < 100) return v.toFixed(1); return Math.round(v).toLocaleString(); }} duration={1.2} />{kpi.suffix}
                  </div>
                </motion.div>
              </AnimatePresence>
            ))}
          </div>
          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-muted/30 rounded-xl p-4">
                  <div className="text-sm font-semibold mb-4 text-foreground">{activeTab === "overview" || activeTab === "finance" ? "Revenue vs Target" : activeTab === "operations" ? "Department Performance" : "Hiring & Attrition"}</div>
                  <ResponsiveContainer width="100%" height={180}>
                    {activeTab === "operations" ? (<BarChart data={deptData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} /><Bar dataKey="score" fill="#E26B3D" radius={[4, 4, 0, 0]} /></BarChart>)
                      : activeTab === "hr" ? (<BarChart data={hrData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} /><Bar dataKey="hires" fill="#0F1B3D" radius={[4, 4, 0, 0]} /><Bar dataKey="attrition" fill="#ef4444" radius={[4, 4, 0, 0]} /></BarChart>)
                      : (<LineChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" /><XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><YAxis tickFormatter={(v) => "$" + (v / 1000000).toFixed(1) + "M"} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} /><Tooltip formatter={(value: number) => ["$" + (value / 1000000).toFixed(2) + "M"]} contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} /><Line type="monotone" dataKey="revenue" stroke="#E26B3D" strokeWidth={2.5} dot={{ fill: "#E26B3D", r: 4 }} /><Line type="monotone" dataKey="target" stroke="#0F1B3D" strokeWidth={2} strokeDasharray="5 5" dot={false} /></LineChart>)}
                  </ResponsiveContainer>
                </div>
                <div className="bg-muted/30 rounded-xl p-4">
                  <div className="text-sm font-semibold mb-4 text-foreground">Data Source Distribution</div>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">{pieData.map((_, index) => (<Cell key={index} fill={COLORS[index % COLORS.length]} />))}</Pie><Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} /><Legend iconType="circle" iconSize={8} formatter={(value) => <span style={{ fontSize: 11, color: "hsl(var(--muted-foreground))" }}>{value}</span>} /></PieChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
