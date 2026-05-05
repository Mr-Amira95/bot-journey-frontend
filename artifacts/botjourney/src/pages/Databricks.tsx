import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";
import { ArrowRight, CheckCircle2, Shield, Zap, Database, BarChart3, BrainCircuit, Globe, ChevronLeft } from "lucide-react";
import { ContactModal } from "@/components/ContactModal";

const DB_RED = "#FF3621";

const serviceIcons = [Database, Zap, BrainCircuit, BarChart3, Globe, Shield];

function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute("content") || "";
    if (descTag) descTag.setAttribute("content", description);
    return () => {
      document.title = prev;
      if (descTag) descTag.setAttribute("content", prevDesc);
    };
  }, [title, description]);
  return null;
}

export default function DatabricksPage() {
  const { t, language } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const [contactOpen, setContactOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);
  const useCasesRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const bottomCtaRef = useRef<HTMLDivElement>(null);

  const servicesInView = useInView(servicesRef, { once: true, margin: "-80px" });
  const whyInView = useInView(whyRef, { once: true, margin: "-80px" });
  const useCasesInView = useInView(useCasesRef, { once: true, margin: "-80px" });
  const trustInView = useInView(trustRef, { once: true, margin: "-80px" });
  const bottomCtaInView = useInView(bottomCtaRef, { once: true, margin: "-80px" });

  const accentColor = isAurora ? "#a855f7" : DB_RED;
  const bgGradient = isAurora
    ? "linear-gradient(135deg, #050415 0%, #0a051f 60%, #040d1a 100%)"
    : "linear-gradient(135deg, #0a0e1a 0%, #150608 60%, #0a0e1a 100%)";

  const services = t("databricks.services.items") as unknown as any[];
  const useCases = t("databricks.useCases.items") as unknown as any[];
  const whyPoints = t("databricks.whyPartner.points") as unknown as any[];
  const trustItems = t("databricks.trust.items") as unknown as any[];

  return (
    <>
      <PageMeta
        title="Databricks Partner — Consulting & Implementation Services | BotJourney"
        description="BotJourney is a certified Databricks partner offering data engineering, Databricks consulting, and implementation services for enterprises in the Middle East and globally."
      />

      <div className="min-h-screen" style={{ background: bgGradient }}>

        {/* Back nav */}
        <div className="sticky top-0 z-40 border-b" style={{ background: "rgba(10,14,26,0.9)", borderColor: "rgba(255,54,33,0.15)", backdropFilter: "blur(20px)" }}>
          <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: "rgba(255,255,255,0.5)" }}>
              <ChevronLeft className="w-4 h-4" />
              <span>BotJourney</span>
            </Link>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border" style={{ background: "rgba(255,54,33,0.1)", borderColor: "rgba(255,54,33,0.3)", color: DB_RED }}>
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              {t("databricks.badge")}
            </div>
          </div>
        </div>

        {/* Hero */}
        <section ref={heroRef} className="relative py-24 md:py-32 overflow-hidden" data-testid="databricks-hero">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full blur-[140px]"
              style={{ background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)` }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 opacity-[0.03]"
              style={{ backgroundImage: `linear-gradient(${accentColor}55 1px, transparent 1px), linear-gradient(90deg, ${accentColor}55 1px, transparent 1px)`, backgroundSize: "64px 64px" }} />
          </div>

          <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-5xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full border text-sm font-bold"
              style={{ background: `${accentColor}15`, borderColor: `${accentColor}35`, color: accentColor }}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              {t("databricks.badge")}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6 text-white"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              {t("databricks.headline")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-12"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              {t("databricks.subheadline")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 0 40px ${accentColor}88` }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setContactOpen(true)}
                className="flex items-center gap-2 px-10 py-4 rounded-2xl text-white font-bold text-base"
                style={{ background: accentColor, boxShadow: `0 4px 20px ${accentColor}44` }}
                data-testid="btn-databricks-cta-primary"
              >
                {t("databricks.ctaPrimary")}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03, borderColor: `${accentColor}60` }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setContactOpen(true)}
                className="flex items-center gap-2 px-10 py-4 rounded-2xl font-semibold text-base transition-all"
                style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.7)", background: "rgba(255,255,255,0.03)" }}
                data-testid="btn-databricks-cta-secondary"
              >
                {t("databricks.ctaSecondary")}
              </motion.button>
            </motion.div>

            {/* Trust badges row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-12 flex flex-wrap items-center justify-center gap-4"
            >
              {["Select Partner", "Certified Engineers", "MENA Specialists", "SOC 2"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm border"
                  style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}>
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <section ref={servicesRef} className="py-20 md:py-28" data-testid="databricks-services">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={servicesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>
                {t("databricks.services.title")}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.45)" }}>{t("databricks.services.subtitle")}</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.isArray(services) && services.map((service: any, i: number) => {
                const Icon = serviceIcons[i] || Database;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                    whileHover={{ y: -4, borderColor: `${accentColor}40` }}
                    className="rounded-2xl p-6 border transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.08)" }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                      style={{ background: `${accentColor}18`, border: `1px solid ${accentColor}25` }}>
                      <Icon className="w-6 h-6" style={{ color: accentColor }} />
                    </div>
                    <h3 className="font-bold text-lg text-white mb-3">{service.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>{service.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Partner */}
        <section ref={whyRef} className="py-20 md:py-28 border-y" style={{ borderColor: `${accentColor}15`, background: "rgba(255,255,255,0.015)" }} data-testid="databricks-why-partner">
          <div className="container mx-auto px-4 md:px-8 max-w-5xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={whyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-bold border"
                  style={{ background: `${accentColor}12`, borderColor: `${accentColor}30`, color: accentColor }}>
                  Certification Matters
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>
                  {t("databricks.whyPartner.title")}
                </h2>
                <p className="mb-8" style={{ color: "rgba(255,255,255,0.45)" }}>{t("databricks.whyPartner.subtitle")}</p>

                <ul className="space-y-4">
                  {Array.isArray(whyPoints) && whyPoints.map((point: string, i: number) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={whyInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-400" />
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={whyInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { value: "10×", label: "Faster data processing", color: accentColor },
                  { value: "99.9%", label: "Platform uptime SLA", color: "#34d399" },
                  { value: "< 2 wks", label: "Avg. deployment time", color: "#60a5fa" },
                  { value: "47+", label: "Native connectors", color: "#c084fc" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={whyInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    className="rounded-2xl p-6 border text-center"
                    style={{ background: "rgba(255,255,255,0.03)", borderColor: `${stat.color}20` }}
                  >
                    <div className="text-3xl font-black mb-1" style={{ color: stat.color, fontFamily: "'Spectral', serif" }}>{stat.value}</div>
                    <div className="text-xs leading-snug" style={{ color: "rgba(255,255,255,0.4)" }}>{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Industry Use Cases */}
        <section ref={useCasesRef} className="py-20 md:py-28" data-testid="databricks-use-cases">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={useCasesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: "'Spectral', serif" }}>
                {t("databricks.useCases.title")}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.45)" }}>{t("databricks.useCases.subtitle")}</p>
            </motion.div>

            <div className="space-y-5">
              {Array.isArray(useCases) && useCases.map((uc: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={useCasesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.15 }}
                  className="rounded-2xl p-8 border"
                  style={{ background: "rgba(255,255,255,0.025)", borderColor: `${accentColor}18` }}
                >
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 border"
                    style={{ background: `${accentColor}12`, borderColor: `${accentColor}30`, color: accentColor }}>
                    {uc.industry}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{uc.headline}</h3>
                  <p className="text-sm leading-relaxed max-w-3xl" style={{ color: "rgba(255,255,255,0.5)" }}>{uc.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section ref={trustRef} className="py-16 border-y" style={{ borderColor: `${accentColor}12`, background: "rgba(255,255,255,0.01)" }} data-testid="databricks-trust">
          <div className="container mx-auto px-4 md:px-8 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={trustInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="text-center mb-10"
            >
              <h2 className="text-2xl font-bold text-white">{t("databricks.trust.title")}</h2>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={trustInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              {Array.isArray(trustItems) && trustItems.map((item: string, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={trustInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium"
                  style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.65)" }}
                >
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  {item}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section ref={bottomCtaRef} className="py-24 md:py-32" data-testid="databricks-bottom-cta">
          <div className="container mx-auto px-4 md:px-8 max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={bottomCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full text-sm font-bold border"
                style={{ background: `${accentColor}12`, borderColor: `${accentColor}30`, color: accentColor }}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                Databricks Partner
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-5" style={{ fontFamily: "'Spectral', serif" }}>
                {t("databricks.bottomCta.title")}
              </h2>
              <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.5)" }}>
                {t("databricks.bottomCta.subtitle")}
              </p>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 0 50px ${accentColor}88` }}
                whileTap={{ scale: 0.97 }}
                animate={{ boxShadow: [`0 0 20px ${accentColor}44`, `0 0 40px ${accentColor}88`, `0 0 20px ${accentColor}44`] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                onClick={() => setContactOpen(true)}
                className="inline-flex items-center gap-2 px-12 py-5 rounded-2xl text-white font-bold text-lg"
                style={{ background: accentColor }}
                data-testid="btn-databricks-bottom-cta"
              >
                {t("databricks.bottomCta.button")}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </section>

      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
