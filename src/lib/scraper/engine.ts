import * as cheerio from "cheerio";
import type {
  ScraperConfig,
  ScrapedRate,
  ScrapeResult,
  ScrapeJobResult,
  RateChange,
} from "./types";
import { getAllScraperConfigs, getScraperConfig } from "./configs";
import { prisma } from "@/lib/db";
import { allProducts as fallbackProducts, allInstitutions as fallbackInstitutions } from "@/lib/data";

const FETCH_TIMEOUT = 10000; // 10 seconds per request
const BATCH_SIZE = 5; // parallel requests per batch
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

/**
 * Rate extraction patterns.
 * These regex patterns look for common ways rates are displayed on financial websites.
 */
const RATE_PATTERNS = [
  // "XX.X% interest" or "XX.X% per annum" or "XX.X% p.a."
  /(\d{1,2}(?:\.\d{1,2})?)\s*%\s*(?:interest|per\s*annum|p\.?\s*a\.?|annual|yearly|rate)/gi,
  // "interest rate of XX.X%" or "rate of XX.X%"
  /(?:interest\s*rate|rate|yield|return)\s*(?:of|:|\s)\s*(\d{1,2}(?:\.\d{1,2})?)\s*%/gi,
  // "up to XX.X%" in financial context
  /(?:up\s*to|as\s*high\s*as|earn|get)\s*(\d{1,2}(?:\.\d{1,2})?)\s*%/gi,
  // "XX.X% - XX.X%" range patterns
  /(\d{1,2}(?:\.\d{1,2})?)\s*%\s*[-–]\s*(\d{1,2}(?:\.\d{1,2})?)\s*%/gi,
  // Standalone "XX.X%" near financial keywords (within 100 chars)
  /(\d{1,2}(?:\.\d{1,2})?)\s*%/gi,
];

/** Keywords that indicate different product categories */
const CATEGORY_KEYWORDS = {
  Loan: ["loan", "credit", "borrow", "lending", "advance", "overdraft", "mortgage"],
  Savings: ["savings", "save", "deposit account", "current account", "high yield", "target save"],
  Fixed_Deposit: ["fixed deposit", "term deposit", "fixed income", "safelock", "lock", "tenor"],
  Investment: [
    "invest",
    "mutual fund",
    "money market",
    "treasury",
    "bond",
    "equity",
    "fund",
    "portfolio",
    "returns",
  ],
} as const;

/**
 * Fetch a URL with timeout and return HTML content.
 */
async function fetchPage(url: string): Promise<{ html: string; status: number } | { error: string; status?: number }> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
    });

    clearTimeout(timeout);

    if (!response.ok) {
      return { error: `HTTP ${response.status}`, status: response.status };
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      return { error: `Non-HTML content: ${contentType}`, status: response.status };
    }

    const html = await response.text();
    return { html, status: response.status };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message.includes("abort")) {
      return { error: "Timeout (10s)" };
    }
    return { error: message };
  }
}

/**
 * Extract visible text content from HTML, cleaning scripts/styles.
 */
function extractTextContent(html: string): string {
  const $ = cheerio.load(html);
  $("script, style, noscript, svg, path").remove();
  return $("body").text().replace(/\s+/g, " ").trim();
}

/**
 * Extract rates from HTML using both selectors and regex patterns.
 */
