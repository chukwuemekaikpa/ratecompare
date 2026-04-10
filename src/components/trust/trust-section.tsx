"use client";

import { motion } from "framer-motion";
import { ReliabilityBadge } from "./reliability-badge";
import type { ReliabilityScore } from "@/types";
import { RELIABILITY_CONFIG } from "@/types";

const badges: ReliabilityScore[] = ["A", "B", "C", "D"];

const stairColors: Record<ReliabilityScore, { bg: string; border: string; glow: string }> = {
  A: {
    bg: "bg-green-50 dark:bg-green-950/30",
    border: "border-green-200 dark:border-green-800",
    glow: "shadow-green-100/50 dark:shadow-green-900/20",
  },
  B: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
    glow: "shadow-blue-100/50 dark:shadow-blue-900/20",
  },
  C: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
    glow: "shadow-amber-100/50 dark:shadow-amber-900/20",
  },
  D: {
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200 dark:border-red-800",
    glow: "shadow-red-100/50 dark:shadow-red-900/20",
  },
};

const regulators = [
  { name: "CBN", label: "Central Bank of Nigeria" },
  { name: "SEC", label: "Securities & Exchange Commission" },
  { name: "NDIC", label: "Nigeria Deposit Insurance Corp" },
  { name: "FCCPC", label: "Federal Competition & Consumer Protection" },
];

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 bg-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Every listing is verified
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto leading-relaxed">
            We verify every product against CBN, SEC, and NDIC regulatory
            databases. Our reliability scores help you make confident decisions.
          </p>
        </motion.div>

        {/* Staircase hierarchy */}
        <div className="max-w-3xl mx-auto mb-12">
          <div className="flex flex-col items-start gap-3">
            {badges.map((score, i) => {
              const config = RELIABILITY_CONFIG[score];
              const colors = stairColors[score];
              const widthPercent = 100 - i * 15;

              return (
                <motion.div
                  key={score}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.12 }}
                  whileHover={{ scale: 1.02, x: 4 }}
                  className={`
                    flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4 rounded-[14px]
                    border ${colors.border} ${colors.bg}
                    shadow-md ${colors.glow}
                    transition-all duration-300 cursor-default
                  `}
                  style={{ width: `${widthPercent}%`, minWidth: "280px" }}
                >
                  <ReliabilityBadge score={score} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm sm:text-base font-semibold text-foreground">
                      {config.label}
                    </p>
                    <p className="text-xs text-text-secondary leading-relaxed truncate sm:whitespace-normal">
                      {config.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Regulator logos - infinite scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-center text-xs text-text-secondary uppercase tracking-wider mb-4 font-medium">
            Verified against regulatory databases
          </p>
          <div className="relative">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-subtle to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-subtle to-transparent z-10 pointer-events-none" />

            <div className="flex animate-scroll-x">
              {/* Double the items for seamless loop */}
              {[...regulators, ...regulators, ...regulators, ...regulators].map((reg, i) => (
                <div
                  key={`${reg.name}-${i}`}
                  className="flex-shrink-0 mx-6 sm:mx-8 flex items-center gap-2"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-card border border-border shadow-sm flex items-center justify-center">
                    <span className="text-xs sm:text-sm font-bold text-brand">
                      {reg.name}
                    </span>
                  </div>
                  <span className="text-xs text-text-secondary font-medium hidden sm:block whitespace-nowrap">
                    {reg.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
