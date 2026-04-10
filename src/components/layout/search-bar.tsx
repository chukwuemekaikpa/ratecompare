"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { allProducts as products, allInstitutions as institutions } from "@/lib/data";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { formatRate } from "@/lib/utils";

interface SearchResult {
  type: "product" | "institution";
  id: string;
  title: string;
  subtitle: string;
  rate?: number;
  reliabilityScore?: "A" | "B" | "C" | "D";
  href: string;
}

export function SearchBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim() || query.length < 2) return [];

    const q = query.toLowerCase();
    const matched: SearchResult[] = [];

    // Search products
    products
      .filter(
        (p) =>
          p.productActive &&
          (p.name.toLowerCase().includes(q) ||
            p.subcategory.toLowerCase().includes(q))
      )
      .slice(0, 5)
      .forEach((p) => {
        const inst = institutions.find((i) => i.id === p.institutionId);
        matched.push({
          type: "product",
          id: p.id,
          title: p.name,
          subtitle: inst?.name || "",
          rate: p.interestRate,
          reliabilityScore: p.reliabilityScore,
          href: `/category/${p.category.toLowerCase().replace("_", "-")}`,
        });
      });

    // Search institutions
    institutions
      .filter((i) => i.name.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((i) => {
        matched.push({
          type: "institution",
          id: i.id,
          title: i.name,
          subtitle: `${i.type} | ${i.regulator}`,
          href: `/institution/${i.slug}`,
        });
      });

    return matched;
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div
        className={cn(
          "flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all",
          "bg-subtle min-h-[44px]",
          focused
            ? "border-brand ring-2 ring-brand/20"
            : "border-border hover:border-brand/30"
        )}
      >
        <Search size={16} className="text-text-secondary flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="Search products, institutions..."
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-text-secondary outline-none"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="p-1 rounded-full hover:bg-background transition-colors"
          >
            <X size={14} className="text-text-secondary" />
          </button>
        )}
      </div>

      {/* Results dropdown */}
      <AnimatePresence>
        {focused && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border overflow-hidden z-50"
          >
            {results.map((result) => (
              <a
                key={`${result.type}-${result.id}`}
                href={result.href}
                className="flex items-center gap-3 px-4 py-3 hover:bg-subtle transition-colors border-b border-border last:border-b-0"
                onClick={() => setFocused(false)}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {result.title}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {result.subtitle}
                  </p>
                </div>
                {result.rate && (
                  <span className="text-sm font-bold text-brand flex-shrink-0">
                    {formatRate(result.rate)}
                  </span>
                )}
                {result.reliabilityScore && (
                  <ReliabilityBadge
                    score={result.reliabilityScore}
                    size="sm"
                  />
                )}
              </a>
            ))}

            {/* Gate hint for anonymous users */}
            {results.length >= 3 && (
              <div className="px-4 py-2.5 bg-subtle text-center">
                <span className="text-xs text-text-secondary">
                  Sign up to see all search results
                </span>
              </div>
            )}
          </motion.div>
        )}

        {focused && query.length >= 2 && results.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border p-4 text-center z-50"
          >
            <p className="text-sm text-text-secondary">
              No results for &ldquo;{query}&rdquo;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
