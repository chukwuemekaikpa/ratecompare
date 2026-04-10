"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CategoryTabs } from "@/components/product/category-tabs";
import { ProductCard } from "@/components/product/product-card";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import {
  getProductsByCategory,
  getInstitutionById,
} from "@/lib/data";
import {
  cn,
  formatNGN,
  formatRate,
  formatTenorRange,
} from "@/lib/utils";
import type { Product, ProductCategory } from "@/types";
import { X, Plus, Trophy, ArrowDown } from "lucide-react";

const MAX_COMPARE = 5;

function getDealScore(product: Product): number {
  const isLoan = product.category === "Loan";
  const rateScore = isLoan
    ? 100 - product.interestRate
    : product.interestRate;

  const reliabilityMultiplier: Record<string, number> = {
    A: 1.2,
    B: 1.0,
    C: 0.8,
    D: 0.6,
  };
  const multiplier = reliabilityMultiplier[product.reliabilityScore] || 1;

  const feeTotal = Object.values(product.fees).reduce(
    (sum: number, val) => sum + (typeof val === "number" ? val : 0),
    0
  );
  const feePenalty = feeTotal * 0.5;

  return (rateScore - feePenalty) * multiplier;
}

function getDealRank(index: number, total: number): { label: string; color: string } {
  if (total <= 1) return { label: "", color: "" };
  if (index === 0) return { label: "Best Deal", color: "text-green-600 dark:text-green-400" };
  if (index === total - 1) return { label: "Worst Deal", color: "text-red-500 dark:text-red-400" };
  return { label: `#${index + 1}`, color: "text-text-secondary" };
}

export default function ComparePage() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>("Fixed_Deposit");
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [showPicker, setShowPicker] = useState(false);

  const allProducts = getProductsByCategory(activeCategory);
  const availableProducts = allProducts.filter(
    (p) => !selectedProducts.find((s) => s.id === p.id)
  );

  const sortedProducts = useMemo(() => {
    if (selectedProducts.length < 2) return selectedProducts;
    return [...selectedProducts].sort(
      (a, b) => getDealScore(b) - getDealScore(a)
    );
  }, [selectedProducts]);

  const addProduct = (product: Product) => {
    if (selectedProducts.length < MAX_COMPARE) {
      setSelectedProducts([...selectedProducts, product]);
      setShowPicker(false);
    }
  };

  const removeProduct = (id: string) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
        Compare Products
      </h1>
      <p className="text-sm text-text-secondary mb-6">
        Select up to {MAX_COMPARE} products to compare side by side. Auto-sorted from best to worst deal.
      </p>

      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={(cat) => {
          setActiveCategory(cat);
          setSelectedProducts([]);
        }}
        className="mb-6"
      />

      {/* Selected products comparison */}
      {sortedProducts.length > 0 ? (
        <div className="mb-6">
          {/* Sort indicator */}
          {sortedProducts.length >= 2 && (
            <div className="flex items-center gap-2 mb-3 text-xs text-text-secondary">
              <ArrowDown size={12} />
              <span>Sorted: Best deal to worst deal</span>
            </div>
          )}

          {/* Mobile: swipeable cards */}
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 snap-x snap-mandatory">
            {sortedProducts.map((product, i) => {
              const rank = getDealRank(i, sortedProducts.length);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex-shrink-0 w-[260px] sm:w-auto sm:flex-1 snap-center"
                >
                  <div className={cn(
                    "relative bg-card rounded-[14px] p-4 shadow-[var(--card-shadow)] border transition-all",
                    i === 0 && sortedProducts.length >= 2
                      ? "border-green-400 dark:border-green-600 ring-1 ring-green-400/20"
                      : "border-border"
                  )}>
                    {/* Deal rank badge */}
                    {rank.label && (
                      <div className={cn(
                        "flex items-center gap-1 mb-2 text-xs font-semibold",
                        rank.color
                      )}>
                        {i === 0 && <Trophy size={12} />}
                        {rank.label}
                      </div>
                    )}

                    <button
                      onClick={() => removeProduct(product.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full hover:bg-subtle transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    >
                      <X size={14} />
                    </button>

                    <div className="mb-3">
                      <p className="text-xs text-text-secondary">
                        {getInstitutionById(product.institutionId)?.name}
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {product.name}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div>
                        <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                          Rate
                        </p>
                        <p className="text-lg font-bold text-brand">
                          {formatRate(product.interestRate)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                          Tenor
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {formatTenorRange(product.tenorMin, product.tenorMax)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                          Minimum
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {formatNGN(product.minimumAmount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-secondary uppercase tracking-wider mb-0.5">
                          Trust Score
                        </p>
                        <ReliabilityBadge
                          score={product.reliabilityScore}
                          showLabel
                          size="sm"
                        />
                      </div>
                    </div>

                    <button className="mt-4 w-full px-4 py-2.5 rounded-full bg-brand text-white text-xs font-medium transition-all hover:opacity-90 min-h-[44px]">
                      Apply Now
                    </button>
                  </div>
                </motion.div>
              );
            })}

            {/* Add product slot */}
            {selectedProducts.length < MAX_COMPARE && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setShowPicker(true)}
                className="flex-shrink-0 w-[260px] sm:w-auto sm:flex-1 snap-center"
              >
                <div className="h-full min-h-[300px] rounded-[14px] border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 text-text-secondary hover:border-brand hover:text-brand transition-colors cursor-pointer">
                  <Plus size={24} />
                  <span className="text-sm font-medium">Add product</span>
                  <span className="text-xs">
                    {selectedProducts.length}/{MAX_COMPARE} selected
                  </span>
                </div>
              </motion.button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-12 bg-subtle rounded-[14px] border border-border mb-6">
          <p className="text-text-secondary mb-3">
            Select products to start comparing
          </p>
          <button
            onClick={() => setShowPicker(true)}
            className="px-5 py-2.5 rounded-full bg-brand text-white text-sm font-medium hover:opacity-90 transition-all min-h-[44px]"
          >
            Choose Products
          </button>
        </div>
      )}

      {/* Product picker */}
      <AnimatePresence>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mb-6"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">
                Choose a product to add ({selectedProducts.length}/{MAX_COMPARE})
              </h3>
              <button
                onClick={() => setShowPicker(false)}
                className="text-xs text-text-secondary hover:text-foreground"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableProducts.map((product, i) => (
                <button
                  key={product.id}
                  onClick={() => addProduct(product)}
                  className="text-left"
                >
                  <ProductCard product={product} index={i} compact />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
