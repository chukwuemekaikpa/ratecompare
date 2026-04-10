"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product/product-card";
import { getProductsByCategory } from "@/lib/data";
import { CATEGORY_SLUGS, CATEGORY_LABELS } from "@/types";
import type { ProductCategory, Product } from "@/types";
import { SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

type SortOption = "rate-asc" | "rate-desc" | "amount-asc" | "reliability";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const category = CATEGORY_SLUGS[slug] as ProductCategory | undefined;

  const [sortBy, setSortBy] = useState<SortOption>("rate-desc");
  const [rateFilter, setRateFilter] = useState<[number, number]>([0, 100]);
  const [showFilters, setShowFilters] = useState(false);

  const products = useMemo(() => {
    if (!category) return [];
    let items = getProductsByCategory(category);

    // Apply rate filter
    items = items.filter(
      (p) => p.interestRate >= rateFilter[0] && p.interestRate <= rateFilter[1]
    );

    // Apply sort
    switch (sortBy) {
      case "rate-asc":
        items.sort((a, b) => a.interestRate - b.interestRate);
        break;
      case "rate-desc":
        items.sort((a, b) => b.interestRate - a.interestRate);
        break;
      case "amount-asc":
        items.sort((a, b) => a.minimumAmount - b.minimumAmount);
        break;
      case "reliability":
        items.sort((a, b) =>
          a.reliabilityScore.localeCompare(b.reliabilityScore)
        );
        break;
    }

    return items;
  }, [category, sortBy, rateFilter]);

  if (!category) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 text-center">
        <h1 className="text-xl font-semibold text-foreground">
          Category not found
        </h1>
      </div>
    );
  }

  const label = CATEGORY_LABELS[category];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
            {label}
          </h1>
          <p className="text-sm text-text-secondary">
            {products.length} verified products available
          </p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium transition-colors min-h-[44px]",
            showFilters
              ? "border-brand text-brand bg-brand-light"
              : "border-border text-text-secondary hover:text-foreground"
          )}
        >
          <SlidersHorizontal size={14} />
          Filters
        </button>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-4 mb-6"
        >
          <div className="flex flex-wrap gap-3">
            <div>
              <label className="block text-xs font-medium text-foreground mb-1">
                Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2 rounded-[14px] border border-border bg-background text-sm text-foreground min-h-[44px]"
              >
                <option value="rate-desc">Highest Rate</option>
                <option value="rate-asc">Lowest Rate</option>
                <option value="amount-asc">Lowest Minimum</option>
                <option value="reliability">Best Reliability</option>
              </select>
            </div>
          </div>
        </motion.div>
      )}

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            No products match your current filters
          </p>
        </div>
      )}
    </div>
  );
}
