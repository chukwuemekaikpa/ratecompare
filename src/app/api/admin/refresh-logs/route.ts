import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const logs = await prisma.dataRefreshLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    });

    return NextResponse.json({
      data: logs.map(log => ({
        id: log.id,
        triggeredBy: log.triggeredBy,
        status: log.status,
        changesFound: log.changesFound,
        changesApplied: log.changesApplied,
        details: log.details,
        createdAt: log.createdAt.toISOString(),
        completedAt: log.completedAt?.toISOString() || null,
      })),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Failed to fetch refresh logs", message }, { status: 500 });
  }
}
