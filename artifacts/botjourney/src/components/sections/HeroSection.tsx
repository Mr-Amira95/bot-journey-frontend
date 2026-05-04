import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ArrowRight, Play } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";

const miniData = [
  { v: 40 }, { v: 55 }, { v: 45 }, { v: 70 }, { v: 60 }, { v: 85 }, { v: 75 }, { v: 95 },
];

const miniBarData = [
  { v: 60 }, { v: 80 }, { v: 45 }, { v: 90 }, { v: 70 },
];

function FloatingWidget({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute bg-background/80 dark:bg-card/80 backdrop-blur-md border border-border/60 rounded-xl shadow-xl p-3 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      id="platform"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
      data-testid="hero-section"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full opacity-[0.12] dark:opacity-[0.18]"
          style={{ background: "radial-gradient(circle, #fd7112 0%, transparent 70%)" }}
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.12] dark:opacity-[0.18]"
          style={{ background: "radial-gradient(circle, #1474aa 0%, transparent 70%)" }}
          animate={{ x: [0, -20, 0], y: [0, 20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute top-[40%] right-[20%] w-[40%] h-[40%] rounded-full opacity-[0.07] dark:opacity-[0.1]"
          style={{ background: "radial-gradient(circle, #fd7112 0%, transparent 70%)" }}
          animate={{ x: [0, 15, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: "linear-gradient(#fd7112 1px, transparent 1px), linear-gradient(90deg, #fd7112 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Floating dashboard widgets */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 pointer-events-none">
        {/* Top-left revenue widget */}
        <FloatingWidget className="top-[22%] left-[5%] lg:left-[8%] w-48" delay={0.8}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.revenue")}</div>
          <div className="text-xl font-bold text-foreground">
            $<AnimatedCounter to={2.4} duration={2} formatter={(v) => v.toFixed(1) + "M"} />
          </div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs font-semibold text-green-500">+23%</span>
            <div className="h-8 w-20 ms-auto">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={miniData}>
                  <Line type="monotone" dataKey="v" stroke="#22c55e" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </FloatingWidget>

        {/* Bottom-left active users */}
        <FloatingWidget className="bottom-[28%] left-[6%] lg:left-[10%] w-44" delay={1.0}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.activeUsers")}</div>
          <div className="text-xl font-bold text-[#1474aa]">
            <AnimatedCounter to={12847} duration={2.5} />
          </div>
          <div className="flex gap-0.5 mt-2">
            {miniBarData.map((d, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-sm bg-[#1474aa]/60"
                style={{ height: `${d.v * 0.3}px` }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 1.2 + i * 0.1, duration: 0.5 }}
              />
            ))}
          </div>
        </FloatingWidget>

        {/* Top-right ops efficiency */}
        <FloatingWidget className="top-[18%] right-[5%] lg:right-[8%] w-44" delay={1.2}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.opsEfficiency")}</div>
          <div className="text-xl font-bold text-[#fd7112]">
            <AnimatedCounter to={94.2} duration={2} formatter={(v) => v.toFixed(1) + "%"} />
          </div>
          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#fd7112] rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: "94.2%" }}
              transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
            />
          </div>
        </FloatingWidget>

        {/* Bottom-right data sources */}
        <FloatingWidget className="bottom-[25%] right-[5%] lg:right-[9%] w-48" delay={1.4}>
          <div className="text-xs text-muted-foreground mb-1">{t("hero.kpi.dataSources")}</div>
          <div className="text-xl font-bold text-foreground">
            <AnimatedCounter to={47} duration={1.8} /> <span className="text-sm font-normal text-muted-foreground">connected</span>
          </div>
          <div className="flex items-center gap-1 mt-2">
            {["Databricks", "CRM", "ERP"].map((s) => (
              <span key={s} className="text-[10px] px-1.5 py-0.5 bg-muted rounded text-muted-foreground">{s}</span>
            ))}
          </div>
        </FloatingWidget>
      </motion.div>

      {/* Main headline */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6"
        >
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          Powered by Databricks
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-foreground mb-6"
        >
          {t("hero.headline").split(" ").map((word, i) => (
            <motion.span
              key={i}
              className={`inline-block me-3 ${word === "Data" || word === "بياناتك" ? "text-[#fd7112]" : word === "Instant" || word === "فورية" ? "text-[#1474aa]" : ""}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.07, duration: 0.6 }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {t("hero.subheadline")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(253,113,18,0.5)" }}
            whileTap={{ scale: 0.97 }}
            className="relative px-8 py-4 bg-[#fd7112] text-white font-semibold rounded-xl text-base shadow-lg shadow-[#fd7112]/30 overflow-hidden group"
            data-testid="btn-book-demo-hero"
          >
            <span className="relative z-10 flex items-center gap-2">
              {t("hero.bookDemo")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{ duration: 0.5 }}
            />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-8 py-4 border border-border rounded-xl text-foreground font-semibold text-base hover:bg-muted/50 transition-colors"
            data-testid="btn-see-how-hero"
          >
            <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center">
              <Play className="w-3 h-3 fill-current ms-0.5" />
            </div>
            {t("hero.seeHowItWorks")}
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs text-muted-foreground">Scroll to explore</span>
        <motion.div
          className="w-0.5 h-8 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
