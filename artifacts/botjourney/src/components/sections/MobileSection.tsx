import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { LineChart, Line, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, AreaChart, Area } from "recharts";
import { Bot, BarChart2, Home, Smartphone, Bell, Wifi, Shield } from "lucide-react";

const miniRevenue = [{ v: 40 }, { v: 60 }, { v: 50 }, { v: 80 }, { v: 70 }, { v: 95 }];
const miniBar = [{ d: "Mon", v: 65 }, { d: "Tue", v: 80 }, { d: "Wed", v: 72 }, { d: "Thu", v: 91 }, { d: "Fri", v: 85 }];

function PhoneShell({ children, isAurora, phoneGlow }: { children: React.ReactNode; isAurora: boolean; phoneGlow: string }) {
  return (
    <div className="relative w-64" style={{ filter: isAurora ? `drop-shadow(0 0 40px rgba(168,85,247,0.3)) drop-shadow(0 0 80px rgba(6,182,212,0.15))` : `drop-shadow(0 30px 60px rgba(0,0,0,0.4))` }}>
      <div className="rounded-[36px] overflow-hidden shadow-2xl"
        style={{
          background: isAurora ? "linear-gradient(180deg, #0f0a24 0%, #070414 100%)" : "linear-gradient(180deg, #1a1f35 0%, #0d1325 100%)",
          border: isAurora ? "2px solid rgba(168,85,247,0.3)" : "2px solid rgba(255,255,255,0.15)",
          boxShadow: isAurora ? "0 40px 80px rgba(0,0,0,0.6), 0 0 40px rgba(168,85,247,0.15), inset 0 0 0 1px rgba(255,255,255,0.05)" : "0 40px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)",
        }}>
        <div className="flex justify-center pt-3 pb-2"><div className="w-20 h-5 bg-black/60 rounded-full" /></div>
        {children}
        <div className="flex justify-center pb-3 pt-2"><div className="w-24 h-1 bg-white/30 rounded-full" /></div>
      </div>
    </div>
  );
}

function buildScreens(chartColors: { brand1: string; brand2: string; green: string }, isAurora: boolean) {
  const phoneGrad = isAurora ? "linear-gradient(135deg, #a855f7, #06b6d4)" : `linear-gradient(135deg, ${chartColors.brand1}, ${chartColors.brand2})`;
  return [
    {
      id: "overview", icon: Home, label: "Overview",
      content: (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            {[{ label: "Revenue", value: "$2.4M", color: chartColors.brand1 }, { label: "Users", value: "12.8K", color: chartColors.brand2 }, { label: "Efficiency", value: "94%", color: chartColors.green }, { label: "Sources", value: "47", color: isAurora ? "#ec4899" : "#a855f7" }].map(k => (
              <div key={k.label} className="bg-white/10 rounded-lg p-2 text-center">
                <div className="text-[10px] text-white/60">{k.label}</div>
                <div className="text-sm font-bold" style={{ color: k.color }}>{k.value}</div>
              </div>
            ))}
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <div className="text-[10px] text-white/60 mb-1">Revenue Trend</div>
            <ResponsiveContainer width="100%" height={50}>
              <AreaChart data={miniRevenue}>
                <defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={chartColors.brand1} stopOpacity={0.4} /><stop offset="95%" stopColor={chartColors.brand1} stopOpacity={0} /></linearGradient></defs>
                <Area type="monotone" dataKey="v" stroke={chartColors.brand1} strokeWidth={1.5} fill="url(#mg)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      ),
    },
    {
      id: "charts", icon: BarChart2, label: "Analytics",
      content: (
        <div className="flex flex-col gap-3">
          <div className="bg-white/5 rounded-lg p-2">
            <div className="text-[10px] text-white/60 mb-2">Weekly Performance</div>
            <ResponsiveContainer width="100%" height={80}>
              <BarChart data={miniBar}>
                <XAxis dataKey="d" tick={{ fontSize: 8, fill: "rgba(255,255,255,0.5)" }} />
                <YAxis hide />
                <Bar dataKey="v" fill={chartColors.brand2} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["Ops 87%", "Fin 92%", "HR 78%"].map(s => (
              <div key={s} className="bg-white/10 rounded-md p-2 text-center">
                <div className="text-[9px] text-white/60">{s.split(" ")[0]}</div>
                <div className="text-xs font-semibold text-white">{s.split(" ")[1]}</div>
              </div>
            ))}
          </div>
          <div className="bg-white/5 rounded-lg p-2">
            <div className="h-1.5 bg-white/10 rounded-full"><div className="h-full w-[92%] rounded-full" style={{ background: `linear-gradient(90deg, ${chartColors.brand1}, ${chartColors.brand2})` }} /></div>
            <div className="text-[9px] text-white/50 mt-1">Overall health: 92%</div>
          </div>
        </div>
      ),
    },
    {
      id: "ai", icon: Bot, label: "AI Chat",
      content: (
        <div className="flex flex-col gap-2">
          <div className="bg-white/5 rounded-xl p-2 text-[10px] text-white/80 ms-auto max-w-[80%]">Show revenue trend</div>
          <div className="flex gap-1">
            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: phoneGrad }}><Bot className="w-3 h-3 text-white" /></div>
            <div className="bg-white/10 rounded-xl p-2 text-[10px] text-white/80 flex-1">Revenue is up 23% this quarter:
              <ResponsiveContainer width="100%" height={40}><LineChart data={miniRevenue}><Line type="monotone" dataKey="v" stroke={chartColors.brand1} strokeWidth={1.5} dot={false} /></LineChart></ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white/5 rounded-xl p-2 text-[10px] text-white/80 ms-auto max-w-[80%]">Top department?</div>
          <div className="flex gap-1">
            <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: phoneGrad }}><Bot className="w-3 h-3 text-white" /></div>
            <div className="bg-white/10 rounded-xl p-2 text-[10px] text-white/80 flex-1">Finance leads at <span style={{ color: chartColors.green }} className="font-semibold">92%</span> efficiency.</div>
          </div>
        </div>
      ),
    },
  ];
}

