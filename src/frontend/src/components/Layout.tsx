import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  FileBarChart2,
  LogOut,
  Search,
  Trash2,
  UserPlus,
} from "lucide-react";
import { motion } from "motion/react";

interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  ocid: string;
}

const navItems: NavItem[] = [
  {
    to: "/dashboard/new",
    label: "New Patient",
    icon: <UserPlus size={20} />,
    ocid: "nav.new_patient.link",
  },
  {
    to: "/dashboard/reports",
    label: "Reports",
    icon: <FileBarChart2 size={20} />,
    ocid: "nav.reports.link",
  },
  {
    to: "/dashboard/search",
    label: "Search",
    icon: <Search size={20} />,
    ocid: "nav.search.link",
  },
  {
    to: "/dashboard/delete",
    label: "Delete Patient",
    icon: <Trash2 size={20} />,
    ocid: "nav.delete.link",
  },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { clear, isAuthenticated } = useInternetIdentity();
  const queryClient = useQueryClient();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const handleLogout = () => {
    clear();
    queryClient.clear();
  };

  const isActive = (path: string) =>
    currentPath === path || currentPath.startsWith(path);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <aside
        className="hidden md:flex flex-col w-64 bg-[oklch(0.97_0.02_260)] border-r border-border shrink-0"
        data-ocid="sidebar.panel"
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-sm">
            <Activity size={18} className="text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-primary text-lg tracking-tight">
            HealthRisk AI
          </span>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={item.ocid}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
                isActive(item.to)
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-foreground hover:bg-[oklch(0.93_0.04_260)] hover:text-primary"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        {isAuthenticated && (
          <div className="px-3 pb-5 pt-2 border-t border-border">
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="sidebar.logout.button"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-smooth"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top bar (desktop) */}
        <header className="hidden md:flex items-center justify-between px-6 py-4 bg-card border-b border-border shadow-sm">
          <h1 className="font-display font-bold text-primary text-lg tracking-tight">
            AI in Healthcare – Risk Assessment System
          </h1>
        </header>

        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-card border-b border-border shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Activity size={16} className="text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-primary text-base">
              HealthRisk AI
            </span>
          </div>
          {isAuthenticated && (
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="mobile.logout.button"
              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-smooth"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          )}
        </header>

        {/* Page Content */}
        <motion.main
          key={currentPath}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
          className="flex-1 p-4 md:p-6 pb-24 md:pb-6"
        >
          {children}
        </motion.main>

        {/* Footer */}
        <footer className="hidden md:flex items-center justify-center py-3 bg-muted/40 border-t border-border text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </footer>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-4 left-4 right-4 z-50 bg-card border border-border rounded-2xl shadow-lg flex items-center justify-around px-2 py-2"
        data-ocid="mobile.bottom_nav.panel"
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            data-ocid={`mobile.${item.ocid}`}
            aria-label={item.label}
            className={`flex flex-col items-center justify-center p-3 rounded-xl transition-smooth min-w-[44px] min-h-[44px] ${
              isActive(item.to)
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-primary hover:bg-secondary"
            }`}
          >
            {item.icon}
          </Link>
        ))}
        {isAuthenticated && (
          <button
            type="button"
            onClick={handleLogout}
            data-ocid="mobile.nav.logout.button"
            aria-label="Logout"
            className="flex flex-col items-center justify-center p-3 rounded-xl transition-smooth text-destructive hover:bg-destructive/10 min-w-[44px] min-h-[44px]"
          >
            <LogOut size={20} />
          </button>
        )}
      </nav>
    </div>
  );
}
