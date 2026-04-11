import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata = {
  title: "Privacy Policy",
  description: "RateCompare privacy policy - how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-text-secondary mb-8">
            Last updated: April 2026
          </p>

          <div className="space-y-6 text-[15px] text-foreground/90 leading-[1.8]">
            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                1. Information We Collect
              </h2>
              <p>
                When you create an account on RateCompare, we collect your name
                and email address. We also collect usage data such as which
                products you view, compare, and save.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                2. How We Use Your Information
              </h2>
              <p>We use your information to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Provide and maintain our comparison service</li>
                <li>Save your product comparisons and preferences</li>
                <li>Send rate alerts you have opted into</li>
                <li>Improve our platform and user experience</li>
                <li>Communicate important updates about our service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                3. Data Security
              </h2>
              <p>
                We implement industry-standard security measures to protect your
                personal data. Passwords are hashed using bcrypt and sessions
                are managed via encrypted JWT tokens stored in secure HTTP-only
                cookies.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                4. Data Sharing
              </h2>
              <p>
                We do not sell your personal data to third parties. When you
                click through to a financial institution via our platform, that
                institution may collect data according to their own privacy
                policy. We track affiliate clicks for business purposes but do
                not share your personal information with partner institutions.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                5. Cookies
              </h2>
              <p>
                We use essential cookies to maintain your session and
                preferences (such as dark/light mode). We do not use third-party
                tracking cookies.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                6. Your Rights
              </h2>
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>Access your personal data</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your account and data</li>
                <li>Withdraw consent for data processing</li>
                <li>Export your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-foreground mb-2">
                7. Contact Us
              </h2>
              <p>
                For privacy-related questions or requests, please contact us at
                privacy@ratecompare.ng
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
