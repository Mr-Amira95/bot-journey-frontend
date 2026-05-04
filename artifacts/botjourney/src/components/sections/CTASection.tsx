import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRight, Mail } from "lucide-react";

function Particle({ x, y, size, delay, color }: { x: number; y: number; size: number; delay: number; color: string }) {
  return (
    <motion.div
      className="absolute rounded-full opacity-40"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        background: color,
        boxShadow: `0 0 ${size * 2}px ${color}`,
      }}
      animate={{
        y: [0, -30, 0],
        opacity: [0.2, 0.6, 0.2],
        scale: [1, 1.3, 1],
      }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 3 + Math.random() * 8,
  delay: Math.random() * 4,
  color: i % 2 === 0 ? "#fd7112" : "#1474aa",
}));

export function CTASection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 overflow-hidden"
      data-testid="cta-section"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "linear-gradient(135deg, #0d1525 0%, #1a0a00 50%, #0a1520 100%)",
            "linear-gradient(135deg, #0a1520 0%, #0d1525 50%, #1a0a00 100%)",
            "linear-gradient(135deg, #1a0a00 0%, #0a1520 50%, #0d1525 100%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orange/blue blobs */}
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[100px] opacity-20"
        style={{ background: "#fd7112" }}
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-20"
        style={{ background: "#1474aa" }}
        animate={{ scale: [1, 1.3, 1], x: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <Particle key={i} {...p} />
        ))}
      </div>

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 rounded-full px-4 py-1.5 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 bg-[#fd7112] rounded-full animate-pulse" />
            Ready when you are
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight">
            {t("cta.title")}
          </h2>

          <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-12">
            Join forward-thinking companies already transforming their data intelligence with BotJourney.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Glowing CTA button */}
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 50px rgba(253,113,18,0.7), 0 0 100px rgba(253,113,18,0.3)",
              }}
              whileTap={{ scale: 0.97 }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(253,113,18,0.3)",
                  "0 0 40px rgba(253,113,18,0.6)",
                  "0 0 20px rgba(253,113,18,0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative px-10 py-5 bg-[#fd7112] text-white font-bold rounded-2xl text-lg overflow-hidden group"
              data-testid="btn-book-demo-cta"
            >
              <span className="relative z-10 flex items-center gap-2">
                {t("cta.button")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                animate={{ x: "200%" }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-5 border border-white/20 text-white font-semibold rounded-2xl text-lg transition-colors"
              data-testid="btn-contact-us"
            >
              <Mail className="w-5 h-5" />
              Contact Sales
            </motion.button>
          </div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/40 text-sm"
          >
            <span>No credit card required</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Free setup consultation</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Live in under 2 weeks</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
