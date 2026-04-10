"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useTheme } from "@/components/providers/theme-provider";
import { Sun, Moon, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    { value: "light" as const, label: "Light", icon: Sun },
    { value: "dark" as const, label: "Dark", icon: Moon },
    { value: "system" as const, label: "System", icon: Monitor },
  ];

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-6">
        Account
      </h1>

      {/* Not logged in state */}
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
