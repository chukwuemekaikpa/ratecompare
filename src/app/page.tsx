import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/hero/hero-section";
import { ProductListing } from "@/components/product/product-listing";
import { TrustSection } from "@/components/trust/trust-section";
import { NewsStrip } from "@/components/news/news-strip";
import { HowItWorks } from "@/components/hero/how-it-works";
import { WebsiteJsonLd } from "@/components/seo/json-ld";
import { newsArticles } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <WebsiteJsonLd />
      <Header />

      <main className="flex-1">
        {/* Hero with phone mockups */}
        <HeroSection />

        {/* Category selector + Top 3 products + Signup gate */}
        <ProductListing />

        {/* Trust and verification section */}
        <TrustSection />

        {/* News strip */}
        <NewsStrip articles={newsArticles} />

        {/* How it works */}
        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}
