"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/providers/auth-provider";

export function FilterGate({ className }: { className?: string }) {
  const { user } = useAuth();

  // If user is logged in, don't show the gate
  if (user) return null;

  return (
    <div
      className={cn(
        "relative rounded-[14px] border border-border bg-subtle/50 p-3",
        className
      )}
    >
      <div className="flex flex-wrap gap-2 opacity-40 pointer-events-none select-none">
        {["Interest Rate", "Tenor", "Institution Type", "Minimum Amount"].map(
          (filter) => (
            <div
              key={filter}
              className="px-3 py-2 rounded-full bg-card border border-border text-xs text-text-secondary"
            >
              {filter}
            </div>
          )
        )}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Link
          href="/signup?redirect=/"
          className="px-4 py-2 rounded-full bg-brand/10 text-brand text-xs font-medium border border-brand/20 backdrop-blur-sm hover:bg-brand/20 transition-colors"
        >
          Sign up to filter
        </Link>
      </div>
    </div>
  );
}
