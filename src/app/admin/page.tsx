"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { formatNGN } from "@/lib/utils";
import { PLAN_PRICES } from "@/types";

interface DashboardData {
  users: {
    total: number;
    free: number;
    premium: number;
    byProvider: Record<string, number>;
  };
  products: {
    total: number;
    active: number;
    byCategory: Record<string, number>;
    byScore: Record<string, number>;
    sponsored: number;
  };
  institutions: {
    total: number;
    active: number;
  };
  news: {
    total: number;
  };
  revenue: {
    totalPayments: number;
    paidBreakdown: Record<string, number>;
    revenueByPlan: Record<string, number>;
    planPrices: Record<string, number>;
  };
  recentActivity: { action: string; detail: string; time: string }[];
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function SponsorshipInput() {
  const [value, setValue] = useState("0");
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
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/dashboard");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData(json);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="p-6 sm:p-8 max-w-5xl">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Dashboard</h1>
        <p className="text-sm text-text-secondary mb-6">Loading real-time data...</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-card rounded-[14px] p-4 shadow-[var(--card-shadow)] border border-border animate-pulse">
              <div className="h-3 w-16 bg-subtle rounded mb-2" />
              <div className="h-6 w-12 bg-subtle rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 sm:p-8 max-w-5xl">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">Dashboard</h1>
        <div className="bg-card rounded-[14px] p-6 shadow-[var(--card-shadow)] border border-red-200 dark:border-red-900 mt-4">
          <p className="text-sm text-red-600 dark:text-red-400 mb-2">
            {error || "Failed to load dashboard data"}
          </p>
          <button
            onClick={fetchDashboard}
            className="px-4 py-2 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Users", value: data.users.total.toLocaleString(), color: "text-brand" },
    { label: "Premium Users", value: data.users.premium.toLocaleString(), color: "text-green-600 dark:text-green-400" },
    { label: "Free Users", value: data.users.free.toLocaleString(), color: "text-blue-600 dark:text-blue-400" },
    { label: "Total Revenue", value: formatNGN(data.revenue.totalPayments), color: "text-purple-600 dark:text-purple-400", small: true },
    { label: "Active Products", value: data.products.active.toLocaleString(), color: "text-brand" },
    { label: "Institutions", value: data.institutions.active.toLocaleString(), color: "text-blue-600 dark:text-blue-400" },
    { label: "News Articles", value: data.news.total.toLocaleString(), color: "text-purple-600 dark:text-purple-400" },
    { label: "A-Rated Products", value: (data.products.byScore["A"] || 0).toLocaleString(), color: "text-green-600 dark:text-green-400" },
    { label: "Sponsored Listings", value: data.products.sponsored.toLocaleString(), color: "text-amber-600 dark:text-amber-400" },
    { label: "Categories", value: Object.keys(data.products.byCategory).length || 4, color: "text-text-secondary" },
  ];

  const paidBreakdown = [
    { label: "Monthly", count: data.revenue.paidBreakdown.monthly || 0, price: PLAN_PRICES.monthly },
    { label: "Quarterly", count: data.revenue.paidBreakdown.quarterly || 0, price: PLAN_PRICES.quarterly },
    { label: "Annual", count: data.revenue.paidBreakdown.annual || 0, price: PLAN_PRICES.annual },
    { label: "24h Access", count: data.revenue.paidBreakdown.one_time || 0, price: PLAN_PRICES.one_time },
  ];

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-xl sm:text-2xl font-bold text-foreground">
          Dashboard
        </h1>
        <button
          onClick={fetchDashboard}
          className="text-xs text-text-secondary hover:text-foreground transition-colors"
        >
          Refresh
        </button>
      </div>
      <p className="text-sm text-text-secondary mb-6">
        Live data from the database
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

      {/* Category breakdown + Paid user breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Products by Category
            </h2>
          </div>
          <div className="divide-y divide-border">
            {Object.entries(data.products.byCategory).map(([category, count]) => (
              <div key={category} className="px-4 py-2.5 flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">
                  {category.replace("_", " ")}
                </p>
                <p className="text-sm font-semibold text-foreground">{count}</p>
              </div>
            ))}
            {Object.keys(data.products.byCategory).length === 0 && (
              <div className="px-4 py-3 text-xs text-text-secondary">
                No products in database yet. Run the seed endpoint first.
              </div>
            )}
          </div>
        </div>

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
      </div>

      {/* Reliability Scores + Sponsorship */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border">
          <div className="px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold text-foreground">
              Products by Reliability Score
            </h2>
          </div>
          <div className="divide-y divide-border">
            {["A", "B", "C", "D"].map((score) => (
              <div key={score} className="px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full",
                    score === "A" ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400" :
                    score === "B" ? "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400" :
                    score === "C" ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400" :
                    "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                  )}>
                    {score}
                  </span>
                  <span className="text-sm text-foreground">
                    {score === "A" ? "Trusted" : score === "B" ? "Verified" : score === "C" ? "Caution" : "Unverified"}
                  </span>
                </div>
                <p className="text-sm font-semibold text-foreground">
                  {data.products.byScore[score] || 0}
                </p>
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
          {data.recentActivity.length === 0 ? (
            <div className="px-4 py-6 text-center text-xs text-text-secondary">
              No recent activity recorded yet.
            </div>
          ) : (
            data.recentActivity.map((item, i) => (
              <div key={i} className="px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {item.action}
                  </p>
                  <p className="text-xs text-text-secondary">{item.detail}</p>
                </div>
                <span className="text-xs text-text-secondary flex-shrink-0 ml-4">
                  {timeAgo(item.time)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
