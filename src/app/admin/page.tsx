"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { allProducts as products, allInstitutions as institutions, newsArticles } from "@/lib/data";
import { formatNGN } from "@/lib/utils";
import { PLAN_PRICES } from "@/types";

// Mock user/revenue data (will be replaced by real DB queries)
const mockUsers = {
  total: 1247,
  freemium: 1089,
  paid: {
    total: 158,
    monthly: 82,
    quarterly: 41,
    annual: 28,
    oneTime: 7,
  },
};

const mockRevenue = {
  totalSubscription:
    mockUsers.paid.monthly * PLAN_PRICES.monthly +
    mockUsers.paid.quarterly * PLAN_PRICES.quarterly +
    mockUsers.paid.annual * PLAN_PRICES.annual +
    mockUsers.paid.oneTime * PLAN_PRICES.one_time,
  sponsorship: 850000,
};

const stats = [
  {
    label: "Total Users",
    value: mockUsers.total.toLocaleString(),
    color: "text-brand",
  },
  {
    label: "Paid Users",
    value: mockUsers.paid.total.toLocaleString(),
    color: "text-green-600 dark:text-green-400",
  },
  {
    label: "Freemium Users",
    value: mockUsers.freemium.toLocaleString(),
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "Total Revenue",
    value: formatNGN(mockRevenue.totalSubscription),
    color: "text-purple-600 dark:text-purple-400",
    small: true,
  },
  {
    label: "Sponsorship Revenue",
    value: formatNGN(mockRevenue.sponsorship),
    color: "text-amber-600 dark:text-amber-400",
    small: true,
  },
  {
    label: "Total Products",
    value: products.filter((p) => p.productActive).length,
    color: "text-brand",
  },
  {
    label: "Institutions",
    value: institutions.length,
    color: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "News Articles",
    value: newsArticles.length,
    color: "text-purple-600 dark:text-purple-400",
  },
  {
    label: "A-Rated Products",
    value: products.filter((p) => p.reliabilityScore === "A" && p.productActive).length,
    color: "text-green-600 dark:text-green-400",
  },
  {
    label: "Sponsored Listings",
    value: products.filter((p) => p.isSponsored && p.productActive).length,
    color: "text-amber-600 dark:text-amber-400",
  },
  {
    label: "Categories",
    value: 4,
    color: "text-text-secondary",
  },
];

// Paid user breakdown
const paidBreakdown = [
  { label: "Monthly", count: mockUsers.paid.monthly, price: PLAN_PRICES.monthly },
  { label: "Quarterly", count: mockUsers.paid.quarterly, price: PLAN_PRICES.quarterly },
  { label: "Annual", count: mockUsers.paid.annual, price: PLAN_PRICES.annual },
  { label: "24h Access", count: mockUsers.paid.oneTime, price: PLAN_PRICES.one_time },
];

const recentActivity = [
  { action: "New signup", detail: "user@example.com (Google OAuth)", time: "12m ago" },
  { action: "Product added", detail: "Stanbic IBTC Fixed Deposit", time: "2h ago" },
  { action: "Payment received", detail: "Monthly plan - " + formatNGN(PLAN_PRICES.monthly), time: "3h ago" },
  { action: "Rate updated", detail: "PiggyVest Safelock: 19.5% to 20.0%", time: "5h ago" },
  { action: "Verification completed", detail: "ARM Money Market Fund", time: "1d ago" },
  { action: "Institution added", detail: "Fidelity Bank", time: "2d ago" },
  { action: "News published", detail: "CBN Holds Interest Rate at 27.5%", time: "2d ago" },
];

// Sponsorship tracking state
function SponsorshipInput() {
  const [value, setValue] = useState(mockRevenue.sponsorship.toString());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-32 px-2 py-1 rounded-lg border border-border bg-background text-sm text-foreground"
      />
      <button
        onClick={handleSave}
        className="px-3 py-1 rounded-lg bg-brand text-white text-xs font-medium hover:opacity-90"
      >
        {saved ? "Saved" : "Update"}
      </button>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
        Dashboard
      </h1>
      <p className="text-sm text-text-secondary mb-6">
        Overview of RateCompare data and revenue
      </p>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="bg-card rounded-[14px] p-4 shadow-[var(--card-shadow)] border border-border"
          >
            <p className="text-xs text-text-secondary mb-1">{stat.label}</p>
            <p className={cn(
              "font-bold",
              stat.small ? "text-lg" : "text-2xl",
              stat.color
            )}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Paid user breakdown + Sponsorship input */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Paid User Breakdown
            </h2>
          </div>
          <div className="divide-y divide-border">
            {paidBreakdown.map((item) => (
              <div key={item.label} className="px-4 py-2.5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-text-secondary">{formatNGN(item.price)}/plan</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{item.count}</p>
                  <p className="text-xs text-text-secondary">
                    {formatNGN(item.count * item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Sponsorship Revenue
            </h2>
          </div>
          <div className="px-4 py-4">
            <p className="text-xs text-text-secondary mb-2">
              Manually track sponsorship income from promoted listings
            </p>
            <SponsorshipInput />
            <p className="text-xs text-text-secondary mt-3">
              Current total: <span className="text-foreground font-medium">{formatNGN(mockRevenue.sponsorship)}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border">
        <div className="px-4 py-3 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">
            Recent Activity
          </h2>
        </div>
        <div className="divide-y divide-border">
          {recentActivity.map((item, i) => (
            <div key={i} className="px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item.action}
                </p>
                <p className="text-xs text-text-secondary">{item.detail}</p>
              </div>
              <span className="text-xs text-text-secondary flex-shrink-0 ml-4">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
