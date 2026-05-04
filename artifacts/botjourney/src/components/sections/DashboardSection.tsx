import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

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

const COLORS = ["#fd7112", "#1474aa", "#22c55e", "#a855f7"];

const tabs = ["overview", "finance", "operations", "hr"] as const;
type Tab = typeof tabs[number];

const kpisByTab: Record<Tab, { label: string; value: number; suffix?: string; prefix?: string; color: string }[]> = {
  overview: [
    { label: "Total Revenue", value: 2890000, prefix: "$", color: "#fd7112" },
    { label: "Active Users", value: 12847, color: "#1474aa" },
    { label: "Efficiency", value: 91, suffix: "%", color: "#22c55e" },
    { label: "Data Sources", value: 47, color: "#a855f7" },
  ],
  finance: [
    { label: "Net Revenue", value: 2890000, prefix: "$", color: "#fd7112" },
    { label: "Target", value: 2500000, prefix: "$", color: "#1474aa" },
    { label: "Margin", value: 68, suffix: "%", color: "#22c55e" },
    { label: "Burn Rate", value: 340000, prefix: "$", color: "#f59e0b" },
  ],
  operations: [
    { label: "Avg Score", value: 86, suffix: "%", color: "#fd7112" },
    { label: "Incidents", value: 3, color: "#ef4444" },
    { label: "Uptime", value: 99.7, suffix: "%", color: "#22c55e" },
    { label: "SLA Met", value: 94, suffix: "%", color: "#1474aa" },
  ],
  hr: [
    { label: "Total Hires", value: 111, color: "#1474aa" },
    { label: "Attrition", value: 29, color: "#ef4444" },
    { label: "Retention", value: 91, suffix: "%", color: "#22c55e" },
    { label: "Headcount", value: 847, color: "#fd7112" },
  ],
};

const formatValue = (val: number, prefix?: string, suffix?: string) => {
  let str = "";
  if (prefix) str += prefix;
  if (val >= 1000000) str += (val / 1000000).toFixed(1) + "M";
  else if (val >= 1000) str += (val / 1000).toFixed(0) + "K";
  else if (val < 100 && suffix === "%") str += val.toFixed(1);
  else str += val.toLocaleString();
  if (suffix) str += suffix;
  return str;
};

export function DashboardSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => {
        const idx = tabs.indexOf(prev);
        return tabs[(idx + 1) % tabs.length];
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="platform"
      ref={ref}
      className="py-24 bg-muted/30 dark:bg-card/30 overflow-hidden"
      data-testid="dashboard-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#1474aa]/10 border border-[#1474aa]/20 text-[#1474aa] rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-[#1474aa] rounded-full animate-pulse" />
            Live Dashboard
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-4">
            {t("dashboard.title")}
          </h2>
        </motion.div>

        {/* Dashboard Chrome */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl border border-border bg-background shadow-2xl overflow-hidden"
        >
          {/* Top Bar */}
          <div className="bg-muted/50 dark:bg-card border-b border-border px-4 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 flex items-center justify-center gap-1 text-xs text-muted-foreground">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              BotJourney Analytics — Live
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 px-4 pt-4 pb-2 border-b border-border overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                data-testid={`tab-${tab}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? "bg-primary text-white shadow-sm shadow-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {t(`dashboard.tabs.${tab}`)}
              </button>
            ))}
            <div className="ms-auto flex items-center gap-2">
              <span className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                Real-time
              </span>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border">
            {kpisByTab[activeTab].map((kpi, i) => (
              <AnimatePresence key={`${activeTab}-${i}`} mode="wait">
                <motion.div
                  key={`${activeTab}-${kpi.label}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-background p-4"
                >
                  <div className="text-xs text-muted-foreground mb-1">{kpi.label}</div>
                  <div className="text-xl sm:text-2xl font-bold" style={{ color: kpi.color }}>
                    {kpi.prefix}
                    <AnimatedCounter
                      to={kpi.value}
                      formatter={(v) => {
                        if (kpi.value >= 1000000) return (v / 1000000).toFixed(1) + "M";
                        if (kpi.value >= 1000) return Math.round(v / 1000) + "K";
                        if (kpi.suffix === "%" && kpi.value < 100) return v.toFixed(1);
                        return Math.round(v).toLocaleString();
                      }}
                      duration={1.2}
                    />
                    {kpi.suffix}
                  </div>
                </motion.div>
              </AnimatePresence>
            ))}
          </div>

          {/* Charts */}
          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {/* Main Chart */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <div className="text-sm font-semibold mb-4 text-foreground">
                    {activeTab === "overview" || activeTab === "finance" ? "Revenue vs Target" :
                     activeTab === "operations" ? "Department Performance" : "Hiring & Attrition"}
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    {activeTab === "operations" ? (
                      <BarChart data={deptData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                        <Bar dataKey="score" fill="#fd7112" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    ) : activeTab === "hr" ? (
                      <BarChart data={hrData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <YAxis tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                        <Bar dataKey="hires" fill="#1474aa" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="attrition" fill="#ef4444" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    ) : (
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <YAxis tickFormatter={(v) => "$" + (v / 1000000).toFixed(1) + "M"} tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }} />
                        <Tooltip
                          formatter={(value: number) => ["$" + (value / 1000000).toFixed(2) + "M"]}
                          contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }}
                        />
                        <Line type="monotone" dataKey="revenue" stroke="#fd7112" strokeWidth={2.5} dot={{ fill: "#fd7112", r: 4 }} />
                        <Line type="monotone" dataKey="target" stroke="#1474aa" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                      </LineChart>
                    )}
                  </ResponsiveContainer>
                </div>

                {/* Secondary Chart */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <div className="text-sm font-semibold mb-4 text-foreground">Data Source Distribution</div>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {pieData.map((_, index) => (
                          <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                      <Legend
                        iconType="circle"
                        iconSize={8}
                        formatter={(value) => <span style={{ fontSize: 11, color: "hsl(var(--muted-foreground))" }}>{value}</span>}
                      />
                    </PieChart>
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
