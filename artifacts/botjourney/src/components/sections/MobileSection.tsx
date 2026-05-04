import { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { LineChart, Line, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
import { Bot, BarChart2, Home } from "lucide-react";

const miniRevenue = [
  { v: 40 }, { v: 60 }, { v: 50 }, { v: 80 }, { v: 70 }, { v: 95 },
];
const miniBar = [
  { d: "Mon", v: 65 }, { d: "Tue", v: 80 }, { d: "Wed", v: 72 }, { d: "Thu", v: 91 }, { d: "Fri", v: 85 },
];

const screens = [
  {
    id: "overview",
    icon: Home,
    label: "Overview",
    content: (
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "Revenue", value: "$2.4M", color: "#fd7112" },
            { label: "Users", value: "12.8K", color: "#1474aa" },
            { label: "Efficiency", value: "94%", color: "#22c55e" },
            { label: "Sources", value: "47", color: "#a855f7" },
          ].map((k) => (
            <div key={k.label} className="bg-white/10 rounded-lg p-2 text-center">
              <div className="text-[10px] text-white/60">{k.label}</div>
              <div className="text-sm font-bold" style={{ color: k.color }}>{k.value}</div>
            </div>
          ))}
        </div>
        <div className="bg-white/5 rounded-lg p-2">
          <div className="text-[10px] text-white/60 mb-1">Revenue Trend</div>
          <ResponsiveContainer width="100%" height={50}>
            <LineChart data={miniRevenue}>
              <Line type="monotone" dataKey="v" stroke="#fd7112" strokeWidth={1.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    ),
  },
  {
    id: "charts",
    icon: BarChart2,
    label: "Analytics",
    content: (
      <div className="flex flex-col gap-3">
        <div className="bg-white/5 rounded-lg p-2">
          <div className="text-[10px] text-white/60 mb-2">Weekly Performance</div>
          <ResponsiveContainer width="100%" height={80}>
            <BarChart data={miniBar}>
              <XAxis dataKey="d" tick={{ fontSize: 8, fill: "rgba(255,255,255,0.5)" }} />
              <YAxis hide />
              <Bar dataKey="v" fill="#1474aa" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-3 gap-1">
          {["Ops 87%", "Fin 92%", "HR 78%"].map((s) => (
            <div key={s} className="bg-white/10 rounded-md p-2 text-center">
              <div className="text-[9px] text-white/60">{s.split(" ")[0]}</div>
              <div className="text-xs font-semibold text-white">{s.split(" ")[1]}</div>
            </div>
          ))}
        </div>
        <div className="bg-white/5 rounded-lg p-2">
          <div className="h-1.5 bg-white/10 rounded-full">
            <div className="h-full w-[92%] bg-gradient-to-r from-[#fd7112] to-[#1474aa] rounded-full" />
          </div>
          <div className="text-[9px] text-white/50 mt-1">Overall health: 92%</div>
        </div>
      </div>
    ),
  },
  {
    id: "ai",
    icon: Bot,
    label: "AI Chat",
    content: (
      <div className="flex flex-col gap-2">
        <div className="bg-white/5 rounded-xl p-2 text-[10px] text-white/80 ms-auto max-w-[80%]">
          Show revenue trend
        </div>
        <div className="flex gap-1">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#fd7112] to-[#1474aa] flex items-center justify-center flex-shrink-0">
            <Bot className="w-3 h-3 text-white" />
          </div>
          <div className="bg-white/10 rounded-xl p-2 text-[10px] text-white/80 flex-1">
            Revenue is up 23% this quarter. Here is the trend:
            <ResponsiveContainer width="100%" height={40}>
              <LineChart data={miniRevenue}>
                <Line type="monotone" dataKey="v" stroke="#fd7112" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white/5 rounded-xl p-2 text-[10px] text-white/80 ms-auto max-w-[80%]">
          Top department?
        </div>
        <div className="flex gap-1">
          <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#fd7112] to-[#1474aa] flex items-center justify-center flex-shrink-0">
            <Bot className="w-3 h-3 text-white" />
          </div>
          <div className="bg-white/10 rounded-xl p-2 text-[10px] text-white/80 flex-1">
            Finance leads at <span className="text-[#22c55e] font-semibold">92%</span> efficiency score.
          </div>
        </div>
      </div>
    ),
  },
];

export function MobileSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const phoneInView = useInView(phoneRef, { once: false, margin: "-50px" });
  const [activeScreen, setActiveScreen] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const phoneY = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const phoneRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-5, 0, 5]);

  useEffect(() => {
    if (!phoneInView) return;
    const timer = setInterval(() => {
      setActiveScreen((prev) => (prev + 1) % screens.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [phoneInView]);

  return (
    <section
      id="mobile"
      ref={ref}
      className="py-24 bg-muted/30 dark:bg-card/30 overflow-hidden"
      data-testid="mobile-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              Mobile Experience
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-6">
              {t("mobile.title")}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {t("mobile.desc")}
            </p>

            <div className="space-y-4">
              {[
                { label: "Full dashboard access", desc: "View all your KPIs and charts from any device" },
                { label: "AI assistant on mobile", desc: "Ask questions and get insights in real-time" },
                { label: "Push alerts", desc: "Get notified when anomalies or thresholds are triggered" },
              ].map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#fd7112]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-[#fd7112] rounded-full" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{f.label}</div>
                    <div className="text-muted-foreground text-sm">{f.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Phone mockup */}
          <div ref={phoneRef} className="flex justify-center lg:justify-end">
            <motion.div
              style={{ y: phoneY, rotateZ: phoneRotate }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-[40px] blur-2xl opacity-40 dark:opacity-60"
                style={{ background: "linear-gradient(135deg, #fd7112 0%, #1474aa 100%)" }}
              />

              {/* Phone body */}
              <div
                className="relative w-64 rounded-[36px] overflow-hidden shadow-2xl"
                style={{
                  background: "linear-gradient(180deg, #1a1f35 0%, #0d1325 100%)",
                  border: "2px solid rgba(255,255,255,0.15)",
                  boxShadow: "0 40px 80px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.05)",
                }}
              >
                {/* Notch */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-20 h-5 bg-black/60 rounded-full" />
                </div>

                {/* Screen content */}
                <div className="px-4 pb-4">
                  {/* Status bar */}
                  <div className="flex items-center justify-between text-[9px] text-white/50 mb-3 px-1">
                    <span>9:41</span>
                    <span className="flex items-center gap-1">
                      <span>●●●</span>
                      <span>WiFi</span>
                      <span>100%</span>
                    </span>
                  </div>

                  {/* App header */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-lg overflow-hidden">
                      <img src={`${import.meta.env.BASE_URL}logo.png`} alt="BotJourney" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-white text-xs font-bold">BotJourney</span>
                    <div className="ms-auto w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                  </div>

                  {/* Screen tabs */}
                  <div className="flex gap-1 mb-3">
                    {screens.map((s, i) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveScreen(i)}
                        data-testid={`mobile-tab-${s.id}`}
                        className={`flex-1 py-1.5 rounded-lg text-[9px] font-medium transition-all ${
                          activeScreen === i
                            ? "bg-[#fd7112] text-white"
                            : "bg-white/5 text-white/50"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {/* Screen content */}
                  <div className="min-h-[200px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreen}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -15 }}
                        transition={{ duration: 0.35 }}
                      >
                        {screens[activeScreen].content}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Home bar */}
                <div className="flex justify-center pb-3 pt-2">
                  <div className="w-24 h-1 bg-white/30 rounded-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
