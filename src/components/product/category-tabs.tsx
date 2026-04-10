"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/types";
import { getAllCategories } from "@/lib/data";

interface CategoryTabsProps {
  activeCategory: ProductCategory;
  onCategoryChange: (category: ProductCategory) => void;
  className?: string;
}

export function CategoryTabs({
  activeCategory,
  onCategoryChange,
  className,
}: CategoryTabsProps) {
  const categories = getAllCategories();

  return (
    <div
      className={cn(
        "flex gap-2 overflow-x-auto hide-scrollbar pb-1",
        className
      )}
    >
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onCategoryChange(cat.key)}
          className={cn(
            "relative flex-shrink-0 px-4 py-2.5 rounded-full text-sm font-medium transition-colors duration-200",
            "min-h-[44px] min-w-[44px]",
            activeCategory === cat.key
              ? "text-white"
              : "text-text-secondary bg-subtle hover:text-foreground"
          )}
        >
          {activeCategory === cat.key && (
            <motion.div
              layoutId="activeCategoryTab"
              className="absolute inset-0 bg-brand rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
