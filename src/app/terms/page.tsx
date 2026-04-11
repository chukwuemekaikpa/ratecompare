import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "Terms of Use",
  description: "RateCompare terms of use and service agreement.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Terms of Use
          </h1>
          <p className="text-sm text-text-secondary mb-8">
            Last updated: April 2026
          </p>

          <div className="space-y-6 text-[15px] text-foreground/90 leading-[1.8]">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                1. About RateCompare
              </h2>
              <p>
                RateCompare is a financial product comparison platform that
                aggregates and displays information about financial products
                offered by regulated Nigerian institutions. We are an
                informational platform only and do not provide financial advice.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                2. Use of Service
              </h2>
              <p>By using RateCompare, you agree to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Provide accurate information when creating an account</li>
                <li>
                  Use the platform for personal, non-commercial comparison
                  purposes
                </li>
                <li>Not scrape, copy, or redistribute our data</li>
                <li>Not attempt to circumvent access controls or gates</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                3. Accuracy of Information
              </h2>
              <p>
                While we verify rates and product information against regulatory
                databases and institutional sources, we cannot guarantee 100%
                accuracy at all times. Financial product rates and terms are
                subject to change by the offering institutions. Always verify
                directly with the financial institution before making any
                financial decision.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                4. Reliability Scores
              </h2>
              <p>
                Our reliability scoring system (A, B, C, D) reflects our
                assessment of data verification quality, not a recommendation or
                endorsement of any institution or product. Scores are based on
                regulatory status, data recency, accuracy checks, and
                institutional history.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                5. Affiliate Links
              </h2>
              <p>
                Some product listings may include affiliate links. When you
                click through to a financial institution, we may receive a
                referral fee. This does not affect our reliability scoring or
                product rankings. Sponsored listings are clearly marked.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                6. Account Termination
              </h2>
              <p>
                We reserve the right to suspend or terminate accounts that
                violate these terms. You may delete your account at any time by
                contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                7. Limitation of Liability
              </h2>
              <p>
                RateCompare is not liable for any financial decisions made based
                on information displayed on our platform. We are an
                informational service and do not provide financial, investment,
                or legal advice.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                8. Changes to Terms
              </h2>
              <p>
                We may update these terms from time to time. Continued use of
                the platform after changes constitutes acceptance of the updated
                terms.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                9. Contact
              </h2>
              <p>
                For questions about these terms, contact us at
                legal@ratecompare.ng
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
