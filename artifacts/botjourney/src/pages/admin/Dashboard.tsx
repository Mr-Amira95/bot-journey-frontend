import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { adminSession } from "@/lib/adminApi";
import { contentStore } from "@/lib/contentStore";
import { AdminLayout } from "./Layout";
import { motion } from "framer-motion";
import { Zap, Building2, HelpCircle, BookOpen, FolderKanban, Home, Star, Megaphone, Settings, ChevronRight } from "lucide-react";

const ACCENT = "#E26B3D";

const sections = [
  { label: "Hero Section", path: "/admin/cms/hero", icon: Zap, description: "Headline, subtitle, CTAs, KPI metrics" },
  { label: "How It Works", path: "/admin/cms/how-it-works", icon: Home, description: "4-step process cards" },
  { label: "Agentic AI", path: "/admin/cms/agentic-ai", icon: Zap, description: "Use cases and workflow steps" },
  { label: "Industries", path: "/admin/cms/industries", icon: Building2, description: "6 industry verticals and capabilities" },
  { label: "Why BotJourney", path: "/admin/cms/why-us", icon: Star, description: "Value propositions and stats" },
  { label: "FAQ Section", path: "/admin/cms/faq", icon: HelpCircle, description: "Questions and answers" },
  { label: "CTA Section", path: "/admin/cms/cta", icon: Megaphone, description: "Call-to-action copy and buttons" },
  { label: "Blog Posts", path: "/admin/cms/blog", icon: BookOpen, description: "Create and manage blog articles" },
  { label: "Projects", path: "/admin/cms/projects", icon: FolderKanban, description: "Client case studies and outcomes" },
  { label: "Settings", path: "/admin/cms/settings", icon: Settings, description: "Site name, contact info, social links" },
];

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [admin, setAdmin] = useState(adminSession.get()?.admin ?? null);

  useEffect(() => {
    const session = adminSession.get();
    if (!session) { navigate("/admin"); return; }
    setAdmin(session.admin);
  }, [navigate]);

  const blogCount = contentStore.get("blog").posts.length;
  const projectCount = contentStore.get("projects").items.length;
  const faqData = contentStore.get("faq");
  const faqCount = faqData.categories.reduce((sum, c) => sum + c.items.length, 0);

  if (!admin) return null;

  return (
    <AdminLayout title="Dashboard">
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Spectral', serif" }}>
            Welcome back, {admin.name.split(" ").pop()} 👋
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>Manage your website content from here.</p>
        </motion.div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.05 }} className="grid grid-cols-3 gap-4">
          {[
            { label: "Blog Posts", value: blogCount, icon: BookOpen },
            { label: "Projects", value: projectCount, icon: FolderKanban },
            { label: "FAQ Items", value: faqCount, icon: HelpCircle },
          ].map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "20px 24px" }}>
                <div className="flex items-center gap-3 mb-2">
                  <Icon className="w-4 h-4" style={{ color: ACCENT }} />
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{stat.label}</span>
                </div>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            );
          })}
        </motion.div>

        {/* Section grid */}
        <div>
          <h3 className="text-sm font-semibold mb-4" style={{ color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Content Sections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sections.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.button
                  key={s.path}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.03 }}
                  onClick={() => navigate(s.path)}
                  className="flex items-center gap-4 p-4 rounded-xl text-left transition-all group"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", cursor: "pointer" }}
                  whileHover={{ background: "rgba(255,255,255,0.06)", borderColor: `${ACCENT}30` }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: `${ACCENT}15`, border: `1px solid ${ACCENT}25`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon className="w-4 h-4" style={{ color: ACCENT }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">{s.label}</p>
                    <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{s.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-40 transition-opacity" style={{ color: "#fff" }} />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
