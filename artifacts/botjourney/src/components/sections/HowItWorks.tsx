import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Database, Zap, BarChart2, MessageSquare } from "lucide-react";

const steps = [
  {
    icon: Database,
    key: "connect",
    color: "#1474aa",
    bg: "bg-[#1474aa]/10",
    desc: "Connect your existing data sources — databases, CRMs, ERPs — in minutes using BotJourney's pre-built connectors.",
  },
  {
    icon: Zap,
    key: "transform",
    color: "#fd7112",
    bg: "bg-[#fd7112]/10",
    desc: "Raw data is processed and transformed at scale via Databricks, ensuring freshness and accuracy at enterprise grade.",
  },
  {
    icon: BarChart2,
    key: "visualize",
    color: "#22c55e",
    bg: "bg-green-500/10",
    desc: "Instantly generate beautiful, custom dashboards that your team actually wants to use, tailored to your exact workflow.",
  },
  {
    icon: MessageSquare,
    key: "ask",
    color: "#a855f7",
    bg: "bg-purple-500/10",
    desc: "Ask questions in plain language and get instant, accurate answers with supporting charts and actionable insights.",
  },
];

function DataPacket({ progress, color }: { progress: number; color: string }) {
  return (
    <motion.div
      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full shadow-lg"
      style={{
        left: `${progress}%`,
        background: color,
        boxShadow: `0 0 8px ${color}`,
      }}
      animate={{
        left: ["0%", "100%"],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 2,
      }}
    />
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-24 bg-muted/30 dark:bg-card/30 overflow-hidden"
      data-testid="how-it-works-section"
    >
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            Simple 4-step process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground">
            {t("pipeline.title")}
          </h2>
        </motion.div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-px bg-border z-0">
            <div className="relative h-full overflow-visible">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#1474aa] via-[#fd7112] to-[#a855f7]"
                initial={{ scaleX: 0, transformOrigin: "left" }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              {inView && (
                <>
                  <DataPacket progress={20} color="#fd7112" />
                  <DataPacket progress={50} color="#1474aa" />
                  <DataPacket progress={75} color="#22c55e" />
                </>
              )}
            </div>
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center text-center px-4"
            >
              {/* Step number */}
              <div className="w-6 h-6 rounded-full bg-background border-2 border-border flex items-center justify-center text-xs font-bold text-muted-foreground mb-4">
                {i + 1}
              </div>

              {/* Icon */}
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className={`w-16 h-16 rounded-2xl ${step.bg} flex items-center justify-center mb-6 shadow-lg`}
                style={{ boxShadow: `0 0 20px ${step.color}20` }}
              >
                <step.icon className="w-7 h-7" style={{ color: step.color }} />
              </motion.div>

              <h3 className="font-bold text-lg text-foreground mb-3">
                {t(`pipeline.steps.${step.key}`)}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.desc}
              </p>

              {/* Mobile connector */}
              {i < steps.length - 1 && (
                <div className="lg:hidden mt-6 w-px h-8 bg-gradient-to-b from-border to-transparent" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-background border border-border rounded-2xl px-8 py-6 shadow-lg">
            <div className="text-center sm:text-start">
              <div className="text-2xl font-black text-foreground">Implementation in 2 weeks</div>
              <div className="text-muted-foreground text-sm mt-1">From data connection to live dashboard</div>
            </div>
            <div className="w-px h-12 bg-border hidden sm:block" />
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(253,113,18,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 bg-[#fd7112] text-white font-semibold rounded-xl text-sm shadow-md shadow-[#fd7112]/20"
              data-testid="btn-get-started"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
