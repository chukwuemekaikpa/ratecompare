"use client";

import { cn } from "@/lib/utils";
import type { ReliabilityScore } from "@/types";
import { RELIABILITY_CONFIG } from "@/types";

interface ReliabilityBadgeProps {
  score: ReliabilityScore;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: "w-6 h-6 text-xs",
  md: "w-8 h-8 text-sm",
  lg: "w-10 h-10 text-base",
};

const colorStyles: Record<ReliabilityScore, string> = {
  A: "bg-green-100 text-green-700 border-green-300 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800",
  B: "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-950/50 dark:text-blue-400 dark:border-blue-800",
  C: "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800",
  D: "bg-red-100 text-red-700 border-red-300 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800",
};

export function ReliabilityBadge({
  score,
  size = "md",
  showLabel = false,
  className,
}: ReliabilityBadgeProps) {
  const config = RELIABILITY_CONFIG[score];

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full border font-semibold",
          sizeStyles[size],
          colorStyles[score]
        )}
        title={`${config.label}: ${config.description}`}
      >
        {score}
      </div>
      {showLabel && (
        <span
          className={cn(
            "text-xs font-medium",
            score === "A" && "text-green-700 dark:text-green-400",
            score === "B" && "text-blue-700 dark:text-blue-400",
            score === "C" && "text-amber-700 dark:text-amber-400",
            score === "D" && "text-red-700 dark:text-red-400"
          )}
        >
          {config.label}
        </span>
      )}
    </div>
  );
}
