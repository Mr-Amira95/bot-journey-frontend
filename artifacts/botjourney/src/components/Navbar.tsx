import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#platform", label: t("nav.platform") },
    { href: "#use-cases", label: t("nav.useCases") },
    { href: "#how-it-works", label: t("nav.howItWorks") },
    { href: "#mobile", label: t("nav.mobile") },
  ];

  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : theme;

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
        data-testid="navbar"
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="BotJourney"
              className="h-8 w-auto"
            />
            <span className="font-bold text-lg tracking-tight hidden sm:block text-foreground">
              BotJourney<span className="text-[#fd7112]">.</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 start-0 w-0 h-0.5 bg-[#fd7112] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              data-testid="btn-toggle-lang"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold uppercase hover:bg-muted/50 transition-colors text-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#fd7112]" />
              {language === "en" ? "AR" : "EN"}
            </button>

            {/* Theme toggle */}
            <button
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              data-testid="btn-toggle-theme"
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors text-foreground"
            >
              <AnimatePresence mode="wait">
                {resolvedTheme === "dark" ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Sun className="h-4 w-4" />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Moon className="h-4 w-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Book Demo CTA */}
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: "0 0 20px rgba(253,113,18,0.4)" }}
              whileTap={{ scale: 0.97 }}
              className="hidden sm:flex items-center px-5 py-2.5 bg-[#fd7112] text-white font-semibold rounded-xl text-sm shadow-md shadow-[#fd7112]/20 transition-shadow"
              data-testid="btn-book-demo-nav"
            >
              {t("nav.bookDemo")}
            </motion.button>

            {/* Mobile hamburger */}
            <button
              className="md:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="btn-mobile-menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] inset-x-0 z-30 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg md:hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-foreground font-medium hover:text-[#fd7112] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button className="mt-2 w-full py-3 bg-[#fd7112] text-white font-semibold rounded-xl text-sm" data-testid="btn-book-demo-mobile">
                {t("nav.bookDemo")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
