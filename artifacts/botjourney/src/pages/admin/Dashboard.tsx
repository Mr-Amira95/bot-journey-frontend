import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { LogOut, LayoutDashboard } from "lucide-react";
import { adminSession, type AdminUser } from "@/lib/adminApi";

const logoUrl = `${import.meta.env.BASE_URL}logo.png`;

export default function AdminDashboard() {
  const [, navigate] = useLocation();
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    const session = adminSession.get();
    if (!session) {
      navigate("/admin");
      return;
    }
    setAdmin(session.admin);
  }, [navigate]);

  const handleLogout = () => {
    adminSession.clear();
    navigate("/admin");
  };

  if (!admin) return null;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#060d1f" }}>
      {/* Top bar */}
      <header
        className="flex items-center justify-between px-8 py-4 border-b"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <img src={logoUrl} alt="BotJourney" className="h-8 w-auto" />
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm font-semibold text-white">{admin.name}</p>
            <p className="text-xs text-white/40">{admin.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(226,107,61,0.12)", border: "1.5px solid rgba(226,107,61,0.3)" }}
          >
            <LayoutDashboard className="w-8 h-8" style={{ color: "#E26B3D" }} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Spectral', serif" }}>
            Welcome, {admin.name.split(" ").pop()}
          </h1>
          <p className="text-white/40 text-sm">
            Dashboard coming soon. You are successfully signed in.
          </p>
        </div>
      </div>
    </div>
  );
}