function extractRates(
  html: string,
  url: string,
  institutionId: string,
  institutionName: string,
  pageCategory?: "Loan" | "Savings" | "Fixed_Deposit" | "Investment" | "All",
  customSelectors?: string[]
): ScrapedRate[] {
  const $ = cheerio.load(html);
  const rates: ScrapedRate[] = [];
  const seen = new Set<string>(); // deduplicate

  // Step 1: Try custom CSS selectors
  if (customSelectors?.length) {
    for (const selector of customSelectors) {
      $(selector).each((_i, el) => {
        const text = $(el).text().trim();
        const rateMatch = text.match(/(\d{1,2}(?:\.\d{1,2})?)\s*%/);
        if (rateMatch) {
          const rate = parseFloat(rateMatch[1]);
          const key = `${institutionId}-${rate}-selector`;
          if (!seen.has(key) && rate > 0 && rate <= 50) {
            seen.add(key);
            rates.push({
              institutionId,
              institutionName,
              sourceUrl: url,
              context: text.slice(0, 200),
              rate,
              rateLabel: text.slice(0, 100),
              category: pageCategory === "All" ? undefined : pageCategory,
              confidence: "high",
            });
          }
        }
      });
    }
  }

  // Step 2: Look for rate tables (common pattern on bank websites)
  $("table").each((_i, table) => {
    const tableText = $(table).text().toLowerCase();
    const hasRateKeywords =
      tableText.includes("rate") ||
      tableText.includes("interest") ||
      tableText.includes("yield") ||
      tableText.includes("%");

    if (hasRateKeywords) {
      $(table)
        .find("tr")
        .each((_j, row) => {
          const cells = $(row).find("td, th");
          const rowText = $(row).text().trim();
          const rateMatch = rowText.match(/(\d{1,2}(?:\.\d{1,2})?)\s*%/);
          if (rateMatch && cells.length >= 2) {
            const rate = parseFloat(rateMatch[1]);
            const label = cells.first().text().trim();
            const key = `${institutionId}-${rate}-table-${label}`;
            if (!seen.has(key) && rate > 0 && rate <= 50) {
              seen.add(key);
              rates.push({
                institutionId,
                institutionName,
                sourceUrl: url,
                context: rowText.slice(0, 200),
                rate,
                rateLabel: label || rowText.slice(0, 100),
                category: pageCategory === "All" ? detectCategory(rowText) : pageCategory,
                confidence: "medium",
              });
            }
          }
        });
    }
  });

  // Step 3: Look for rate-related elements (spans, divs with rate classes/content)
  const rateSelectors = [
    "[class*='rate']",
    "[class*='interest']",
    "[class*='yield']",
    "[class*='percent']",
    "[class*='apy']",
    "[class*='apr']",
    "[data-rate]",
    "[data-interest]",
  ];
  for (const sel of rateSelectors) {
    $(sel).each((_i, el) => {
      const text = $(el).text().trim();
      const rateMatch = text.match(/(\d{1,2}(?:\.\d{1,2})?)\s*%/);
      if (rateMatch) {
        const rate = parseFloat(rateMatch[1]);
        const key = `${institutionId}-${rate}-classAttr`;
        if (!seen.has(key) && rate > 0 && rate <= 50) {
          seen.add(key);
          rates.push({
            institutionId,
            institutionName,
            sourceUrl: url,
            context: text.slice(0, 200),
            rate,
            rateLabel: text.slice(0, 100),
            category: pageCategory === "All" ? detectCategory(text) : pageCategory,
            confidence: "medium",
          });
        }
      }
    });
  }

  // Step 4: Regex scan on the full body text
  const bodyText = extractTextContent(html);
  for (const pattern of RATE_PATTERNS.slice(0, -1)) {
    // skip the last catch-all
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(bodyText)) !== null) {
      const rate = parseFloat(match[1]);
      const contextStart = Math.max(0, match.index - 50);
      const contextEnd = Math.min(bodyText.length, match.index + match[0].length + 50);
      const context = bodyText.slice(contextStart, contextEnd);
      const key = `${institutionId}-${rate}-regex-${context.slice(0, 30)}`;

      if (!seen.has(key) && rate > 0 && rate <= 50) {
        seen.add(key);
        rates.push({
          institutionId,
          institutionName,
          sourceUrl: url,
          context,
          rate,
          rateLabel: context.trim().slice(0, 100),
          category: pageCategory === "All" ? detectCategory(context) : pageCategory,
          confidence: "low",
        });
      }
    }
  }

  return rates;
}

