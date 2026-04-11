import Link from "next/link";
import { BrandLogo } from "./brand-logo";

export function Footer() {
  return (
    <footer className="bg-subtle border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-1">
            <div className="mb-4">
              <BrandLogo size="sm" href="/" />
            </div>
            <p className="text-sm text-text-secondary leading-relaxed">
              Nigeria's most trusted financial rate comparison platform.
            </p>
          </div>

          {/* Compare */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Compare
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/category/loans"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Loans
                </Link>
              </li>
              <li>
                <Link
                  href="/category/savings"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Savings
                </Link>
              </li>
              <li>
                <Link
                  href="/category/fixed-deposits"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Fixed Deposits
                </Link>
              </li>
              <li>
                <Link
                  href="/category/investments"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Investments
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/how-we-score"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  How We Score
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">
              Legal
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-text-secondary hover:text-foreground transition-colors"
                >
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer + copyright */}
        <div className="mt-10 pt-6 border-t border-border">
          <p className="text-xs text-text-secondary leading-relaxed mb-4">
            RateCompare is an informational platform only. We do not provide
            financial advice. Rates displayed are subject to institution terms
            and conditions. Always verify directly with the financial institution
            before making any financial decision.
          </p>
          <p className="text-xs text-text-secondary">
            &copy; {new Date().getFullYear()} RateCompare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
