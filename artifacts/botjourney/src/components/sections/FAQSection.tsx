import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";

const HOMEPAGE_FAQ_KEYS = [
  { cat: "services", idx: 0 },
  { cat: "agenticAI", idx: 0 },
  { cat: "industry", idx: 0 },
  { cat: "services", idx: 2 },
  { cat: "services", idx: 4 },
  { cat: "pricing", idx: 2 },
  { cat: "support", idx: 3 },
];

export function FAQSection() {
  const { t } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const allItems = t("faq.items") as unknown as Record<string, { q: string; a: string }[]>;

  const items = HOMEPAGE_FAQ_KEYS.map(({ cat, idx }) => {
    const catItems = allItems[cat];
    return catItems && catItems[idx] ? catItems[idx] : null;
  }).filter(Boolean) as { q: string; a: string }[];

  const accent = isAurora ? "#a855f7" : "#E26B3D";
  const bgSect = isAurora
    ? "bg-[#0a0520]"
    : "bg-background";

  return (
    <section className={`py-24 ${bgSect}`} data-testid="faq-section">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border mb-4"
            style={{ color: accent, borderColor: `${accent}40`, background: `${accent}10` }}
          >
            {t("faq.homepageTitle")}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
            {t("faq.homepageTitle")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            {t("faq.homepageSubtitle")}
          </p>
        </motion.div>

        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[var(--accent-border)] shadow-md"
                    : "border-border hover:border-muted-foreground/30"
                }`}
                style={
                  isOpen
                    ? ({
                        "--accent-border": `${accent}50`,
                        background: isAurora ? "rgba(168,85,247,0.06)" : "rgba(226,107,61,0.04)",
                      } as React.CSSProperties)
                    : { background: isAurora ? "rgba(255,255,255,0.03)" : "var(--card)" }
                }
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-start"
                  aria-expanded={isOpen}
                >
                  <span
                    className="font-semibold text-foreground leading-snug text-base"
                    style={isOpen ? { color: accent } : {}}
                  >
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                    style={{
                      background: isOpen ? `${accent}20` : "transparent",
                      border: `1.5px solid ${isOpen ? accent : "transparent"}`,
                    }}
                  >
                    <ChevronDown className="w-3.5 h-3.5" style={{ color: isOpen ? accent : undefined }} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className="px-6 pb-5">
                        <div className="h-px w-full mb-4" style={{ background: `${accent}25` }} />
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Link href="/faq">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold text-sm text-white shadow-md"
              style={{ background: accent, boxShadow: `0 4px 18px ${accent}40` }}
            >
              {t("faq.viewAll")}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
