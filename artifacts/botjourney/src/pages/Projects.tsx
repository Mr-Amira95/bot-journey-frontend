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
  {
    id: "gov", icon: Landmark, color: "#E26B3D", outcome: { value: "63%" },
    chart: [{ v: 58 }, { v: 72 }, { v: 81 }, { v: 94 }],
    mockBg: "from-orange-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#E26B3D",
  },
  {
    id: "bank", icon: Building2, color: "#4472CA", outcome: { value: "3.2×" },
    chart: [{ v: 62 }, { v: 78 }, { v: 85 }, { v: 97 }],
    mockBg: "from-blue-950/60 via-slate-900/60 to-slate-950",
    mockAccent: "#3b82f6",
  },
  {
    id: "health", icon: HeartPulse, color: "#2d9a6b", outcome: { value: "28%" },
    chart: [{ v: 55 }, { v: 67 }, { v: 76 }, { v: 88 }],
    mockBg: "from-emerald-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#2d9a6b",
  },
  {
    id: "realestate", icon: Home, color: "#7c5cbf", outcome: { value: "41%" },
    chart: [{ v: 60 }, { v: 70 }, { v: 79 }, { v: 91 }],
    mockBg: "from-purple-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#a855f7",
  },
  {
    id: "retail", icon: ShoppingBag, color: "#E26B3D", outcome: { value: "19%" },
    chart: [{ v: 65 }, { v: 74 }, { v: 82 }, { v: 95 }],
    mockBg: "from-rose-900/30 via-slate-900/60 to-slate-950",
    mockAccent: "#f43f5e",
  },
  {
    id: "energy", icon: Zap, color: "#E26B3D", outcome: { value: "34%" },
    chart: [{ v: 52 }, { v: 66 }, { v: 80 }, { v: 92 }],
    mockBg: "from-sky-900/40 via-slate-900/60 to-slate-950",
    mockAccent: "#06b6d4",
  },
];

type ProjectItem = {
  id: string;
  icon: React.ElementType;
  color: string;
  mockAccent: string;
  mockBg: string;
  chart: { v: number }[];
  outcome: { value: string; label: string };
  industry: string;
  location: string;
  title: string;
  desc: string;
  features: string[];
};

function MockDashboard({ color, bg, chart }: { color: string; bg: string; chart: { v: number }[] }) {
  return (
    <div className="w-full aspect-[16/9] rounded-xl overflow-hidden relative" style={{ background: "#0c111d" }}>
      <div className={`absolute inset-0 bg-gradient-to-br ${bg}`} />

      {/* Browser chrome */}
      <div className="relative flex items-center gap-1.5 px-3 py-1.5 border-b" style={{ background: "rgba(255,255,255,0.03)", borderColor: color + "20" }}>
        <div className="w-2 h-2 rounded-full bg-red-500/60" />
        <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
        <div className="w-2 h-2 rounded-full bg-green-500/60" />
        <div className="flex-1 mx-2 h-3.5 rounded-full flex items-center px-2" style={{ background: "rgba(255,255,255,0.05)" }}>
          <span className="text-[8px] text-white/20">app.botjourney.ai</span>
        </div>
        <div className="flex items-center gap-1 pe-1">
          <div className="w-3 h-3 rounded-sm" style={{ background: color + "30" }} />
          <div className="w-8 h-1.5 rounded-sm" style={{ background: "rgba(255,255,255,0.10)" }} />
        </div>
      </div>

      {/* App body */}
      <div className="relative flex h-full overflow-hidden">
        <div className="w-10 flex-shrink-0 border-e" style={{ background: "rgba(255,255,255,0.02)", borderColor: "rgba(255,255,255,0.05)" }}>
          {[...Array(5)].map((_, j) => (
            <div key={j} className="mx-1.5 mt-1.5 h-3 rounded-sm" style={{ background: j === 1 ? color + "30" : "rgba(255,255,255,0.04)" }} />
          ))}
        </div>
        <div className="flex-1 p-2 space-y-1.5">
          <div className="grid grid-cols-3 gap-1">
            {[color, "#2d9a6b", "rgba(255,255,255,0.15)"].map((c, j) => (
              <div key={j} className="rounded p-1.5" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${c}20` }}>
                <div className="h-1 w-5 rounded mb-1" style={{ background: "rgba(255,255,255,0.07)" }} />
                <div className="h-2 w-7 rounded" style={{ background: c + "70" }} />
              </div>
            ))}
          </div>
          <div className="rounded p-1.5" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}15` }}>
            <div className="flex items-end gap-0.5 h-10">
              {chart.map((d, j) => (
                <div key={j} className="flex-1 rounded-t" style={{ height: `${d.v}%`, background: j === chart.length - 1 ? color : color + "50" }} />
              ))}
            </div>
          </div>
          <div className="space-y-0.5">
            {[...Array(2)].map((_, j) => (
              <div key={j} className="flex gap-1">
                <div className="flex-1 h-2 rounded" style={{ background: "rgba(255,255,255,0.05)" }} />
                <div className="w-5 h-2 rounded" style={{ background: color + "30" }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(3px)" }}>
        <div className="text-center">
          <div className="text-white font-semibold text-xs mb-1">View Case Study →</div>
          <div className="text-white/40 text-[10px]">Client branding redacted</div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`project-card-${project.id}`}
    >
      <Link href={`/projects/${project.id}`} style={{ textDecoration: "none", display: "block" }}>
        <div
          className="group rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          style={{ borderColor: project.mockAccent + "20" }}
        >
          {/* Screenshot mock */}
          <div className="p-3 bg-muted/30">
            <MockDashboard color={project.mockAccent} bg={project.mockBg} chart={project.chart} />
          </div>

          {/* Card content */}
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold"
                style={{ background: project.mockAccent + "15", color: project.mockAccent, border: `1px solid ${project.mockAccent}25` }}
              >
                <Icon className="w-3 h-3" />
                {project.industry}
              </span>
              <span className="text-[11px] text-muted-foreground">🇸🇦 {project.location}</span>
            </div>

            <h3 className="font-bold text-foreground mb-2 leading-snug">{project.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">{project.desc}</p>

            <div className="flex items-end justify-between pt-4 border-t border-border">
              <div>
                <div className="text-2xl font-black" style={{ color: project.mockAccent, fontFamily: "'Spectral', serif" }}>
                  {project.outcome.value}
                </div>
                <div className="text-xs text-muted-foreground">{project.outcome.label}</div>
              </div>
              <ul className="space-y-1 text-end">
                {project.features.slice(0, 2).map((f) => (
                  <li key={f} className="text-[11px] text-muted-foreground flex items-center gap-1.5 justify-end">
                    <span>{f}</span>
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.mockAccent + "70" }} />
                  </li>
                ))}
              </ul>
            </div>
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
