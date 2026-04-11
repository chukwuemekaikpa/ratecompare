"use client";

import { motion } from "framer-motion";
import { cn, formatRate } from "@/lib/utils";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import type { ReliabilityScore } from "@/types";

interface MockProduct {
  institution: string;
  name: string;
  rate: number;
  rateLabel: string;
  amount: string;
  badge: ReliabilityScore;
}

interface PhoneMockupProps {
  variant: "iphone" | "android";
  products: MockProduct[];
  className?: string;
  delay?: number;
}

export function PhoneMockup({
  variant,
  products,
  className,
  delay = 0,
}: PhoneMockupProps) {
  const isIphone = variant === "iphone";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={cn("relative", className)}
      style={{
        perspective: "1000px",
      }}
    >
      {/* 3D wrapper */}
      <div
        style={{
          transform: isIphone
            ? "rotateY(-8deg) rotateX(2deg)"
            : "rotateY(8deg) rotateX(2deg)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Phone frame */}
        <div
          className={cn(
            "relative bg-card overflow-hidden",
            "border-[3px] border-gray-800 dark:border-gray-600",
            isIphone
              ? "w-[180px] h-[360px] sm:w-[220px] sm:h-[440px] rounded-[30px] sm:rounded-[36px]"
              : "w-[170px] h-[350px] sm:w-[210px] sm:h-[430px] rounded-[22px] sm:rounded-[28px]",
            "shadow-[0_20px_60px_rgba(0,0,0,0.25)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
          )}
        >
          {/* Reflective edge highlight */}
          <div
            className={cn(
              "absolute inset-0 pointer-events-none z-20",
              isIphone
                ? "rounded-[28px] sm:rounded-[34px]"
                : "rounded-[20px] sm:rounded-[26px]",
              "bg-gradient-to-br from-white/10 via-transparent to-transparent"
            )}
          />

          {/* Status bar */}
          <div className="h-10 bg-background flex items-center justify-between px-5 relative z-10">
            <span className="text-[9px] font-medium text-text-secondary">
              9:41
            </span>
            <div className="flex items-center gap-1">
              <div className="w-3 h-1.5 rounded-sm bg-text-secondary opacity-50" />
              <div className="w-3 h-1.5 rounded-sm bg-text-secondary opacity-50" />
              <div className="w-5 h-2.5 rounded-sm border border-text-secondary opacity-50" />
            </div>
          </div>

          {/* Notch (iPhone) or camera (Android) */}
          {isIphone ? (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90px] h-[24px] bg-gray-900 dark:bg-gray-700 rounded-b-2xl z-30" />
          ) : (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gray-800/30 dark:bg-gray-600/30 z-30" />
          )}

          {/* App content */}
          <div className="px-3 pt-2 pb-4 bg-background h-full overflow-hidden">
            {/* Mini header */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="w-5 h-5 rounded-md bg-brand flex items-center justify-center">
                <span className="text-white font-bold text-[7px]">RC</span>
              </div>
              <span className="text-[9px] font-semibold text-foreground">
                RateCompare
              </span>
            </div>

            {/* Category label */}
            <p className="text-[8px] font-semibold text-text-secondary uppercase tracking-wider mb-2">
              {isIphone ? "Fixed Deposits" : "Savings"}
            </p>

            {/* Product cards with animated rates */}
            <div className="space-y-2">
              {products.map((product, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: delay + 0.3 + i * 0.15 }}
                  className="bg-card rounded-lg p-2.5 border border-border shadow-sm"
                >
                  <div className="flex items-start justify-between mb-1.5">
                    <div>
                      <p className="text-[8px] text-text-secondary">
                        {product.institution}
                      </p>
                      <p className="text-[9px] font-semibold text-foreground leading-tight">
                        {product.name}
                      </p>
                    </div>
                    <ReliabilityBadge score={product.badge} size="sm" />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <motion.span
                        className="text-sm font-bold text-brand"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.5,
                          delay: delay + 0.6 + i * 0.2,
                          ease: "easeOut",
                        }}
                      >
                        {formatRate(product.rate)}
                      </motion.span>
                      <span className="text-[7px] text-text-secondary ml-0.5">
                        {product.rateLabel}
                      </span>
                    </div>
                    <span className="text-[8px] text-text-secondary">
                      Min: {product.amount}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mini gate teaser */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.9 }}
              className="mt-2 py-2 text-center"
            >
              <p className="text-[8px] font-medium text-brand">
                + 87 more products
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