/**
 * Detect product category from surrounding text context.
 */
function detectCategory(text: string): "Loan" | "Savings" | "Fixed_Deposit" | "Investment" | undefined {
  const lower = text.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        return category as keyof typeof CATEGORY_KEYWORDS;
      }
    }
  }
  return undefined;
}

/**
 * Scrape a single institution.
 */
async function scrapeInstitution(config: ScraperConfig): Promise<ScrapeResult> {
  const startTime = Date.now();
  const allRates: ScrapedRate[] = [];

  if (!config.websiteUrl && config.ratePages.length === 0) {
    return {
      institutionId: config.institutionId,
      institutionName: config.institutionName,
      websiteUrl: config.websiteUrl,
      status: "not_scrapable",
      rates: [],
      error: "No website URL configured",
      duration: Date.now() - startTime,
    };
  }

  let lastHttpStatus: number | undefined;
  let lastError: string | undefined;
  let anySuccess = false;

  for (const page of config.ratePages) {
    const result = await fetchPage(page.url);

    if ("error" in result) {
      lastError = result.error;
      lastHttpStatus = result.status;
      continue;
    }

    anySuccess = true;
    lastHttpStatus = result.status;

    const rates = extractRates(
      result.html,
      page.url,
      config.institutionId,
      config.institutionName,
      page.category,
      page.selectors
    );
    allRates.push(...rates);
  }

  // If no specific rate pages worked, try the homepage
  if (!anySuccess && config.websiteUrl) {
    const result = await fetchPage(config.websiteUrl);
    if (!("error" in result)) {
      anySuccess = true;
      lastHttpStatus = result.status;
      const rates = extractRates(
        result.html,
        config.websiteUrl,
        config.institutionId,
        config.institutionName,
        "All"
      );
      allRates.push(...rates);
    } else {
      lastError = result.error;
      lastHttpStatus = result.status;
    }
  }

  const status = !anySuccess
    ? "unreachable"
    : allRates.length > 0
    ? "success"
    : "partial";

  return {
    institutionId: config.institutionId,
    institutionName: config.institutionName,
    websiteUrl: config.websiteUrl,
    status,
    rates: allRates,
    error: lastError,
    httpStatus: lastHttpStatus,
    duration: Date.now() - startTime,
  };
}

/**
 * Load products from database, falling back to hardcoded data if DB is empty.
 */
async function loadProducts(): Promise<{ id: string; institutionId: string; name: string; category: string; interestRate: number; productActive: boolean }[]> {
  try {
    const dbProducts = await prisma.product.findMany({
      where: { productActive: true },
      select: {
        id: true,
        institutionId: true,
        name: true,
        category: true,
        interestRate: true,
        productActive: true,
      },
    });

    if (dbProducts.length > 0) {
      return dbProducts.map(p => ({
        ...p,
        interestRate: Number(p.interestRate),
      }));
    }
  } catch {
    // Fall through to hardcoded data
  }

  return fallbackProducts.filter(p => p.productActive).map(p => ({
    id: p.id,
    institutionId: p.institutionId,
    name: p.name,
    category: p.category,
    interestRate: p.interestRate,
    productActive: p.productActive,
  }));
}

/**
 * Load institutions from database, falling back to hardcoded data.
 */
async function loadInstitutions(): Promise<{ id: string; name: string }[]> {
  try {
    const dbInstitutions = await prisma.institution.findMany({
      where: { isActive: true },
      select: { id: true, name: true },
    });

    if (dbInstitutions.length > 0) {
      return dbInstitutions;
    }
  } catch {
    // Fall through
  }

  return fallbackInstitutions.map(i => ({ id: i.id, name: i.name }));
}

/**
 * Compare scraped rates against existing product data to find changes.
 */
