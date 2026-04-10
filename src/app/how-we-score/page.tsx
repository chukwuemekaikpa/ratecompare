import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ReliabilityBadge } from "@/components/trust/reliability-badge";
import { RELIABILITY_CONFIG } from "@/types";
import type { ReliabilityScore } from "@/types";

export const metadata = {
  title: "How We Score",
  description:
    "Learn how RateCompare verifies and scores financial products using regulatory data from CBN, SEC, and NDIC.",
};

const badges: ReliabilityScore[] = ["A", "B", "C", "D"];

const dimensions = [
  {
    name: "Regulatory License Status",
    weight: "35%",
    source: "CBN, SEC, NDIC public registers",
    method: "Weekly automated check against official registers",
  },
  {
    name: "Rate Data Recency",
    weight: "25%",
    source: "Institution website, official disclosures",
    method: "Last verified timestamp; auto-degrade score after threshold",
  },
  {
    name: "Rate Data Accuracy",
    weight: "20%",
    source: "Cross-reference against multiple independent sources",
    method: "Manual spot-check + cross-validation with regulatory disclosures",
  },
  {
    name: "Institutional History",
    weight: "10%",
    source: "NDIC insurance status, CBN sanctions list",
    method: "Quarterly sanction and enforcement action review",
  },
  {
    name: "User Flag History",
    weight: "10%",
    source: "User-reported data inaccuracies",
    method: "Weighted by reporter credibility; triggers manual review",
  },
];

export default function HowWeScorePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            How We Score
          </h1>
          <p className="text-base text-text-secondary leading-relaxed mb-10">
            Every listing on RateCompare carries a reliability score. This is not
            a marketing badge. It is computed algorithmically across five
            dimensions, verified against regulatory databases, and updated
            continuously.
          </p>

          {/* Score grades */}
          <section className="mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Reliability Grades
            </h2>
            <div className="space-y-3">
              {badges.map((score) => {
                const config = RELIABILITY_CONFIG[score];
                return (
                  <div
                    key={score}
                    className="flex items-start gap-4 bg-card rounded-[14px] p-4 shadow-[var(--card-shadow)] border border-border"
                  >
                    <ReliabilityBadge score={score} size="lg" />
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        Grade {score}: {config.label}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {config.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Scoring dimensions */}
          <section className="mb-12">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Scoring Dimensions
            </h2>
            <div className="space-y-4">
              {dimensions.map((dim) => (
                <div
                  key={dim.name}
                  className="bg-card rounded-[14px] p-4 shadow-[var(--card-shadow)] border border-border"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-foreground">
                      {dim.name}
                    </h3>
                    <span className="text-sm font-bold text-brand">
                      {dim.weight}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary mb-1">
                    <span className="font-medium">Source:</span> {dim.source}
                  </p>
                  <p className="text-xs text-text-secondary">
                    <span className="font-medium">Method:</span> {dim.method}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key principles */}
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Key Principles
            </h2>
            <div className="space-y-3">
              {[
                "Sponsored listings cannot improve their reliability score through a commercial relationship. This is enforced at the data schema level.",
                "Rate data is never accepted solely from the institution itself. It must be cross-referenced with at least one independent source.",
                "Any rate falling outside two standard deviations from the category average triggers a mandatory manual review before publishing.",
                "All score changes are logged in an immutable audit trail.",
              ].map((principle, i) => (
                <div
                  key={i}
                  className="flex gap-3 text-sm text-text-secondary leading-relaxed"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0" />
                  <p>{principle}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
