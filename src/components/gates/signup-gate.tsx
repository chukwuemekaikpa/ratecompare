"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SignupGateProps {
  totalCount: number;
  visibleCount: number;
  category: string;
  className?: string;
}

export function SignupGate({
  totalCount,
  visibleCount,
  category,
  className,
}: SignupGateProps) {
  const hiddenCount = totalCount - visibleCount;

  if (hiddenCount <= 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className={cn(
        "relative overflow-hidden rounded-[14px] border border-border",
        "bg-gradient-to-b from-card via-card to-transparent",
        "p-6 text-center",
        className
      )}
    >
      {/* Gate content */}
      <div className="relative z-10">
        <p className="text-lg font-semibold text-foreground mb-2">
          + {hiddenCount} more {category.toLowerCase()} products available
        </p>
        <p className="text-sm text-text-secondary mb-4 max-w-sm mx-auto">
          Sign up for free to see all verified products, compare rates, and find the best deal for you.
        </p>

        {/* Social proof */}
        <p className="text-xs text-text-secondary mb-4">
          847 people compared {category.toLowerCase()} rates this week
        </p>

        <button className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-brand text-white font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98] min-h-[44px]">
          Sign Up Free to See All Products
        </button>

        <p className="text-[11px] text-text-secondary mt-3">
          No credit card required. Free forever.
        </p>
      </div>
    </motion.div>
  );
}
