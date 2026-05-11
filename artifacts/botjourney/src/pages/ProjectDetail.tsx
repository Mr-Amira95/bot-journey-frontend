import { useRef } from "react";
import { Link, useParams } from "wouter";
import { motion, useInView } from "framer-motion";
import { PageSEO } from "@/components/PageSEO";
import { useStyle } from "@/context/StyleContext";
import { useLanguage } from "@/context/LanguageContext";
import { contentStore } from "@/lib/contentStore";
import {
  Building2, Landmark, HeartPulse, Home, ShoppingBag, Zap,
  ChevronLeft, ArrowRight, CheckCircle2, TrendingUp,
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  gov: Landmark,
  bank: Building2,
  health: HeartPulse,
  realestate: Home,
  retail: ShoppingBag,
  energy: Zap,
};

const MOCK_BG_MAP: Record<string, string> = {
  gov: "from-orange-900/40 via-slate-900/60 to-slate-950",
  bank: "from-blue-950/60 via-slate-900/60 to-slate-950",
  health: "from-emerald-900/40 via-slate-900/60 to-slate-950",
  realestate: "from-purple-900/40 via-slate-900/60 to-slate-950",
  retail: "from-rose-900/30 via-slate-900/60 to-slate-950",
  energy: "from-sky-900/40 via-slate-900/60 to-slate-950",
};

