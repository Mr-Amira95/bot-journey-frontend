import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";

export function Loader({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true);
  const [textIndex, setTextIndex] = useState(0);
  const { t } = useLanguage();
  const { style, chartColors } = useStyle();
  const isAurora = style === "aurora";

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

  const bgColor = isAurora ? "#050415" : "#0a0e1a";
  const spinnerColor = isAurora ? "#a855f7" : "#E26B3D";
  const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: bgColor }}
          data-testid="immersive-loader"
        >
          <div className="absolute inset-0 opacity-25">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full filter blur-[100px]"
              style={{ background: chartColors.brand1 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full filter blur-[100px]"
              style={{ background: chartColors.brand2 }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            />
            {isAurora && (
              <motion.div
                className="absolute bottom-1/4 left-1/2 w-64 h-64 rounded-full filter blur-[80px]"
                style={{ background: "#ec4899" }}
                animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
              />
            )}
          </div>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center gap-8"
          >
            <div className="relative">
              <img
                src={logoUrl}
                alt="BotJourney"
                className="h-14 w-auto"
                style={{ filter: `drop-shadow(0 0 24px ${spinnerColor}70)` }}
              />
              <motion.div
                className="absolute inset-[-16px] rounded-full border-t-2 border-r-2 opacity-60"
                style={{ borderColor: spinnerColor }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              {isAurora && (
                <motion.div
                  className="absolute inset-[-24px] rounded-full border-b-2 border-l-2 opacity-30"
                  style={{ borderColor: "#06b6d4" }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              )}
            </div>

            <div className="h-6 w-64 text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={textIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-white/40 text-sm"
                  style={{ fontFamily: "'DM Mono', monospace" }}
                >
                  {texts[textIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