function AuroraMobileSection() {
  const { t } = useLanguage();
  const { chartColors } = useStyle();
  const ref = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const phoneInView = useInView(phoneRef, { once: false, margin: "-50px" });
  const [activeScreen, setActiveScreen] = useState(0);
  const screens = buildScreens(chartColors, true);

  useEffect(() => {
    if (!phoneInView) return;
    const timer = setInterval(() => setActiveScreen(p => (p + 1) % screens.length), 3000);
    return () => clearInterval(timer);
  }, [phoneInView, screens.length]);

  const orbitItems = [
    { icon: Bell, color: "#ec4899", label: "Alerts", angle: 0 },
    { icon: Shield, color: "#34d399", label: "Security", angle: 90 },
    { icon: Wifi, color: "#06b6d4", label: "Live Data", angle: 180 },
    { icon: Bot, color: "#a855f7", label: "AI Ready", angle: 270 },
  ];

  return (
    <section id="mobile" ref={ref} className="py-24 overflow-hidden relative" style={{ background: "linear-gradient(180deg, #050415 0%, #07051e 100%)" }} data-testid="mobile-section">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium" style={{ background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.3)", color: "#c084fc" }}>
              <Smartphone className="w-3.5 h-3.5" />Mobile Experience
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6" style={{ background: "linear-gradient(135deg, #fff 30%, #c4b5fd 70%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t("mobile.title")}
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">{t("mobile.desc")}</p>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Home, color: "#a855f7", label: "Full Dashboard", desc: "All KPIs on mobile" },
                { icon: Bot, color: "#06b6d4", label: "AI Assistant", desc: "Ask in plain language" },
                { icon: Bell, color: "#ec4899", label: "Smart Alerts", desc: "Anomaly notifications" },
                { icon: Shield, color: "#34d399", label: "Enterprise Grade", desc: "SOC 2 + encryption" },
              ].map((f, i) => (
                <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-2xl" style={{ background: `${f.color}08`, border: `1px solid ${f.color}20` }}>
                  <f.icon className="w-5 h-5 mb-2" style={{ color: f.color }} />
                  <div className="text-sm font-semibold text-white">{f.label}</div>
                  <div className="text-xs text-white/40 mt-0.5">{f.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phone + orbital elements */}
          <div ref={phoneRef} className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Orbital ring */}
              <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full pointer-events-none"
                style={{ border: "1px solid rgba(168,85,247,0.15)" }}
                initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.5 }} />
              <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full pointer-events-none"
                style={{ border: "1px dashed rgba(6,182,212,0.1)" }}
                animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} />

              {/* Orbiting feature pills */}
              {orbitItems.map((item, i) => {
                const angle = (item.angle * Math.PI) / 180;
                const radius = 175;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                return (
                  <motion.div key={item.label}
                    className="absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[10px] font-medium text-white pointer-events-none"
                    style={{ left: "50%", top: "50%", x: x - 45, y: y - 15, background: `${item.color}18`, border: `1px solid ${item.color}30`, boxShadow: `0 0 15px ${item.color}20` }}
                    initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.8 + i * 0.15 }}
                  >
                    <item.icon className="w-3 h-3" style={{ color: item.color }} />
                    {item.label}
                  </motion.div>
                );
              })}

              {/* Phone */}
              <motion.div initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10">
                <PhoneShell isAurora={true} phoneGlow="">
                  <div className="px-4 pb-4">
                    <div className="flex items-center justify-between text-[9px] text-white/50 mb-3 px-1">
                      <span>9:41</span><span className="flex items-center gap-1">●●● WiFi 100%</span>
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-lg overflow-hidden"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="BotJourney" className="w-full h-full object-contain" /></div>
                      <span className="text-white text-xs font-bold">BotJourney</span>
                      <div className="ms-auto w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    </div>
                    <div className="flex gap-1 mb-3">
                      {screens.map((s, i) => (
                        <button key={s.id} onClick={() => setActiveScreen(i)} data-testid={`mobile-tab-${s.id}`}
                          className="flex-1 py-1.5 rounded-lg text-[9px] font-medium transition-all"
                          style={activeScreen === i ? { background: "linear-gradient(135deg, #a855f7, #06b6d4)", color: "white" } : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                    <div className="min-h-[200px]">
                      <AnimatePresence mode="wait">
                        <motion.div key={activeScreen} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }} transition={{ duration: 0.35 }}>
                          {screens[activeScreen].content}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </PhoneShell>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MobileSection() {
  const { t } = useLanguage();
  const { style, chartColors } = useStyle();
  const isAurora = style === "aurora";

  if (isAurora) return <AuroraMobileSection />;

  const ref = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const phoneInView = useInView(phoneRef, { once: false, margin: "-50px" });
  const [activeScreen, setActiveScreen] = useState(0);
  const screens = buildScreens(chartColors, false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const phoneRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 5]);

  useEffect(() => {
    if (!phoneInView) return;
    const timer = setInterval(() => setActiveScreen(p => (p + 1) % screens.length), 3000);
    return () => clearInterval(timer);
  }, [phoneInView, screens.length]);

  return (
    <section id="mobile" ref={ref} className="py-24 bg-muted/30 overflow-hidden" data-testid="mobile-section">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">Mobile Experience</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-6">{t("mobile.title")}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">{t("mobile.desc")}</p>
            <div className="space-y-4">
              {[{ label: "Full dashboard access", desc: "View all your KPIs and charts from any device" }, { label: "AI assistant on mobile", desc: "Ask questions and get insights in real-time" }, { label: "Push alerts", desc: "Get notified when anomalies or thresholds are triggered" }].map((f, i) => (
                <motion.div key={f.label} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 bg-[#fd7112]/25"><div className="w-2 h-2 rounded-full bg-[#fd7112]" /></div>
                  <div><div className="font-semibold text-foreground text-sm">{f.label}</div><div className="text-muted-foreground text-sm">{f.desc}</div></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <div ref={phoneRef} className="flex justify-center lg:justify-end">
            <motion.div style={{ y: phoneY, rotateZ: phoneRotate }} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}>
              <PhoneShell isAurora={false} phoneGlow="">
                <div className="px-4 pb-4">
                  <div className="flex items-center justify-between text-[9px] text-white/50 mb-3 px-1"><span>9:41</span><span>●●● WiFi 100%</span></div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-lg overflow-hidden"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="BotJourney" className="w-full h-full object-contain" /></div>
                    <span className="text-white text-xs font-bold">BotJourney</span>
                    <div className="ms-auto w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  </div>
                  <div className="flex gap-1 mb-3">
                    {screens.map((s, i) => (
                      <button key={s.id} onClick={() => setActiveScreen(i)} data-testid={`mobile-tab-${s.id}`}
                        className="flex-1 py-1.5 rounded-lg text-[9px] font-medium transition-all"
                        style={activeScreen === i ? { background: chartColors.brand1, color: "white" } : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}>
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <div className="min-h-[200px]">
                    <AnimatePresence mode="wait">
                      <motion.div key={activeScreen} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }} transition={{ duration: 0.35 }}>
                        {screens[activeScreen].content}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </PhoneShell>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
