import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Home, Zap, Building2, Star, HelpCircle,
  Megaphone, BookOpen, FolderKanban, Settings, LogOut, ChevronDown,
  ChevronRight, Menu, X, MessageSquare,
} from "lucide-react";
import { adminSession } from "@/lib/adminApi";

const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

const ACCENT = "#E26B3D";

type NavItem = {
  label: string;
  icon: React.ElementType;
  path?: string;
  children?: Omit<NavItem, "children">[];
};

const NAV: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard, path: "/admin/dashboard" },
  {
    label: "Homepage",
    icon: Home,
    children: [
      { label: "Hero Section", icon: Zap, path: "/admin/cms/hero" },
      { label: "How It Works", icon: ChevronRight, path: "/admin/cms/how-it-works" },
      { label: "Agentic AI", icon: ChevronRight, path: "/admin/cms/agentic-ai" },
      { label: "Industries", icon: Building2, path: "/admin/cms/industries" },
      { label: "Why BotJourney", icon: Star, path: "/admin/cms/why-us" },
      { label: "CTA Section", icon: Megaphone, path: "/admin/cms/cta" },
    ],
  },
  { label: "Blog Posts", icon: BookOpen, path: "/admin/cms/blog" },
  { label: "FAQ", icon: HelpCircle, path: "/admin/cms/faq" },
  { label: "Projects", icon: FolderKanban, path: "/admin/cms/projects" },
  { label: "Conversations", icon: MessageSquare, path: "/admin/conversations" },
  { label: "Settings", icon: Settings, path: "/admin/cms/settings" },
];

function NavLink({ item, depth = 0 }: { item: NavItem; depth?: number }) {
  const [location, navigate] = useLocation();
  const [open, setOpen] = useState(() =>
    item.children ? item.children.some(c => c.path && location.startsWith(c.path)) : false
  );
  const Icon = item.icon;
  const isActive = item.path ? location === item.path : false;
  const hasChildren = !!item.children;

  if (hasChildren) {
    const anyChildActive = item.children!.some(c => c.path && location.startsWith(c.path));
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all"
          style={{
            color: anyChildActive ? "#fff" : "rgba(255,255,255,0.5)",
            background: anyChildActive ? "rgba(255,255,255,0.06)" : "transparent",
            border: "none", cursor: "pointer", textAlign: "left",
          }}
        >
          <Icon className="w-4 h-4 flex-shrink-0" />
          <span className="flex-1 font-medium">{item.label}</span>
          {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ overflow: "hidden" }}
            >
              <div className="ml-3 mt-1 pl-3 space-y-0.5" style={{ borderLeft: "1px solid rgba(255,255,255,0.08)" }}>
                {item.children!.map(child => (
                  <NavLink key={child.path} item={child} depth={depth + 1} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <button
      onClick={() => navigate(item.path!)}
      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all"
      style={{
        color: isActive ? "#fff" : "rgba(255,255,255,0.45)",
        background: isActive ? `${ACCENT}20` : "transparent",
        border: "none", cursor: "pointer", textAlign: "left",
        borderLeft: isActive ? `2px solid ${ACCENT}` : "2px solid transparent",
        paddingLeft: isActive ? 10 : 12,
        fontWeight: isActive ? 600 : 400,
      }}
    >
      <Icon className="w-4 h-4 flex-shrink-0" style={{ color: isActive ? ACCENT : undefined }} />
      <span>{item.label}</span>
    </button>
  );
}

function Sidebar({ onClose }: { onClose?: () => void }) {
  const [, navigate] = useLocation();
  const session = adminSession.get();

  const handleLogout = () => {
    adminSession.clear();
    navigate("/admin");
  };

  return (
    <div className="flex flex-col h-full" style={{ background: "#0a1220", borderRight: "1px solid rgba(255,255,255,0.07)" }}>
      {/* Logo */}
      <div className="px-5 py-5 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="BotJourney" className="h-7 w-auto" />
          <span style={{ fontSize: 10, fontWeight: 700, color: ACCENT, background: `${ACCENT}15`, border: `1px solid ${ACCENT}30`, borderRadius: 20, padding: "2px 8px", letterSpacing: "0.06em" }}>
            ADMIN
          </span>
        </div>
        {onClose && (
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.4)", padding: 4 }}>
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em", padding: "0 12px 6px", textTransform: "uppercase" }}>Navigation</p>
        {NAV.slice(0, 1).map(item => <NavLink key={item.label} item={item} />)}

        <div className="pt-3">
          <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em", padding: "0 12px 6px", textTransform: "uppercase" }}>Website Content</p>
          {NAV.slice(1, 4).map(item => <NavLink key={item.label} item={item} />)}
        </div>

        <div className="pt-3">
          <p style={{ fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.08em", padding: "0 12px 6px", textTransform: "uppercase" }}>Configuration</p>
          {NAV.slice(4).map(item => <NavLink key={item.label} item={item} />)}
        </div>
      </nav>

      {/* User */}
      <div className="px-4 py-4" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: ACCENT }}>
            {session?.admin?.name?.[0] ?? "A"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{session?.admin?.name ?? "Admin"}</p>
            <p className="text-xs truncate" style={{ color: "rgba(255,255,255,0.35)" }}>{session?.admin?.email ?? ""}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.3)", padding: 4, borderRadius: 6 }}
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function AdminLayout({ children, title, actions }: { children: React.ReactNode; title?: string; actions?: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#060d1f" }}>
      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-[240px] flex-shrink-0 flex-col">
        <Sidebar />
      </div>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: "rgba(0,0,0,0.6)" }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[240px] lg:hidden"
            >
              <Sidebar onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-4 px-6 py-4 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg"
            style={{ background: "rgba(255,255,255,0.06)", border: "none", cursor: "pointer", color: "rgba(255,255,255,0.6)" }}
          >
            <Menu className="w-5 h-5" />
          </button>
          {title && <h1 className="text-white font-semibold text-lg flex-1">{title}</h1>}
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}

export function SaveBar({ onSave, onReset, saving, saved, dirty }: { onSave: () => void; onReset: () => void; saving?: boolean; saved?: boolean; dirty?: boolean }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 flex-shrink-0" style={{ borderTop: "1px solid rgba(255,255,255,0.07)", background: "#060d1f" }}>
      <div className="flex items-center gap-2">
        {dirty && !saved && (
          <span style={{ fontSize: 12, color: "rgba(255,200,100,0.8)", background: "rgba(255,200,100,0.1)", border: "1px solid rgba(255,200,100,0.2)", borderRadius: 20, padding: "2px 10px" }}>
            Unsaved changes
          </span>
        )}
        {saved && (
          <span style={{ fontSize: 12, color: "rgba(100,220,100,0.8)", background: "rgba(100,220,100,0.1)", border: "1px solid rgba(100,220,100,0.2)", borderRadius: 20, padding: "2px 10px" }}>
            ✓ Saved
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onReset}
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "8px 16px", color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 13 }}
        >
          Reset to Default
        </button>
        <button
          type="button"
          onClick={onSave}
          disabled={saving}
          style={{ background: ACCENT, border: "none", borderRadius: 10, padding: "8px 20px", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600, opacity: saving ? 0.7 : 1, boxShadow: `0 4px 14px ${ACCENT}40` }}
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
