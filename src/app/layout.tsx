import type { Metadata } from "next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/components/providers/auth-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RateCompare | Compare Financial Rates Across Nigeria",
    template: "%s | RateCompare",
  },
  description:
    "Nigeria's most trusted financial rate comparison platform. Compare loans, savings, fixed deposits, and investment products across all regulated institutions.",
  keywords: [
    "Nigeria financial rates",
    "compare loan rates Nigeria",
    "best fixed deposit rates Nigeria",
    "savings account comparison",
    "investment rates Nigeria",
    "CBN regulated banks",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "RateCompare",
    title: "RateCompare | Compare Financial Rates Across Nigeria",
    description:
      "Nigeria's most trusted financial rate comparison platform. Compare loans, savings, fixed deposits, and investment products across all regulated institutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RateCompare | Compare Financial Rates Across Nigeria",
    description:
      "Nigeria's most trusted financial rate comparison platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
