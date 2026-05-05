import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { ArrowRight, Mail, Sparkles, Zap, Globe, Shield } from "lucide-react";

function AuroraCTA({ onContact }: { onContact: () => void }) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const trustItems = [
    { icon: Zap, label: "Fast deployment" },
    { icon: Globe, label: "Multi-region" },
    { icon: Shield, label: "SOC 2 Certified" },
    { icon: Sparkles, label: "AI-native" },
  ];

  return (
    <section ref={ref} className="py-32 overflow-hidden relative" data-testid="cta-section"
      style={{ background: "linear-gradient(180deg, #07051e 0%, #050415 100%)" }}>

      {/* Large radial glow */}
      <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.3) 0%, rgba(6,182,212,0.15) 40%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "linear-gradient(#a855f7 1px, transparent 1px), linear-gradient(90deg, #06b6d4 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

      {/* Scan lines */}
      {[...Array(2)].map((_, i) => (
        <motion.div key={i} className="absolute left-0 right-0 h-px opacity-15"
          style={{ background: "linear-gradient(90deg, transparent, #a855f7, #06b6d4, #ec4899, transparent)" }}
          animate={{ top: ["0%", "100%"] }} transition={{ duration: 5 + i * 3, repeat: Infinity, ease: "linear", delay: i * 2.5 }} />
      ))}

      <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-4xl text-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          {/* Badge */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-10 px-5 py-2.5 rounded-full"
            style={{ background: "rgba(168,85,247,0.15)", border: "1px solid rgba(168,85,247,0.4)", color: "#c084fc" }}>
            <Sparkles className="w-4 h-4" />
            <span className="font-medium text-sm">Transform your data intelligence today</span>
          </motion.div>

          {/* Giant gradient headline */}
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2, duration: 0.9 }}
            className="text-5xl sm:text-6xl lg:text-8xl font-black mb-8 leading-tight"
            style={{ background: "linear-gradient(135deg, #ffffff 0%, #e9d5ff 25%, #a5f3fc 55%, #f9a8d4 80%, #ffffff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {t("cta.title")}
          </motion.h2>

          <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
            className="text-white/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12">
            Join forward-thinking enterprises already transforming their operations with BotJourney.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(168,85,247,0.8), 0 0 100px rgba(6,182,212,0.3)" }}
              whileTap={{ scale: 0.97 }}
              animate={{ boxShadow: ["0 0 20px rgba(168,85,247,0.3)", "0 0 50px rgba(168,85,247,0.7)", "0 0 20px rgba(168,85,247,0.3)"] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              onClick={onContact}
              className="relative px-10 py-5 text-white font-bold rounded-2xl text-lg overflow-hidden group"
              style={{ background: "linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)" }}
              data-testid="btn-book-demo-cta">
              <span className="relative z-10 flex items-center gap-2">
                {t("cta.button")}<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }} />
            </motion.button>

            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={onContact}
              className="flex items-center gap-2 px-8 py-5 border text-white font-semibold rounded-2xl text-lg transition-colors"
              style={{ borderColor: "rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.03)" }}
              data-testid="btn-contact-us">
              <Mail className="w-5 h-5" />Contact Sales
            </motion.button>
          </motion.div>

          {/* Trust row */}
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-6">
            {trustItems.map((item, i) => (
              <motion.div key={item.label} initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 + i * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white/40"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <item.icon className="w-3.5 h-3.5" style={{ color: "#a855f7" }} />
                {item.label}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CorporateParticle({ x, y, size, delay, color }: { x: number; y: number; size: number; delay: number; color: string }) {
  return (
    <motion.div className="absolute rounded-full opacity-40"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, background: color, boxShadow: `0 0 ${size * 2}px ${color}` }}
      animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
      transition={{ duration: 4 + Math.random() * 3, repeat: Infinity, delay, ease: "easeInOut" }} />
  );
}

const corporateParticles = Array.from({ length: 20 }, (_, i) => ({
  x: Math.random() * 100, y: Math.random() * 100, size: 3 + Math.random() * 8, delay: Math.random() * 4,
  color: i % 2 === 0 ? "#E26B3D" : "#0F1B3D",
}));

export function CTASection({ onContact }: { onContact: () => void }) {
  const { t } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  if (isAurora) return <AuroraCTA onContact={onContact} />;

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" data-testid="cta-section">
      <motion.div className="absolute inset-0"
        animate={{ background: ["linear-gradient(135deg, #0d1525 0%, #1a0a00 50%, #0a1520 100%)", "linear-gradient(135deg, #0a1520 0%, #0d1525 50%, #1a0a00 100%)", "linear-gradient(135deg, #1a0a00 0%, #0a1520 50%, #0d1525 100%)"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[100px] opacity-25"
        style={{ background: "#E26B3D" }} animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-20"
        style={{ background: "#0F1B3D" }} animate={{ scale: [1, 1.3, 1], x: [0, -30, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
      <div className="absolute inset-0 overflow-hidden">{corporateParticles.map((p, i) => <CorporateParticle key={i} {...p} />)}</div>
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="relative z-10 container mx-auto px-4 md:px-8 text-center">
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 rounded-full px-4 py-1.5 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full animate-pulse bg-[#E26B3D]" />Ready when you are
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight text-white">{t("cta.title")}</h2>
          <p className="text-white/60 text-lg sm:text-xl max-w-2xl mx-auto mb-12">Join forward-thinking companies already transforming their data intelligence with BotJourney.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(226,107,61,0.7)" }} whileTap={{ scale: 0.97 }}
              animate={{ boxShadow: ["0 0 20px rgba(226,107,61,0.3)", "0 0 40px rgba(226,107,61,0.6)", "0 0 20px rgba(226,107,61,0.3)"] }} transition={{ duration: 2, repeat: Infinity }}
              onClick={onContact}
              className="relative px-10 py-5 bg-[#E26B3D] text-white font-bold rounded-2xl text-lg overflow-hidden group" data-testid="btn-book-demo-cta">
              <span className="relative z-10 flex items-center gap-2">{t("cta.button")}<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
              <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ["-100%", "200%"] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }} />
            </motion.button>
            <motion.button whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.1)" }} whileTap={{ scale: 0.97 }}
              onClick={onContact}
              className="flex items-center gap-2 px-8 py-5 border border-white/20 text-white font-semibold rounded-2xl text-lg transition-colors" data-testid="btn-contact-us">
              <Mail className="w-5 h-5" />Contact Sales
            </motion.button>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/40 text-sm">
            <span>No credit card required</span><span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Free setup consultation</span><span className="w-1 h-1 rounded-full bg-white/30" />
            <span>Fast deployment</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
