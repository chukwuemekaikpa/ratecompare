"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "@/components/providers/theme-provider";
import { useAuth } from "@/components/providers/auth-provider";
import { logout } from "@/app/actions/auth";
import { Sun, Moon, Monitor, User, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  const { theme, setTheme } = useTheme();
  const { user, loading, refresh } = useAuth();
  const router = useRouter();

  const themeOptions = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ];

  const handleLogout = async () => {
    await logout();
    await refresh();
    router.push("/");
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
        Account
      </h1>

      {!loading && user ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-6 mb-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center">
              <User size={20} className="text-brand" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {user.name}
              </h2>
              <p className="text-sm text-text-secondary">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-brand-light text-brand font-medium capitalize">
              {user.tier} plan
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors min-h-[44px]"
          >
            <LogOut size={16} />
            Log out
          </button>
        </motion.div>
      ) : !loading ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-6 text-center mb-6"
        >
          <h2 className="text-lg font-semibold text-foreground mb-2">
            Sign in to your account
          </h2>
          <p className="text-sm text-text-secondary mb-4">
            Access your saved products, comparisons, and rate alerts
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
            >
              Log In
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-border text-foreground text-sm font-medium hover:bg-subtle transition-all min-h-[44px]"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      ) : null}

      {/* Theme selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-6"
      >
        <h3 className="text-sm font-semibold text-foreground mb-4">
          Appearance
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={cn(
                "flex flex-col items-center gap-1.5 py-3 rounded-[14px] border transition-all min-h-[44px]",
                theme === value
                  ? "border-brand bg-brand-light text-brand"
                  : "border-border text-text-secondary hover:border-brand/30"
              )}
            >
              <Icon size={18} />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
