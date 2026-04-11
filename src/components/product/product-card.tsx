"use client";

import { motion } from "framer-motion";
import { cn, formatNGN, formatRate, formatTenorRange, timeAgo } from "@/lib/utils";
import { getInstitutionById } from "@/lib/data";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
  compact?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  index = 0,
  compact = false,
  className,
}: ProductCardProps) {
  const institution = getInstitutionById(product.institutionId);
  const applyUrl = product.affiliateLink || institution?.websiteUrl || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      className={cn(
        "relative bg-card rounded-[14px] p-5 transition-shadow duration-300",
        "shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)]",
        "border border-border",
        product.reliabilityScore === "D" && "border-red-300 dark:border-red-800",
        className
      )}
    >
      {/* Sponsored indicator */}
      {product.isSponsored && (
        <span className="absolute top-3 left-3 text-[10px] font-medium text-text-secondary uppercase tracking-wider">
          Sponsored
        </span>
      )}

      {/* Reliability badge - top right */}
      <div className="absolute top-3 right-3">
        <ReliabilityBadge score={product.reliabilityScore} showLabel size="sm" />
      </div>

      {/* D-rated warning */}
      {product.reliabilityScore === "D" && (
        <div className="mb-3 rounded-lg bg-red-50 dark:bg-red-950/30 px-3 py-2 text-xs text-red-700 dark:text-red-400">
          This listing has not been fully verified. Proceed with caution.
        </div>
      )}

      <div className={cn("mt-2", product.isSponsored && "mt-5")}>
        {/* Institution name */}
        <p className="text-xs font-medium text-text-secondary mb-1">
          {institution?.name || "Unknown Institution"}
        </p>

        {/* Product name */}
        <h3 className="text-base font-semibold text-foreground leading-tight mb-3">
          {product.name}
        </h3>

        {/* Rate - the hero number */}
        <div className="mb-3">
          <span className="text-2xl font-bold text-brand">
            {formatRate(product.interestRate)}
          </span>
          <span className="text-xs text-text-secondary ml-1">
            {product.category === "Loan" ? "monthly" : "p.a."}
          </span>
        </div>

        {!compact && (
          <>
            {/* Key details */}
            <div className="space-y-2 mb-3">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Tenor</span>
                <span className="font-medium text-foreground">
                  {formatTenorRange(product.tenorMin, product.tenorMax)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Minimum</span>
                <span className="font-medium text-foreground">
                  {formatNGN(product.minimumAmount)}
                </span>
              </div>
              {product.ndicInsured && (
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">NDIC Insured</span>
                  <span className="font-medium text-green-600 dark:text-green-400">
                    Yes
                  </span>
                </div>
              )}
            </div>

            {/* Apply button */}
            {applyUrl && (
              <a
                href={applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2.5 rounded-full bg-brand text-white text-sm font-medium transition-all duration-200 hover:opacity-90 active:scale-[0.98] mb-3 min-h-[44px] leading-[28px]"
              >
                Apply Now
              </a>
            )}

            {/* Last verified */}
            <div className="pt-3 border-t border-border">
              <p className="text-[11px] text-text-secondary">
                Last verified: {timeAgo(product.lastVerified)}
              </p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
