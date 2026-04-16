"use client";

import { motion } from "framer-motion";
import { ReliabilityBadge } from "./reliability-badge";
import type { ReliabilityScore } from "@/types";
import { RELIABILITY_CONFIG } from "@/types";

const verificationSteps = [
  {
    step: 1,
    title: "License check",
    description: "We confirm the institution holds a valid license from CBN, SEC, or NDIC",
  },
  {
    step: 2,
    title: "Rate verification",
    description: "Product rates are cross-referenced against official published data",
  },
  {
    step: 3,
    title: "Freshness audit",
    description: "Every listing is checked for recency and flagged if data is stale",
  },
  {
    step: 4,
    title: "Score assigned",
    description: "A reliability score from A to D is assigned based on all verification signals",
  },
];

const badges: ReliabilityScore[] = ["A", "B", "C", "D"];

const scoreColors: Record<ReliabilityScore, { ring: string; bg: string; text: string }> = {
  A: {
    ring: "ring-green-200 dark:ring-green-800",
    bg: "bg-green-50 dark:bg-green-950/30",
    text: "text-green-700 dark:text-green-400",
  },
  B: {
    ring: "ring-blue-200 dark:ring-blue-800",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    text: "text-blue-700 dark:text-blue-400",
  },
  C: {
    ring: "ring-amber-200 dark:ring-amber-800",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    text: "text-amber-700 dark:text-amber-400",
  },
  D: {
    ring: "ring-red-200 dark:ring-red-800",
    bg: "bg-red-50 dark:bg-red-950/30",
    text: "text-red-700 dark:text-red-400",
  },
};

const regulators = [
  { name: "CBN", label: "Central Bank of Nigeria", logo: "/regulators/cbn.svg" },
  { name: "SEC", label: "Securities & Exchange Commission", logo: "/regulators/sec.svg" },
  { name: "NDIC", label: "Nigeria Deposit Insurance Corp", logo: "/regulators/ndic.svg" },
  { name: "FCCPC", label: "Federal Competition & Consumer Protection", logo: "/regulators/fccpc.svg" },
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
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            Every listing is verified
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto leading-relaxed">
            We verify every product against CBN, SEC, and NDIC regulatory
            databases. Our reliability scores help you make confident decisions.
          </p>
        </motion.div>

        {/* Verification steps flow */}
        <div className="max-w-xl mx-auto mb-14">
          <div className="relative">
            {verificationSteps.map((step, i) => {
              const isLast = i === verificationSteps.length - 1;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.12 }}
                  className="relative flex gap-4 pb-8 last:pb-0"
                >
                  {/* Step indicator + connecting line */}
                  <div className="flex flex-col items-center">
                    <div className="relative z-10 w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center text-sm font-semibold shadow-md flex-shrink-0">
                      {step.step}
                    </div>
                    {!isLast && (
                      <div className="w-0.5 flex-1 bg-brand/20 mt-1" />
                    )}
                  </div>

                  {/* Step content */}
                  <div className="pt-1 pb-2 min-w-0">
                    <h3 className="text-sm sm:text-base font-semibold text-foreground mb-0.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Reliability score cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-14"
        >
          <p className="text-center text-xs text-text-secondary uppercase tracking-wider mb-5 font-medium">
            What the scores mean
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto">
            {badges.map((score, i) => {
              const config = RELIABILITY_CONFIG[score];
              const colors = scoreColors[score];
              return (
                <motion.div
                  key={score}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                  className={`
                    flex flex-col items-center text-center p-4 rounded-[14px]
                    ${colors.bg} ring-1 ${colors.ring}
                    transition-all duration-300
                  `}
                >
                  <ReliabilityBadge score={score} size="md" />
                  <p className={`text-sm font-semibold mt-2 ${colors.text}`}>
                    {config.label}
                  </p>
                  <p className="text-[11px] text-text-secondary leading-snug mt-1">
                    {config.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Regulator logos - infinite scroll */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-center text-xs text-text-secondary uppercase tracking-wider mb-5 font-medium">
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
                  className="flex-shrink-0 mx-6 sm:mx-8 flex items-center gap-2.5"
                >
                  <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-card border border-border shadow-sm flex items-center justify-center overflow-hidden p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={reg.logo}
                      alt={reg.label}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain rounded-full"
                    />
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
