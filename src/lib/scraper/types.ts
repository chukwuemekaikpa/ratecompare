export interface ScraperConfig {
  institutionId: string;
  institutionName: string;
  /** Primary website URL */
  websiteUrl: string;
  /** Specific URLs to scrape for rate data */
  ratePages: RatePageConfig[];
  /** Whether this site is known to be scrapable (static HTML with rates) */
  scrapable: boolean;
  /** Notes for admin about this institution's scraping status */
  notes?: string;
}

export interface RatePageConfig {
  /** URL to fetch */
  url: string;
  /** What category of product this page covers */
  category: "Loan" | "Savings" | "Fixed_Deposit" | "Investment" | "All";
  /** CSS selectors to try for extracting rate data */
  selectors?: string[];
  /** Custom regex patterns for this specific page */
  patterns?: string[];
}

export interface ScrapedRate {
  institutionId: string;
  institutionName: string;
  /** The URL this rate was found on */
  sourceUrl: string;
  /** Raw text context where the rate was found */
  context: string;
  /** Extracted rate value as a number */
  rate: number;
  /** What the rate appears to be for */
  rateLabel: string;
  /** Category if determinable */
  category?: "Loan" | "Savings" | "Fixed_Deposit" | "Investment";
  /** Confidence: high (specific selector match), medium (pattern match), low (generic regex) */
  confidence: "high" | "medium" | "low";
}

export interface ScrapeResult {
  institutionId: string;
  institutionName: string;
  websiteUrl: string;
  status: "success" | "partial" | "failed" | "unreachable" | "not_scrapable";
  rates: ScrapedRate[];
  error?: string;
  /** HTTP status code if we got one */
  httpStatus?: number;
  /** Time taken in ms */
  duration: number;
}

export interface RateChange {
  productId: string;
  productName: string;
  institutionId: string;
  institutionName: string;
  field: string;
  oldValue: string;
  newValue: string;
  source: string;
  confidence: "high" | "medium" | "low";
  approved: boolean | null;
}

export interface ScrapeJobResult {
  totalInstitutions: number;
  scraped: number;
  successful: number;
  failed: number;
  unreachable: number;
  notScrapable: number;
  changes: RateChange[];
  results: ScrapeResult[];
  startedAt: string;
  completedAt: string;
}
