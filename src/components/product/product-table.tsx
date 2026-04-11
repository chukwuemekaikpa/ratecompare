"use client";

import { motion } from "framer-motion";
import { cn, formatNGN, formatRate, formatTenorRange } from "@/lib/utils";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { getInstitutionById, getProductsByCategory } from "@/lib/data";
import type { ProductCategory } from "@/types";
import { X } from "lucide-react";

interface ProductTableProps {
  category: ProductCategory;
  onClose: () => void;
  className?: string;
  limit?: number;
}

export function ProductTable({ category, onClose, className, limit }: ProductTableProps) {
  const allProducts = getProductsByCategory(category);
  const products = limit ? allProducts.slice(0, limit) : allProducts;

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
          className="p-2 rounded-lg hover:bg-card transition-colors text-text-secondary hover:text-foreground min-h-[36px] min-w-[36px] flex items-center justify-center"
        >
          <X size={16} />
        </button>
      </div>

      {/* Scrollable table wrapper */}
      <div className="overflow-x-auto -webkit-overflow-scrolling-touch">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-border bg-subtle/50">
              <th className="text-left px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs sticky left-0 bg-subtle/50 z-10">
                Institution
              </th>
              <th className="text-left px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Product
              </th>
              <th className="text-right px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Rate
              </th>
              <th className="text-left px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Tenure
              </th>
              <th className="text-right px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Min Amount
              </th>
              <th className="text-center px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Score
              </th>
              <th className="text-center px-3 sm:px-4 py-2.5 font-medium text-text-secondary text-xs">
                Action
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
                  <td className="px-3 sm:px-4 py-2.5 sticky left-0 bg-card z-10">
                    <span className="text-foreground text-xs font-medium whitespace-nowrap">
                      {institution?.name || "Unknown"}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-foreground text-xs whitespace-nowrap">
                    {product.name}
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-right">
                    <span className="font-semibold text-brand text-xs">
                      {formatRate(product.interestRate)}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-text-secondary text-xs whitespace-nowrap">
                    {formatTenorRange(product.tenorMin, product.tenorMax)}
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-right text-text-secondary text-xs whitespace-nowrap">
                    {formatNGN(product.minimumAmount)}
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-center">
                    <ReliabilityBadge score={product.reliabilityScore} size="sm" />
                  </td>
                  <td className="px-3 sm:px-4 py-2.5 text-center">
                    {(() => {
                      const url = product.affiliateLink || institution?.websiteUrl;
                      return url ? (
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3 py-1.5 rounded-full bg-brand text-white text-xs font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                        >
                          Apply
                        </a>
                      ) : null;
                    })()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile scroll hint */}
      <div className="sm:hidden px-4 py-2 bg-subtle/30 border-t border-border">
        <p className="text-[10px] text-text-secondary text-center">
          Swipe left to see more columns
        </p>
      </div>
    </motion.div>
  );
}