function DashboardMock({ color, bg }: { color: string; bg: string }) {
  const chart = [58, 72, 81, 88, 94];
  return (
    <div className="w-full rounded-2xl overflow-hidden relative" style={{ background: "#0c111d", aspectRatio: "16/9" }}>
      <div className={`absolute inset-0 bg-gradient-to-br ${bg}`} />
      <div className="relative flex items-center gap-1.5 px-4 py-2 border-b" style={{ background: "rgba(255,255,255,0.03)", borderColor: color + "20" }}>
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        <div className="flex-1 mx-3 h-5 rounded-full flex items-center px-3" style={{ background: "rgba(255,255,255,0.05)" }}>
          <span className="text-[10px] text-white/20">app.botjourney.ai/dashboard</span>
        </div>
      </div>
      <div className="relative flex h-full p-4 gap-3">
        <div className="flex flex-col gap-2 w-1/3">
          {[["Revenue", "+23%"], ["Efficiency", "94%"], ["Integrations", "47"]].map(([lbl, val]) => (
            <div key={lbl} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${color}20` }}>
              <div className="text-[10px] text-white/30 mb-1">{lbl}</div>
              <div className="text-lg font-black" style={{ color, fontFamily: "'Spectral', serif" }}>{val}</div>
            </div>
          ))}
        </div>
        <div className="flex-1 rounded-xl p-3 flex flex-col" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${color}15` }}>
          <div className="text-[10px] text-white/30 mb-2">Performance over time</div>
          <div className="flex-1 flex items-end gap-1">
            {chart.map((v, i) => (
              <div key={i} className="flex-1 rounded-t" style={{ height: `${v}%`, background: i === chart.length - 1 ? color : color + "50", transition: "height 0.3s" }} />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-3 right-4 text-[10px] font-medium" style={{ color: "rgba(255,255,255,0.15)", fontFamily: "'DM Mono', monospace" }}>
        Client branding redacted
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params.id ?? "";
  const { style } = useStyle();
  const { language } = useLanguage();
  const isAurora = style === "aurora";
  const isRTL = language === "ar";
  const accentColor = isAurora ? "#a855f7" : "#E26B3D";

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const bodyRef = useRef<HTMLDivElement>(null);
  const bodyInView = useInView(bodyRef, { once: true, margin: "-80px" });

  // Get project from contentStore (falls back to defaults)
  const { items } = contentStore.get("projects");
  const project = items.find(p => p.id === id);

  const Icon = ICON_MAP[id] ?? Landmark;
  const mockBg = MOCK_BG_MAP[id] ?? "from-slate-900/60 to-slate-950";

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center" dir={isRTL ? "rtl" : "ltr"}>
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Project not found.</p>
          <Link href="/projects" className="text-primary hover:underline font-medium">← Back to Projects</Link>
        </div>
      </div>
    );
  }

  const color = project.color || accentColor;

  return (
    <div className="min-h-screen bg-background" dir={isRTL ? "rtl" : "ltr"}>
      <PageSEO
        title={`${project.title} — BotJourney Projects`}
        description={project.description}
        canonical={`/projects/${project.id}`}
      />

      <main className="pt-28 pb-24">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">

          {/* Back nav */}
          <div className="mb-8">
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ChevronLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>

          {/* Hero */}
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-full text-sm font-semibold border"
                style={{ background: color + "12", borderColor: color + "30", color }}>
                <Icon className="w-4 h-4" />
                {project.industry}
              </div>
              <span className="text-sm text-muted-foreground">🇸🇦 {project.location}</span>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ms-auto"
                style={{ background: "rgba(255,54,33,0.06)", borderColor: "rgba(255,54,33,0.2)", color: "#FF3621" }}>
                <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                Powered by Databricks
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground mb-6 leading-tight" style={{ fontFamily: "'Spectral', serif" }}>
              {project.title}
            </h1>

            {/* Outcome stat */}
            <div className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl border mb-8"
              style={{ background: color + "08", borderColor: color + "20" }}>
              <div>
                <div className="text-4xl font-black leading-none mb-1" style={{ color, fontFamily: "'Spectral', serif" }}>
                  {project.outcomeValue}
                </div>
                <div className="text-sm text-muted-foreground">{project.outcomeLabel}</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="w-4 h-4" style={{ color }} />
                Measured outcome delivered
              </div>
            </div>
          </motion.div>

          {/* Media / Dashboard Mock */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mb-14"
          >
            {project.mediaUrl ? (
              <img
                src={project.mediaUrl}
                alt={project.title}
                className="w-full rounded-2xl object-cover border border-border shadow-2xl"
                style={{ maxHeight: 520 }}
              />
            ) : (
              <DashboardMock color={color} bg={mockBg} />
            )}
          </motion.div>

          {/* Body content */}
          <motion.div
            ref={bodyRef}
            initial={{ opacity: 0, y: 30 }}
            animate={bodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-12"
          >
            {/* Description */}
            <div className="lg:col-span-2">
              <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
                About This Project
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base mb-8">
                {project.description}
              </p>

              {project.features.length > 0 && (
                <>
                  <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "'Spectral', serif" }}>
                    Key Capabilities Delivered
                  </h2>
                  <div className="space-y-3">
                    {project.features.map((f, i) => (
                      <motion.div
                        key={f}
                        initial={{ opacity: 0, x: -16 }}
                        animate={bodyInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color }} />
                        <span className="text-foreground text-sm leading-relaxed">{f}</span>
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="rounded-2xl p-6 border border-border" style={{ background: color + "06" }}>
                <h3 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">Project Details</h3>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Industry</div>
                    <div className="text-sm font-medium text-foreground">{project.industry}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Location</div>
                    <div className="text-sm font-medium text-foreground">🇸🇦 {project.location}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Key Outcome</div>
                    <div className="text-xl font-black" style={{ color, fontFamily: "'Spectral', serif" }}>
                      {project.outcomeValue}
                    </div>
                    <div className="text-xs text-muted-foreground">{project.outcomeLabel}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">Platform</div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: "#FF3621" }}>
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                      Databricks Lakehouse
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl p-6 border border-border" style={{ background: "hsl(var(--card))" }}>
                <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                  Client identity is kept confidential. Details available under NDA for qualified prospects.
                </p>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white font-semibold text-sm"
                    style={{ background: color }}
                  >
                    Request Reference Call
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={bodyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-20 rounded-2xl p-10 text-center border border-border"
            style={{ background: color + "06" }}
          >
            <h2 className="text-2xl font-black text-foreground mb-3" style={{ fontFamily: "'Spectral', serif" }}>
              Ready to Build Something Like This?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm leading-relaxed">
              We can replicate this kind of platform for your organisation — fully customised, fully branded, live in weeks.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white font-semibold text-sm"
                  style={{ background: color }}
                >
                  Book a Free Demo
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
              <Link href="/projects">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm border border-border text-foreground hover:bg-muted/50 transition-colors"
                >
                  View All Projects
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
