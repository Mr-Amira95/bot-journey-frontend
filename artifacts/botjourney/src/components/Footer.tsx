import { Link } from "wouter";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { useStyle } from "@/context/StyleContext";

export function Footer() {
  const { t } = useLanguage();
  const { theme } = useTheme();
  const { style } = useStyle();
  const isAurora = style === "aurora";
  const resolvedTheme =
    theme === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
      : theme;
  const isDark = resolvedTheme === "dark" || isAurora;

  const logoUrl = `${import.meta.env.BASE_URL}logo.png`;
  const logoFilter = isDark ? "none" : "brightness(0)";

  return (
    <footer className="bg-background border-t border-border py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <img
                src={logoUrl}
                alt="BotJourney — Certified Databricks Partner"
                className="h-8 w-auto"
                style={{ filter: logoFilter }}
              />
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-4">
              {t("footer.tagline")}
            </p>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border"
              style={{ background: "rgba(255,54,33,0.08)", borderColor: "rgba(255,54,33,0.3)", color: "#FF3621" }}
            >
              <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              {t("footer.officialPartner")}
            </div>
          </div>

          <div>
            <div className="font-semibold text-foreground mb-4 text-sm">{t("footer.navigate")}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">{t("footer.home")}</Link></li>
              <li><Link href="/projects" className="hover:text-foreground transition-colors">{t("footer.projects")}</Link></li>
              <li><Link href="/faq" className="hover:text-foreground transition-colors">{t("nav.faq")}</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">{t("footer.blog")}</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition-colors">{t("footer.contactUs")}</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold text-foreground mb-4 text-sm">{t("footer.company")}</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/databricks" className="hover:text-foreground transition-colors">
                  {t("footer.databricksPartner")}
                </Link>
              </li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("footer.about")}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("footer.careers")}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">{t("footer.copyright")}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-foreground transition-colors">{t("footer.terms")}</a>
            <a href="#" className="hover:text-foreground transition-colors">{t("footer.security")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
