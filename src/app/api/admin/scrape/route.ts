import { NextResponse } from "next/server";
import { runScrapeJob } from "@/lib/scraper";

export const maxDuration = 120; // Allow up to 2 minutes for scraping

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { institutionIds } = body as { institutionIds?: string[] };

    const result = await runScrapeJob(
      institutionIds?.length ? institutionIds : undefined
    );

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      {
        error: "Scrape job failed",
        message,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return scraper status/config info
  const { getAllScraperConfigs } = await import("@/lib/scraper");
  const configs = getAllScraperConfigs();

  const summary = {
    totalConfigured: configs.length,
    scrapable: configs.filter((c) => c.scrapable).length,
    withRatePages: configs.filter((c) => c.ratePages.length > 0).length,
    institutions: configs.map((c) => ({
      id: c.institutionId,
      name: c.institutionName,
      websiteUrl: c.websiteUrl,
      scrapable: c.scrapable,
      ratePageCount: c.ratePages.length,
      notes: c.notes,
    })),
  };

  return NextResponse.json(summary);
}
