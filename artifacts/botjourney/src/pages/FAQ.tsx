import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Search, ChevronDown, ArrowRight, MessageSquare } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useStyle } from "@/context/StyleContext";

const CATEGORY_KEYS = ["general", "services", "agenticAI", "industry", "pricing", "support"] as const;
type CategoryKey = typeof CATEGORY_KEYS[number];

export default function FAQPage() {
  const { t, language } = useLanguage();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const [location] = useLocation();

  const [activeCategory, setActiveCategory] = useState<CategoryKey>("general");
  const [openId, setOpenId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const navRef = useRef<HTMLDivElement>(null);

  const accent = isAurora ? "#a855f7" : "#E26B3D";
  const categories = t("faq.categories") as unknown as Record<CategoryKey, string>;
  const allItems = t("faq.items") as unknown as Record<CategoryKey, { q: string; a: string }[]>;

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const [cat, idxStr] = hash.split("-");
      if (cat && CATEGORY_KEYS.includes(cat as CategoryKey)) {
        setActiveCategory(cat as CategoryKey);
        setOpenId(hash);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 400);
      }
    }
  }, [location]);

  const isFiltering = search.trim().length > 0;

  const filteredItems: { cat: CategoryKey; items: { q: string; a: string; id: string }[] }[] =
    CATEGORY_KEYS.map((cat) => {
      const items = (allItems[cat] || []).map((item, idx) => ({ ...item, id: `${cat}-${idx}` }));
      if (!isFiltering) {
        return { cat, items: cat === activeCategory ? items : [] };
      }
      const q = search.toLowerCase();
      return {
        cat,
        items: items.filter(
          (item) =>
            item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
        ),
      };
    }).filter((g) => g.items.length > 0);

  const toggleItem = (id: string) => {
    const newId = openId === id ? null : id;
    setOpenId(newId);
    if (newId) {
      window.history.replaceState(null, "", `#${newId}`);
    } else {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: isAurora ? "#050415" : undefined }}
    >
      {/* Hero header */}
      <div
        className="pt-32 pb-16 text-center relative overflow-hidden"
        style={{
          background: isAurora
            ? "linear-gradient(160deg, #0a0520 0%, #050415 100%)"
            : "linear-gradient(160deg, #0F1B3D 0%, #1a2d5a 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div
            className="absolute top-0 left-1/4 w-96 h-96 rounded-full filter blur-[120px]"
            style={{ background: accent }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full filter blur-[80px]"
            style={{ background: isAurora ? "#06b6d4" : "#E26B3D" }}
          />
        </div>

        <div className="relative container mx-auto px-4 md:px-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border mb-5"
              style={{ color: accent, borderColor: `${accent}40`, background: `${accent}15` }}
            >
              FAQ
            </span>
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              {t("faq.pageTitle")}
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              {t("faq.pageSubtitle")}
            </p>

            {/* Search bar */}
            <div className="relative max-w-lg mx-auto">
              <Search
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none"
                style={{ [language === "ar" ? "right" : "left"]: "16px" }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("faq.searchPlaceholder")}
                className="w-full rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-white/35 text-sm focus:outline-none focus:ring-2 py-3.5 backdrop-blur-sm"
                style={{
                  paddingLeft: language === "ar" ? "16px" : "44px",
                  paddingRight: language === "ar" ? "44px" : "16px",
                  ["--tw-ring-color" as string]: accent,
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky category nav */}
      {!isFiltering && (
        <div
          className="sticky top-16 z-20 border-b border-border backdrop-blur-xl"
          style={{ background: isAurora ? "rgba(5,4,21,0.9)" : "var(--background)" }}
          ref={navRef}
        >
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex gap-1 overflow-x-auto no-scrollbar py-1" style={{ scrollbarWidth: "none" }}>
              {CATEGORY_KEYS.map((key) => {
                const isActive = activeCategory === key;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveCategory(key);
                      setOpenId(null);
                    }}
                    className="flex-shrink-0 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap"
                    style={{
                      color: isActive ? accent : undefined,
                      background: isActive ? `${accent}12` : "transparent",
                    }}
                  >
                    {categories[key]}
                    {isActive && (
                      <motion.div
                        layoutId="cat-underline"
                        className="h-0.5 mt-1 rounded-full"
                        style={{ background: accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* FAQ content */}
      <div className="container mx-auto px-4 md:px-8 max-w-3xl py-12">
        <AnimatePresence mode="wait">
          {isFiltering ? (
            <motion.div
              key="search-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {filteredItems.length === 0 ? (
                <div className="text-center py-16 text-muted-foreground">
                  <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
                  <p>No results found. Try a different search term.</p>
                </div>
              ) : (
                filteredItems.map(({ cat, items }) => (
                  <div key={cat}>
                    <p
                      className="text-xs font-bold uppercase tracking-widest mb-4"
                      style={{ color: accent }}
                    >
                      {categories[cat]}
                    </p>
                    <FAQGroup items={items} openId={openId} onToggle={toggleItem} accent={accent} isAurora={isAurora} />
                  </div>
                ))
              )}
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              ref={(el) => { categoryRefs.current[activeCategory] = el; }}
            >
              <FAQGroup
                items={(allItems[activeCategory] || []).map((item, idx) => ({
                  ...item,
                  id: `${activeCategory}-${idx}`,
                }))}
                openId={openId}
                onToggle={toggleItem}
                accent={accent}
                isAurora={isAurora}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom CTA */}
      <div
        className="py-20 mt-8"
        style={{
          background: isAurora
            ? "linear-gradient(160deg, #0a0520, #050415)"
            : "linear-gradient(160deg, #0F1B3D, #1a2d5a)",
        }}
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: `${accent}20`, border: `1.5px solid ${accent}40` }}
            >
              <MessageSquare className="w-6 h-6" style={{ color: accent }} />
            </div>
            <h2
              className="text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "'Spectral', serif" }}
            >
              {t("faq.stillHaveQuestions")}
            </h2>
            <p className="text-white/55 mb-8 max-w-md mx-auto">
              {t("faq.talkToExperts")}
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: `0 0 28px ${accent}60` }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white shadow-xl"
                style={{ background: accent }}
              >
                {t("faq.contactBtn")}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function FAQGroup({
  items,
  openId,
  onToggle,
  accent,
  isAurora,
}: {
  items: { q: string; a: string; id: string }[];
  openId: string | null;
  onToggle: (id: string) => void;
  accent: string;
  isAurora: boolean;
}) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = openId === item.id;
        return (
          <motion.div
            key={item.id}
            id={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.04 }}
            className="rounded-2xl border transition-colors duration-200 overflow-hidden"
            style={{
              borderColor: isOpen ? `${accent}45` : undefined,
              background: isOpen
                ? isAurora
                  ? "rgba(168,85,247,0.06)"
                  : "rgba(226,107,61,0.04)"
                : isAurora
                ? "rgba(255,255,255,0.025)"
                : "var(--card)",
            }}
          >
            <button
              onClick={() => onToggle(item.id)}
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
                className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-colors"
                style={{
                  background: isOpen ? `${accent}18` : "transparent",
                  borderColor: isOpen ? `${accent}60` : "transparent",
                }}
              >
                <ChevronDown className="w-4 h-4" style={{ color: isOpen ? accent : undefined }} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  <div className="px-6 pb-6">
                    <div className="h-px w-full mb-4" style={{ background: `${accent}20` }} />
                    <p className="text-muted-foreground leading-relaxed text-sm">{item.a}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
