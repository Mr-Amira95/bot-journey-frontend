import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useStyle } from "@/context/StyleContext";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoDark from "@assets/logo_dark_(2)_1777984016224.png";
import logoLight from "@assets/logo_light_(2)_1777984016225.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const [location] = useLocation();

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/projects", label: t("nav.projects") },
    { href: "/blog", label: t("nav.blog") },
    { href: "/contact", label: t("nav.contactUs") },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : theme;

  // These pages always have a dark background regardless of user theme preference
  const isAlwaysDarkPage = location.startsWith("/blog") || location.startsWith("/databricks");
  const isDark = resolvedTheme === "dark" || isAurora || isAlwaysDarkPage;
  const logoSrc = isDark ? logoDark : logoLight;

  const accentColor = isAurora ? "#a855f7" : "#E26B3D";
  const accentGlow = isAurora ? "rgba(168,85,247,0.4)" : "rgba(226,107,61,0.4)";

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href);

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
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src={logoSrc}
                alt="BotJourney — Certified Databricks Partner"
                className="h-8 w-auto"
              />
              <span className="font-semibold text-lg tracking-tight hidden sm:block text-foreground" style={{ fontFamily: "'Spectral', serif" }}>
                BotJourney<span style={{ color: accentColor }}>.</span>
              </span>
            </Link>

            <Link
              href="/databricks"
              className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide border transition-opacity hover:opacity-80"
              style={{ background: "rgba(255,54,33,0.08)", borderColor: "rgba(255,54,33,0.25)", color: "#FF3621" }}
            >
              <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              {t("nav.databricks")}
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6 lg:gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors relative group"
                style={{ color: isActive(link.href) ? accentColor : undefined }}
              >
                <span className={isActive(link.href) ? "" : "text-muted-foreground group-hover:text-foreground transition-colors"}>
                  {link.label}
                </span>
                <span
                  className="absolute -bottom-0.5 start-0 h-0.5 transition-all duration-300"
                  style={{
                    background: accentColor,
                    width: isActive(link.href) ? "100%" : "0%",
                  }}
                />
                {!isActive(link.href) && (
                  <span
                    className="absolute -bottom-0.5 start-0 w-0 h-0.5 group-hover:w-full transition-all duration-300"
                    style={{ background: accentColor }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              data-testid="btn-toggle-lang"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-bold uppercase hover:bg-muted/50 transition-colors text-foreground"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentColor }} />
              {language === "en" ? "AR" : "EN"}
            </button>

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

            <Link href="/databricks">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: `0 0 20px ${accentGlow}` }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center px-5 py-2.5 text-white font-semibold rounded-xl text-sm shadow-md transition-shadow"
                style={
                  isAurora
                    ? { background: "linear-gradient(135deg, #a855f7, #06b6d4)" }
                    : { background: "#E26B3D", boxShadow: "0 4px 15px rgba(226,107,61,0.25)" }
                }
                data-testid="btn-book-demo-nav"
              >
                {t("nav.bookDemo")}
              </motion.button>
            </Link>

            <button
              className="lg:hidden w-9 h-9 rounded-lg border border-border flex items-center justify-center text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="btn-mobile-menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[60px] inset-x-0 z-30 bg-background/95 backdrop-blur-xl border-b border-border shadow-lg lg:hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-3 px-2 font-medium transition-colors rounded-lg hover:bg-muted/50"
                  style={{ color: isActive(link.href) ? accentColor : undefined }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border my-2" />
              <Link
                href="/databricks"
                className="py-3 px-2 font-medium flex items-center gap-2 rounded-lg hover:bg-muted/50"
                style={{ color: "#FF3621" }}
              >
                <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                {t("nav.databricks")}
              </Link>
              <Link href="/databricks">
                <button
                  className="mt-2 w-full py-3 text-white font-semibold rounded-xl text-sm"
                  style={
                    isAurora
                      ? { background: "linear-gradient(135deg, #a855f7, #06b6d4)" }
                      : { background: "#E26B3D" }
                  }
                  data-testid="btn-book-demo-mobile"
                >
                  {t("nav.bookDemo")}
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
