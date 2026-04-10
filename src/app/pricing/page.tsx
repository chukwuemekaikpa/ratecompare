"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { formatNGN } from "@/lib/utils";
import { PLAN_PRICES, PLAN_LABELS } from "@/types";
import type { SubscriptionPlan } from "@/types";
import { Check, Phone, CreditCard } from "lucide-react";

const AIRTIME_PHONE_NUMBER = "08012345678";

const plans: {
  plan: SubscriptionPlan;
  popular?: boolean;
  savings?: string;
}[] = [
  { plan: "one_time" },
  { plan: "monthly" },
  { plan: "quarterly", popular: true, savings: "Save 33%" },
  { plan: "annual", savings: "Save 50%" },
];

const freeFeatures = [
  "View top 3 products per category",
  "Basic search",
  "Trust scores visible",
  "Compare up to 3 products",
];

const paidFeatures = [
  "All 200+ verified products",
  "Advanced filters",
  "Compare up to 5 products",
  "Rate alerts",
  "Save/bookmark products",
  "Affiliate links to apply",
  "Priority support",
];

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>("quarterly");
  const [paymentMethod, setPaymentMethod] = useState<"paystack" | "airtime">("paystack");
  const [showAirtimeModal, setShowAirtimeModal] = useState(false);

  const handlePaystackCheckout = async () => {
    // In production, this calls the initialize API and redirects
    // For now, show the flow
    try {
      const res = await fetch("/api/payments/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "user@example.com", // Will come from auth session
          plan: selectedPlan,
          userId: "temp-user-id", // Will come from auth session
        }),
      });
      const data = await res.json();
      if (data.authorization_url) {
        window.location.href = data.authorization_url;
      }
    } catch {
      // Paystack not configured yet - show info
      alert("Paystack integration requires API keys. Set PAYSTACK_SECRET_KEY and NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY in .env");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="py-12 sm:py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                Unlock Full Access to RateCompare
              </h1>
              <p className="text-sm sm:text-base text-text-secondary max-w-lg mx-auto">
                Compare every verified financial product in Nigeria. Find the
                best rates, save favorites, and get alerts when rates change.
              </p>
            </motion.div>

            {/* Plan selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-10">
              {plans.map(({ plan, popular, savings }) => (
                <motion.button
                  key={plan}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedPlan(plan)}
                  className={`relative rounded-[14px] p-4 text-center border-2 transition-all ${
                    selectedPlan === plan
                      ? "border-brand bg-brand-light shadow-lg"
                      : "border-border bg-card hover:border-brand/40"
                  }`}
                >
                  {popular && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-brand text-white text-[10px] font-semibold rounded-full">
                      Most Popular
                    </span>
                  )}
                  <p className="text-xs text-text-secondary mb-1">
                    {PLAN_LABELS[plan]}
                  </p>
                  <p className="text-xl font-bold text-foreground">
                    {formatNGN(PLAN_PRICES[plan])}
                  </p>
                  {savings && (
                    <p className="text-[10px] font-medium text-brand mt-1">
                      {savings}
                    </p>
                  )}
                  {plan === "one_time" && (
                    <p className="text-[10px] text-text-secondary mt-1">
                      24 hours only
                    </p>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Free vs Paid comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10">
              {/* Free tier */}
              <div className="bg-card rounded-[14px] p-6 shadow-[var(--card-shadow)] border border-border">
                <h3 className="text-base font-semibold text-foreground mb-1">
                  Free
                </h3>
                <p className="text-2xl font-bold text-foreground mb-4">
                  {formatNGN(0)}
                </p>
                <ul className="space-y-2.5">
                  {freeFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <Check
                        size={14}
                        className="text-text-secondary mt-0.5 flex-shrink-0"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Paid tier */}
              <div className="bg-card rounded-[14px] p-6 shadow-[var(--card-shadow)] border-2 border-brand">
                <h3 className="text-base font-semibold text-foreground mb-1">
                  Premium
                </h3>
                <p className="text-2xl font-bold text-brand mb-4">
                  From {formatNGN(PLAN_PRICES.one_time)}
                </p>
                <ul className="space-y-2.5">
                  {paidFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <Check
                        size={14}
                        className="text-brand mt-0.5 flex-shrink-0"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Payment method selector */}
            <div className="max-w-md mx-auto">
              <p className="text-sm font-medium text-foreground text-center mb-3">
                Select payment method
              </p>
              <div className="flex gap-3 mb-5">
                <button
                  onClick={() => setPaymentMethod("paystack")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-[14px] border-2 transition-all text-sm font-medium min-h-[48px] ${
                    paymentMethod === "paystack"
                      ? "border-brand bg-brand-light text-brand"
                      : "border-border text-text-secondary hover:border-brand/40"
                  }`}
                >
                  <CreditCard size={16} />
                  Card / Bank
                </button>
                <button
                  onClick={() => setPaymentMethod("airtime")}
                  className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-[14px] border-2 transition-all text-sm font-medium min-h-[48px] ${
                    paymentMethod === "airtime"
                      ? "border-brand bg-brand-light text-brand"
                      : "border-border text-text-secondary hover:border-brand/40"
                  }`}
                >
                  <Phone size={16} />
                  Airtime
                </button>
              </div>

              {paymentMethod === "paystack" ? (
                <button
                  onClick={handlePaystackCheckout}
                  className="w-full py-3.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[48px]"
                >
                  Pay {formatNGN(PLAN_PRICES[selectedPlan])} with Paystack
                </button>
              ) : (
                <div className="bg-subtle rounded-[14px] p-5 border border-border">
                  <p className="text-sm text-foreground font-medium mb-2">
                    Airtime Payment Instructions
                  </p>
                  <p className="text-xs text-text-secondary mb-3">
                    Send exactly{" "}
                    <span className="font-semibold text-foreground">
                      {formatNGN(PLAN_PRICES[selectedPlan])}
                    </span>{" "}
                    as airtime to:
                  </p>
                  <div className="bg-card rounded-lg p-3 border border-border text-center mb-3">
                    <p className="text-lg font-bold text-brand tracking-wide">
                      {AIRTIME_PHONE_NUMBER}
                    </p>
                  </div>
                  <p className="text-[11px] text-text-secondary leading-relaxed">
                    Your access will be activated within 30 minutes after admin
                    verification. Send from the same phone number registered to
                    your account for faster processing.
                  </p>
                  <button
                    onClick={() => {
                      // Submit airtime request
                      fetch("/api/payments/airtime", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          userId: "temp-user-id",
                          plan: selectedPlan,
                          phoneNumber: "",
                        }),
                      });
                      alert("Airtime payment request submitted. Admin will verify and activate your access.");
                    }}
                    className="w-full mt-4 py-3 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
                  >
                    I've Sent the Airtime
                  </button>
                </div>
              )}

              <p className="text-[11px] text-text-secondary text-center mt-4">
                Secured by Paystack. Cancel anytime.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
