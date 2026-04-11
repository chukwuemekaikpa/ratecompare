"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/theme-provider";
import { BrandLogo } from "@/components/layout/brand-logo";
import {
  LayoutDashboard,
  Package,
  Building2,
  Newspaper,
  ShieldCheck,
  Users,
  RefreshCw,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";
import { adminLogout } from "@/app/actions/auth";

const sidebarItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/products", icon: Package, label: "Products" },
  { href: "/admin/institutions", icon: Building2, label: "Institutions" },
  { href: "/admin/news", icon: Newspaper, label: "News" },
  { href: "/admin/verification", icon: ShieldCheck, label: "Verification" },
  { href: "/admin/users", icon: Users, label: "Users" },
  { href: "/admin/refresh", icon: RefreshCw, label: "Data Refresh" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  // Don't render admin chrome on login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleLogout = async () => {
    await adminLogout();
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-card border-r border-border flex-shrink-0">
        <div className="flex items-center gap-2 px-4 h-16 border-b border-border">
          <BrandLogo size="sm" href="/admin" />
          <span className="text-xs font-medium text-text-secondary ml-auto">
            Admin
          </span>
        </div>
        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {sidebarItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-sm font-medium transition-colors",
                  isActive
                    ? "bg-brand-light text-brand"
                    : "text-text-secondary hover:text-foreground hover:bg-subtle"
                )}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-border space-y-1">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-[10px] text-xs text-text-secondary hover:text-foreground hover:bg-subtle transition-colors"
          >
            {resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            {resolvedTheme === "dark" ? "Light Mode" : "Dark Mode"}
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-2 rounded-[10px] text-xs text-text-secondary hover:text-foreground hover:bg-subtle transition-colors"
          >
            Back to site
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-[10px] text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="flex items-center gap-2 px-4 h-14">
          <BrandLogo size="sm" href="/admin" showText={false} />
          <span className="text-xs font-medium text-text-secondary">Admin</span>
          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-subtle transition-colors"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? (
                <Sun size={16} />
              ) : (
                <Moon size={16} />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-red-500"
              aria-label="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar px-2 pb-2 gap-1">
          {sidebarItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                  isActive
                    ? "bg-brand text-white"
                    : "bg-subtle text-text-secondary"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 md:overflow-auto">
        <div className="pt-24 md:pt-0">{children}</div>
      </div>
    </div>
  );
}
