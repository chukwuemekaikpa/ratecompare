"use client";

import { allProducts as products, getInstitutionById } from "@/lib/data";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { timeAgo } from "@/lib/utils";

export default function AdminVerificationPage() {
  // Products needing review: those not verified in 7+ days
  const needsReview = products
    .filter((p) => {
      const daysSinceVerified =
        (Date.now() - new Date(p.lastVerified).getTime()) / 86400000;
      return p.productActive && daysSinceVerified > 7;
    })
    .sort(
      (a, b) =>
        new Date(a.lastVerified).getTime() -
        new Date(b.lastVerified).getTime()
    );

  const recentlyVerified = products
    .filter((p) => {
      const daysSinceVerified =
        (Date.now() - new Date(p.lastVerified).getTime()) / 86400000;
      return p.productActive && daysSinceVerified <= 7;
    })
    .sort(
      (a, b) =>
        new Date(b.lastVerified).getTime() -
        new Date(a.lastVerified).getTime()
    );

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <h1 className="text-xl font-bold text-foreground mb-1">
        Verification Queue
      </h1>
      <p className="text-sm text-text-secondary mb-6">
        Review and verify product data accuracy
      </p>

      {/* Needs review */}
      <section className="mb-8">
        <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          Needs Review ({needsReview.length})
        </h2>
        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border">
          {needsReview.length === 0 ? (
            <div className="p-6 text-center text-sm text-text-secondary">
              All products are up to date
            </div>
          ) : (
            needsReview.map((product) => {
              const institution = getInstitutionById(product.institutionId);
              return (
                <div
                  key={product.id}
                  className="px-4 py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground truncate">
                        {product.name}
                      </p>
                      <ReliabilityBadge
                        score={product.reliabilityScore}
                        size="sm"
                      />
                    </div>
                    <p className="text-xs text-text-secondary">
                      {institution?.name} | Last verified:{" "}
                      {timeAgo(product.lastVerified)}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button className="px-3 py-1.5 rounded-full bg-brand text-white text-xs font-medium hover:opacity-90 min-h-[36px]">
                      Verify
                    </button>
                    <button className="px-3 py-1.5 rounded-full border border-border text-xs font-medium text-text-secondary hover:text-foreground min-h-[36px]">
                      Flag
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Recently verified */}
      <section>
        <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          Recently Verified ({recentlyVerified.length})
        </h2>
        <div className="bg-card rounded-[14px] shadow-[var(--card-shadow)] border border-border divide-y divide-border">
          {recentlyVerified.map((product) => {
            const institution = getInstitutionById(product.institutionId);
            return (
              <div
                key={product.id}
                className="px-4 py-3 flex items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate">
                      {product.name}
                    </p>
                    <ReliabilityBadge
                      score={product.reliabilityScore}
                      size="sm"
                    />
                  </div>
                  <p className="text-xs text-text-secondary">
                    {institution?.name} | Verified{" "}
                    {timeAgo(product.lastVerified)}
                  </p>
                </div>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium flex-shrink-0">
                  Up to date
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
