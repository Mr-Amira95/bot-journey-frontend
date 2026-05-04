import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { AnimatedCounter } from "./ui/AnimatedCounter";

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const { t } = useLanguage();

  const texts = [
    t("loader.connecting"),
    t("loader.analyzing"),
    t("loader.generating"),
    t("loader.ready"),
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => {
        if (prev < texts.length - 1) return prev + 1;
        return prev;
      });
    }, 700);

    const timeout = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 3500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [texts.length, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0f1e] overflow-hidden"
          data-testid="immersive-loader"
        >
          {/* Animated Mesh Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="w-24 h-24 relative mb-8">
              <img
                src={`${import.meta.env.BASE_URL}logo.png`}
                alt="BotJourney"
                className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(253,113,18,0.5)]"
              />
              <motion.div 
                className="absolute inset-0 rounded-full border-t-2 border-r-2 border-primary"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </div>

            <div className="flex gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <div className="text-primary font-mono text-sm mb-1">{t("hero.kpi.revenue")}</div>
                <div className="text-white text-2xl font-bold">
                  +<AnimatedCounter to={24} duration={1.5} formatter={(v) => Math.round(v) + "%"} />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
                className="text-center"
              >
                <div className="text-secondary font-mono text-sm mb-1">{t("hero.kpi.activeUsers")}</div>
                <div className="text-white text-2xl font-bold">
                  <AnimatedCounter to={12847} duration={1.5} formatter={(v) => Math.round(v).toLocaleString()} />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="text-center"
              >
                <div className="text-green-400 font-mono text-sm mb-1">{t("hero.kpi.opsEfficiency")}</div>
                <div className="text-white text-2xl font-bold">
                  <AnimatedCounter to={94.2} duration={1.5} formatter={(v) => v.toFixed(1) + "%"} />
                </div>
              </motion.div>
            </div>

            <div className="h-6 w-64 text-center">
              <motion.p
                key={textIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-muted-foreground font-mono text-sm"
              >
                {texts[textIndex]}
              </motion.p>
            </div>

            {/* Line Chart Animation */}
            <div className="mt-8 w-64 h-16 relative">
              <svg viewBox="0 0 100 20" className="w-full h-full overflow-visible">
                <motion.path
                  d="M0,15 Q10,15 20,10 T40,12 T60,5 T80,8 T100,2"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="0.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.5, ease: "easeInOut" }}
                />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1e] to-transparent h-full w-full" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
