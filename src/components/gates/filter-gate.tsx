"use client";

import { cn } from "@/lib/utils";

export function FilterGate({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-2 opacity-60 pointer-events-none select-none relative",
        className
      )}
    >
      {["Interest Rate", "Tenor", "Institution Type", "Minimum Amount"].map(
        (filter) => (
          <div
            key={filter}
            className="px-3 py-2 rounded-full bg-subtle border border-border text-xs text-text-secondary"
          >
            {filter}
          </div>
        )
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="px-3 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-medium border border-brand/20 backdrop-blur-sm">
          Sign up to filter
        </span>
      </div>
    </div>
  );
}
