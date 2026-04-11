"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneMockup } from "./phone-mockup";

const iphoneProducts = [
  {
    institution: "PiggyVest",
    name: "Safelock",
    rate: 20.0,
    rateLabel: "p.a.",
    amount: "\u20A61,000",
    badge: "A" as const,
  },
  {
    institution: "Stanbic IBTC",
    name: "Fixed Deposit",
    rate: 18.5,
    rateLabel: "p.a.",
    amount: "\u20A6100,000",
    badge: "A" as const,
  },
  {
    institution: "Zenith Bank",
    name: "Fixed Deposit",
    rate: 17.0,
    rateLabel: "p.a.",
    amount: "\u20A61,000,000",
    badge: "A" as const,
  },
];

const androidProducts = [
  {
    institution: "PiggyVest",
    name: "Flex Savings",
    rate: 16.0,
    rateLabel: "p.a.",
    amount: "\u20A6100",
    badge: "A" as const,
  },
  {
    institution: "Kuda Bank",
    name: "Spend+Save",
    rate: 15.0,
    rateLabel: "p.a.",
    amount: "\u20A60",
    badge: "A" as const,
  },
  {
    institution: "Cowrywise",
    name: "Regular Plan",
    rate: 14.0,
    rateLabel: "p.a.",
    amount: "\u20A6100",
    badge: "A" as const,
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-light/50 to-transparent pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-brand-light text-brand text-xs font-medium mb-4">
                Trusted by thousands of Nigerians
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4"
            >
              Compare financial rates across{" "}
              <span className="text-brand">every institution</span> in Nigeria
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-text-secondary leading-relaxed mb-8 max-w-md mx-auto lg:mx-0"
            >
              Verified rates for loans, savings, fixed deposits, and investments.
              All regulated. All in one place.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Link
                href="/compare"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-brand text-white font-medium text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98] min-h-[44px]"
              >
                Start Comparing for Free
              </Link>
              <Link
                href="/how-we-score"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-border text-foreground font-medium text-sm transition-all duration-200 hover:bg-subtle min-h-[44px]"
              >
                See How We Score
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-4 mt-8 justify-center lg:justify-start"
            >
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs text-text-secondary">CBN Regulated</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-xs text-text-secondary">SEC Verified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-xs text-text-secondary">NDIC Insured</span>
              </div>
            </motion.div>
          </div>

          {/* Phone mockups */}
          <div className="flex items-end gap-4 sm:gap-6 px-4 py-4" style={{ perspective: "1200px" }}>
            <PhoneMockup
              variant="iphone"
              products={iphoneProducts}
              delay={0.3}
              className="relative z-10 flex-shrink-0"
            />
            <PhoneMockup
              variant="android"
              products={androidProducts}
              delay={0.5}
              className="relative -mb-8 flex-shrink-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
