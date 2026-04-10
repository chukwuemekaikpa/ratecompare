"use client";

import { motion } from "framer-motion";
import { cn, formatNGN, formatRate, formatTenorRange, timeAgo } from "@/lib/utils";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { getInstitutionById, getProductsByCategory } from "@/lib/data";
import type { ProductCategory } from "@/types";
import { X } from "lucide-react";

interface ProductTableProps {
  category: ProductCategory;
  onClose: () => void;
  className?: string;
}

export function ProductTable({ category, onClose, className }: ProductTableProps) {
  const products = getProductsByCategory(category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "bg-card rounded-[14px] border border-border shadow-[var(--card-shadow)] overflow-hidden",
        className
      )}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-subtle">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            All Products
          </h3>
          <p className="text-xs text-text-secondary">
            {products.length} products found
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-card transition-colors text-text-secondary hover:text-foreground"
        >
          <X size={16} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-border bg-subtle/50">
              <th className="text-left px-4 py-2.5 font-medium text-text-secondary text-xs">
                Institution
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-text-secondary text-xs">
                Product
              </th>
              <th className="text-right px-4 py-2.5 font-medium text-text-secondary text-xs">
                Rate
              </th>
              <th className="text-left px-4 py-2.5 font-medium text-text-secondary text-xs">
                Tenure
              </th>
              <th className="text-center px-4 py-2.5 font-medium text-text-secondary text-xs">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {products.map((product) => {
              const institution = getInstitutionById(product.institutionId);
              return (
                <tr
                  key={product.id}
                  className="hover:bg-subtle/30 transition-colors"
                >
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <ReliabilityBadge score={product.reliabilityScore} size="sm" />
                      <span className="text-foreground text-xs font-medium">
                        {institution?.name || "Unknown"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-foreground text-xs">
                    {product.name}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span className="font-semibold text-brand text-xs">
                      {formatRate(product.interestRate)}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-text-secondary text-xs">
                    {formatTenorRange(product.tenorMin, product.tenorMax)}
                  </td>
                  <td className="px-4 py-2.5 text-center">
                    <span
                      className={cn(
                        "inline-block px-2 py-0.5 rounded-full text-[10px] font-medium",
                        product.productActive
                          ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                      )}
                    >
                      {product.productActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
