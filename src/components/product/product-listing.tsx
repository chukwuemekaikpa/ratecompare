"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CategoryTabs } from "./category-tabs";
import { ProductCard } from "./product-card";
import { ProductTable } from "./product-table";
import { SignupGate } from "@/components/gates/signup-gate";
import { FilterGate } from "@/components/gates/filter-gate";
import { getTopProducts, getTotalProductCount } from "@/lib/data";
import { CATEGORY_LABELS } from "@/types";
import type { ProductCategory } from "@/types";
import { LayoutGrid, TableProperties } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";

export function ProductListing() {
  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>("Fixed_Deposit");
  const [showTable, setShowTable] = useState(false);
  const { user } = useAuth();

  const topProducts = getTopProducts(activeCategory, 3);
  const totalCount = getTotalProductCount(activeCategory);
  const categoryLabel = CATEGORY_LABELS[activeCategory];

  return (
    <section className="py-12 sm:py-16" id="compare">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-6"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
              Top Verified Products
            </h2>
            <p className="text-sm text-text-secondary">
              Showing the top 3 products per category, ranked by rate and
              reliability
            </p>
          </div>
          {/* View toggle - visible on all screen sizes */}
          <div className="flex items-center gap-1 border border-border rounded-[14px] p-0.5">
            <button
              onClick={() => setShowTable(false)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[12px] text-xs font-medium transition-all min-h-[32px] ${
                !showTable
                  ? "bg-brand text-white"
                  : "text-text-secondary hover:text-foreground"
              }`}
              title="Card view"
            >
              <LayoutGrid size={14} />
              <span className="hidden sm:inline">Cards</span>
            </button>
            <button
              onClick={() => setShowTable(true)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-[12px] text-xs font-medium transition-all min-h-[32px] ${
                showTable
                  ? "bg-brand text-white"
                  : "text-text-secondary hover:text-foreground"
              }`}
              title="Table view"
            >
              <TableProperties size={14} />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>
        </motion.div>

        {/* Category tabs */}
        <CategoryTabs
          activeCategory={activeCategory}
          onCategoryChange={(cat) => {
            setActiveCategory(cat);
          }}
          className="mb-4"
        />

        {/* Disabled filters hint */}
        <FilterGate className="mb-6" />

        <AnimatePresence mode="wait">
          {showTable ? (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ProductTable
                category={activeCategory}
                onClose={() => setShowTable(false)}
                className="mb-6"
                limit={user ? undefined : 3}
              />
              {/* Signup gate for table view too */}
              <SignupGate
                totalCount={totalCount}
                visibleCount={3}
                category={categoryLabel}
              />
            </motion.div>
          ) : (
            <motion.div
              key="cards"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Product cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {topProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              {/* Signup gate */}
              <SignupGate
                totalCount={totalCount}
                visibleCount={3}
                category={categoryLabel}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
