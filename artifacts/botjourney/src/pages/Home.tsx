import { useState } from "react";
import { Link } from "wouter";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { AISection } from "@/components/sections/AISection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { UseCases } from "@/components/sections/UseCases";
import { DatabricksPartner } from "@/components/sections/DatabricksPartner";
import { MobileSection } from "@/components/sections/MobileSection";
import { WhyBotJourney } from "@/components/sections/WhyBotJourney";
import { CTASection } from "@/components/sections/CTASection";
import { ContactModal } from "@/components/ContactModal";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useStyle } from "@/context/StyleContext";

function Footer() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const resolvedTheme = theme === "system"
    ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    : theme;
  const isDark = resolvedTheme === "dark" || isAurora;
  const logoSrc = `${import.meta.env.BASE_URL}${isDark ? "logo-dark.png" : "logo-light.png"}`;

  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <img src={logoSrc} alt="BotJourney — Certified Databricks Partner" className="h-8 w-auto" />
              <span className="font-bold text-xl">BotJourney<span className="text-primary">.</span></span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-4">
              {t("footer.tagline")}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border" style={{ background: "rgba(255,54,33,0.08)", borderColor: "rgba(255,54,33,0.3)", color: "#FF3621" }}>
              <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Official Databricks Partner
            </div>
          </div>
          <div>
            <div className="font-semibold text-foreground mb-4 text-sm">Product</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Platform", "Integrations", "AI Assistant", "Mobile"].map((item) => (
                <li key={item}><a href="#" className="hover:text-foreground transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-foreground mb-4 text-sm">Company</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/databricks" className="hover:text-foreground transition-colors">
                  Databricks Partner
                </Link>
              </li>
              <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
              <li>
                <Link href="/blog" className="hover:text-foreground transition-colors">
                  Blog
                </Link>
              </li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">{t("footer.copyright")}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="min-h-screen flex flex-col w-full"
        data-testid="main-content"
      >
        <Navbar />
        <main className="flex-1 w-full">
          <HeroSection onContact={() => setContactOpen(true)} />
          <DashboardSection />
          <AISection />
          <HowItWorks />
          <DatabricksPartner />
          <UseCases />
          <MobileSection />
          <WhyBotJourney />
          <CTASection onContact={() => setContactOpen(true)} />
        </main>
        <Footer />
      </motion.div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
