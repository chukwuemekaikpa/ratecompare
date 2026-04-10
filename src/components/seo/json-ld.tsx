import type { Product } from "@/types";
import { getInstitutionById } from "@/lib/data";

interface WebsiteJsonLdProps {
  url?: string;
}

export function WebsiteJsonLd({ url = "https://ratecompare.ng" }: WebsiteJsonLdProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "RateCompare",
    url,
    description:
      "Nigeria's most trusted financial rate comparison platform. Compare loans, savings, fixed deposits, and investment products across all regulated institutions.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface ProductJsonLdProps {
  product: Product;
}

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  const institution = getInstitutionById(product.institutionId);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialProduct",
    name: product.name,
    description: `${product.name} from ${institution?.name || "Unknown"} - ${product.interestRate}% ${product.category === "Loan" ? "monthly rate" : "p.a."}`,
    provider: {
      "@type": "FinancialService",
      name: institution?.name,
      url: institution?.websiteUrl,
    },
    interestRate: product.interestRate,
    amount: {
      "@type": "MonetaryAmount",
      currency: "NGN",
      minValue: product.minimumAmount,
      maxValue: product.maximumAmount,
    },
    category: product.category.replace("_", " "),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