async function findChanges(results: ScrapeResult[]): Promise<RateChange[]> {
  const changes: RateChange[] = [];
  const products = await loadProducts();
  const institutions = await loadInstitutions();

  for (const result of results) {
    if (result.status === "unreachable" || result.status === "not_scrapable") continue;

    // Get existing products for this institution
    const existingProducts = products.filter(
      (p) => p.institutionId === result.institutionId && p.productActive
    );

    for (const scrapedRate of result.rates) {
      // Try to match scraped rate to an existing product
      for (const product of existingProducts) {
        // Match by category if available
        if (scrapedRate.category && scrapedRate.category !== product.category) continue;

        // If the scraped rate differs from the existing rate
        const diff = Math.abs(scrapedRate.rate - product.interestRate);
        if (diff >= 0.1 && diff < 20) {
          // Reasonable change range, not a wild mismatch
          const inst = institutions.find((i) => i.id === result.institutionId);
          changes.push({
            productId: product.id,
            productName: product.name,
            institutionId: result.institutionId,
            institutionName: inst?.name || result.institutionName,
            field: "Interest Rate",
            oldValue: `${product.interestRate.toFixed(2)}%`,
            newValue: `${scrapedRate.rate.toFixed(2)}%`,
            source: scrapedRate.sourceUrl,
            confidence: scrapedRate.confidence,
            approved: null,
          });
          break; // one change per product
        }
      }
    }
  }

  // Deduplicate changes by productId (keep highest confidence)
  const seen = new Map<string, RateChange>();
  for (const change of changes) {
    const existing = seen.get(change.productId);
    if (
      !existing ||
      confidenceRank(change.confidence) > confidenceRank(existing.confidence)
    ) {
      seen.set(change.productId, change);
    }
  }

  return Array.from(seen.values());
}

function confidenceRank(c: "high" | "medium" | "low"): number {
  return c === "high" ? 3 : c === "medium" ? 2 : 1;
}

/**
 * Process institutions in parallel batches.
 */
async function processBatches(
  configs: ScraperConfig[],
  onProgress?: (completed: number, total: number) => void
): Promise<ScrapeResult[]> {
  const results: ScrapeResult[] = [];

  for (let i = 0; i < configs.length; i += BATCH_SIZE) {
    const batch = configs.slice(i, i + BATCH_SIZE);
    const batchResults = await Promise.all(batch.map(scrapeInstitution));
    results.push(...batchResults);
    onProgress?.(Math.min(i + BATCH_SIZE, configs.length), configs.length);
  }

  return results;
}

/**
 * Run a full scrape job across all configured institutions.
 * This is the main entry point called by the API route.
 */
export async function runScrapeJob(
  institutionIds?: string[]
): Promise<ScrapeJobResult> {
  const startedAt = new Date().toISOString();

  // Get configs to scrape
  let configs: ScraperConfig[];
  if (institutionIds?.length) {
    configs = institutionIds
      .map((id) => getScraperConfig(id))
      .filter(Boolean) as ScraperConfig[];
  } else {
    configs = getAllScraperConfigs();
  }

  // Filter to only scrapable ones with rate pages, plus a sample of generic ones
  const priorityConfigs = configs.filter((c) => c.scrapable && c.ratePages.length > 0);
  const genericConfigs = configs
    .filter((c) => !c.scrapable && c.websiteUrl)
    .slice(0, 20); // limit generic scraping to 20 institutions

  const allConfigs = [...priorityConfigs, ...genericConfigs];

  // Run the scrape
  const results = await processBatches(allConfigs);

  // Find changes (compares against DB data)
  const changes = await findChanges(results);

  const completedAt = new Date().toISOString();

  return {
    totalInstitutions: allConfigs.length,
    scraped: results.length,
    successful: results.filter((r) => r.status === "success").length,
    failed: results.filter((r) => r.status === "failed").length,
    unreachable: results.filter((r) => r.status === "unreachable").length,
    notScrapable: results.filter((r) => r.status === "not_scrapable").length,
    changes,
    results,
    startedAt,
    completedAt,
  };
}
