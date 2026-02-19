import { useState, useEffect } from "react";
import { Outlet, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Home, ClipboardList, UserCheck, Upload, History, ShieldCheck, LogOut, FileText, BarChart3, Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/schemes", label: "Schemes", icon: ClipboardList },
  { to: "/profile", label: "Eligibility", icon: UserCheck },
  { to: "/upload", label: "Upload PDF", icon: Upload },
  { to: "/verify", label: "AI Verification", icon: ShieldCheck },
  { to: "/process", label: "Process Status", icon: BarChart3 },
  { to: "/history", label: "Activity History", icon: History },
];

export default function Layout() {
  const { setIsLoggedIn, username } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/");
  };

  return (
    <div className="flex flex-col h-screen bg-slate-100">
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-primary-dark text-white shadow shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen((o) => !o)}
            className="md:hidden p-2 -ml-1 rounded-lg hover:bg-white/10 transition"
            aria-label={sidebarOpen ? "Close menu" : "Open menu"}
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex items-center gap-2">
            <FileText className="w-7 h-7 text-white/90 shrink-0" />
            <span className="font-bold text-lg">Government Docu-Agent</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-white/80 hidden sm:inline">Hi, {username}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-red-400/80 text-red-200 hover:bg-red-500/20 font-medium text-sm transition"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {/* Backdrop on mobile when sidebar open */}
        {sidebarOpen && (
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden fixed inset-0 z-30 bg-slate-900/50 transition"
            aria-label="Close menu"
          />
        )}

        {/* Sidebar: overlay on mobile, static on desktop */}
        <nav
          className={`
            fixed md:relative inset-y-0 left-0 z-40 w-56 shrink-0 bg-slate-800 text-slate-300 flex flex-col py-4
            transform transition-transform duration-200 ease-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
          `}
          style={{ top: "53px" }}
        >
          <div className="pt-2 md:pt-0" />
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/" || to === "/schemes"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-slate-700 hover:text-white"
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>

        <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 md:p-8 bg-slate-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
