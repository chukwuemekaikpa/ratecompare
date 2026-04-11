import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "About",
  description:
    "RateCompare is Nigeria's most trusted financial rate comparison platform.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
            About RateCompare
          </h1>

          <div className="space-y-6 text-[15px] text-foreground/90 leading-[1.8]">
            <p>
              RateCompare is Nigeria's first regulatory-backed financial product
              comparison platform. We aggregate, verify, and present financial
              product data from across every regulated institution in Nigeria,
              making it simple for consumers and businesses to find the best
              rates.
            </p>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Our Mission
              </h2>
              <p>
                To bring transparency and trust to financial product selection in
                Nigeria. We believe every Nigerian deserves access to clear,
                verified information when making financial decisions, whether
                it's choosing a savings account, comparing loan rates, or
                evaluating investment options.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                What We Do
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Aggregate</strong> lending, savings, fixed deposit, and
                  investment products across regulated institutions
                </li>
                <li>
                  <strong>Verify</strong> each listing against CBN, SEC, and NDIC
                  regulatory databases with a reliability score (A/B/C/D)
                </li>
                <li>
                  <strong>Present</strong> data in a clean, trust-first comparison
                  interface designed for mobile
                </li>
                <li>
                  <strong>Update</strong> rates regularly to ensure accuracy and
                  freshness
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Our Independence
              </h2>
              <p>
                RateCompare is not a bank, fintech, or financial advisory
                service. We are an independent platform that sits above all
                institutions, providing unbiased comparison data. Sponsored
                listings are clearly marked and cannot influence reliability
                scores.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Contact
              </h2>
              <p>
                Have questions, suggestions, or data corrections? Reach us at
                hello@ratecompare.ng
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
