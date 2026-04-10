"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Browse",
    description:
      "Explore verified financial products across loans, savings, fixed deposits, and investments from regulated Nigerian institutions.",
  },
  {
    number: "02",
    title: "Compare",
    description:
      "View rates side by side, filter by what matters to you, and see exactly how products stack up with our comparison tool.",
  },
  {
    number: "03",
    title: "Decide",
    description:
      "Choose with confidence. Every listing carries a regulatory trust score so you know exactly what you are getting.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            How RateCompare works
          </h2>
          <p className="text-sm sm:text-base text-text-secondary max-w-md mx-auto">
            Find the best financial products in Nigeria in under 60 seconds
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              className="bg-card rounded-[14px] p-6 shadow-[var(--card-shadow)] border border-border"
            >
              <span className="text-3xl font-bold text-brand/20 mb-3 block">
                {step.number}
              </span>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
