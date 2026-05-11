import { useRef } from "react";
import { PageSEO } from "@/components/PageSEO";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { useStyle } from "@/context/StyleContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  Building2, Landmark, HeartPulse, Home, ShoppingBag, Zap,
  ArrowRight, ChevronLeft, TrendingUp,
} from "lucide-react";

const projectsMeta = [
  { id: "gov", icon: Landmark, color: "#E26B3D", outcome: { value: "63%" } },
  { id: "bank", icon: Building2, color: "#4472CA", outcome: { value: "3.2×" } },
  { id: "health", icon: HeartPulse, color: "#2d9a6b", outcome: { value: "28%" } },
  { id: "realestate", icon: Home, color: "#7c5cbf", outcome: { value: "41%" } },
  { id: "retail", icon: ShoppingBag, color: "#E26B3D", outcome: { value: "19%" } },
  { id: "energy", icon: Zap, color: "#E26B3D", outcome: { value: "34%" } },
];

type ProjectItem = {
  id: string;
  icon: React.ElementType;
  color: string;
  outcome: { value: string; label: string };
  industry: string;
  location: string;
  title: string;
  desc: string;
  features: string[];
};

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`project-card-${project.id}`}
    >
      <Link href={`/projects/${project.id}`} style={{ textDecoration: "none", display: "block" }}>
        <div
          className="group rounded-2xl border border-border bg-card p-8 hover:shadow-xl transition-all duration-300 hover:scale-[1.01] cursor-pointer"
          style={{ borderColor: `${project.color}20` }}
        >
          <div className="flex items-start justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${project.color}18`, border: `1px solid ${project.color}30` }}>
                <Icon className="w-6 h-6" style={{ color: project.color }} />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: project.color }}>
                  {project.industry}
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  🇸🇦 {project.location}
                </div>
              </div>
            </div>
            <div className="text-end flex-shrink-0">
              <div className="text-2xl font-black" style={{ color: project.color, fontFamily: "'Spectral', serif" }}>
                {project.outcome.value}
              </div>
              <div className="text-xs text-muted-foreground">{project.outcome.label}</div>
            </div>
          </div>

          <h3 className="text-xl font-bold text-foreground mb-3" style={{ fontFamily: "'Spectral', serif" }}>
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{project.desc}</p>

          <div className="space-y-2">
            {project.features.map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.color }} />
                {f}
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border"
              style={{ background: "rgba(255,54,33,0.06)", borderColor: "rgba(255,54,33,0.2)", color: "#FF3621" }}>
              <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              Powered by Databricks
            </div>
            <span className="text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ color: project.color }}>
              View details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const { style } = useStyle();
  const { language, t } = useLanguage();
  const isAurora = style === "aurora";
  const isRTL = language === "ar";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const translatedItems = t("projects.items") as unknown as Array<{
    industry: string; location: string; title: string; desc: string;
    outcome: string; features: string[];
  }>;

  const projects: ProjectItem[] = projectsMeta.map((meta, i) => ({
    ...meta,
    industry: translatedItems[i]?.industry ?? "",
    location: translatedItems[i]?.location ?? "",
    title: translatedItems[i]?.title ?? "",
    desc: translatedItems[i]?.desc ?? "",
    outcome: { value: meta.outcome.value, label: translatedItems[i]?.outcome ?? "" },
    features: translatedItems[i]?.features ?? [],
  }));

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <PageSEO
        title="Projects — BotJourney | Enterprise Data Intelligence Case Studies"
        description="Explore BotJourney's portfolio of enterprise data intelligence projects across Government, Banking, Healthcare, Real Estate, Retail, and Energy sectors in Saudi Arabia."
        canonical="/projects"
      />

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mb-4">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-4 h-4" />
              {t("nav.backToHome")}
            </Link>
          </div>

          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-16 max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-sm font-medium border"
              style={{ background: `${accentColor}10`, borderColor: `${accentColor}25`, color: accentColor }}>
              <TrendingUp className="w-3.5 h-3.5" />
              {t("projects.badge")}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
              {t("projects.heading")}<br />
              <span style={{ color: accentColor }}>{t("projects.headingHighlight")}</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("projects.subheading")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-20 rounded-2xl p-10 text-center border border-border"
            style={{ background: `${accentColor}06` }}
          >
            <h2 className="text-2xl font-black text-foreground mb-3" style={{ fontFamily: "'Spectral', serif" }}>
              {t("projects.ctaTitle")}
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm leading-relaxed">
              {t("projects.ctaDesc")}
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold text-sm"
                style={{ background: accentColor }}
              >
                {t("projects.ctaButton")}
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
