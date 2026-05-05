import { useState } from "react";
import { Loader } from "@/components/Loader";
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
      </motion.div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
