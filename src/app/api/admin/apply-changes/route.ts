import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

interface ApprovedChange {
  productId: string;
  productName: string;
  institutionId: string;
  institutionName: string;
  field: string;
  oldValue: string;
  newValue: string;
  source: string;
  confidence: "high" | "medium" | "low";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { changes, scrapeStats } = body as {
      changes: ApprovedChange[];
      scrapeStats?: {
        totalInstitutions: number;
        scraped: number;
        successful: number;
        failed: number;
        unreachable: number;
      };
    };

    if (!changes || !Array.isArray(changes) || changes.length === 0) {
      return NextResponse.json({ error: "No changes provided" }, { status: 400 });
    }

    // Create a refresh log entry
    const refreshLog = await prisma.dataRefreshLog.create({
      data: {
        triggeredBy: "admin",
        status: "applying",
        changesFound: changes.length,
        changesApplied: 0,
        details: {
          scrapeStats: scrapeStats || {},
          changes: changes.map(c => ({
            productId: c.productId,
            field: c.field,
            oldValue: c.oldValue,
            newValue: c.newValue,
            confidence: c.confidence,
          })),
        },
      },
    });

    let applied = 0;
    const errors: string[] = [];

    for (const change of changes) {
      try {
        if (change.field === "Interest Rate") {
          // Parse the new rate value (e.g., "15.50%" -> 15.50)
          const newRate = parseFloat(change.newValue.replace("%", ""));
          const oldRate = parseFloat(change.oldValue.replace("%", ""));

          if (isNaN(newRate) || newRate <= 0 || newRate > 100) {
            errors.push(`Invalid rate for ${change.productName}: ${change.newValue}`);
            continue;
          }

          // Update the product rate in the database
          await prisma.product.update({
            where: { id: change.productId },
            data: {
              interestRate: newRate,
              lastVerified: new Date(),
              verifiedBy: "admin-scrape",
              sourceUrl: change.source,
            },
          });

          // Record in rate history
          await prisma.rateHistory.create({
            data: {
              productId: change.productId,
              interestRate: oldRate,
              recordedAt: new Date(),
            },
          });

          applied++;
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        errors.push(`Failed to update ${change.productName}: ${msg}`);
      }
    }

    // Update the refresh log with results
    await prisma.dataRefreshLog.update({
      where: { id: refreshLog.id },
      data: {
        status: errors.length === 0 ? "completed" : "partial",
        changesApplied: applied,
        completedAt: new Date(),
        details: {
          scrapeStats: scrapeStats || {},
          applied,
          errors,
          changes: changes.map(c => ({
            productId: c.productId,
            field: c.field,
            oldValue: c.oldValue,
            newValue: c.newValue,
            confidence: c.confidence,
          })),
        },
      },
    });

    return NextResponse.json({
      success: true,
      applied,
      total: changes.length,
      errors,
      refreshLogId: refreshLog.id,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Apply changes failed", message }, { status: 500 });
  }
}
