import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { PLAN_PRICES } from "@/types";

export async function GET() {
  try {
    // Run all queries in parallel
    const [
      totalUsers,
      freeUsers,
      premiumUsers,
      usersByProvider,
      totalProducts,
      activeProducts,
      totalInstitutions,
      activeInstitutions,
      productsByCategory,
      productsByScore,
      sponsoredProducts,
      totalNewsArticles,
      recentUsers,
      recentRefreshLogs,
      subscriptionsByPlan,
      totalPaymentsSuccess,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { tier: "free" } }),
      prisma.user.count({ where: { tier: "premium" } }),
      prisma.$queryRawUnsafe<{ auth_provider: string; count: bigint }[]>(
        `SELECT auth_provider, COUNT(*) as count FROM users GROUP BY auth_provider`
      ),
      prisma.product.count(),
      prisma.product.count({ where: { productActive: true } }),
      prisma.institution.count(),
      prisma.institution.count({ where: { isActive: true } }),
      prisma.$queryRawUnsafe<{ category: string; count: bigint }[]>(
        `SELECT category, COUNT(*) as count FROM products WHERE product_active = true GROUP BY category`
      ),
      prisma.$queryRawUnsafe<{ reliability_score: string; count: bigint }[]>(
        `SELECT reliability_score, COUNT(*) as count FROM products WHERE product_active = true GROUP BY reliability_score`
      ),
      prisma.product.count({ where: { isSponsored: true, productActive: true } }),
      prisma.newsArticle.count().catch(() => 0),
      prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        select: { id: true, email: true, name: true, authProvider: true, tier: true, createdAt: true },
      }),
      prisma.dataRefreshLog.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      }).catch(() => []),
      prisma.$queryRawUnsafe<{ plan: string; status: string; count: bigint; total_amount: string }[]>(
        `SELECT plan, status, COUNT(*) as count, COALESCE(SUM(amount_paid), 0) as total_amount
         FROM subscriptions GROUP BY plan, status`
      ).catch(() => []),
      prisma.$queryRawUnsafe<{ total: string }[]>(
        `SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE status = 'success'`
      ).catch(() => [{ total: "0" }]),
    ]);

    // Calculate paid user breakdown
    const paidBreakdown = {
      monthly: 0,
      quarterly: 0,
      annual: 0,
      one_time: 0,
    };
    const revenueByPlan = {
      monthly: 0,
      quarterly: 0,
      annual: 0,
      one_time: 0,
    };

    for (const sub of subscriptionsByPlan) {
      if (sub.status === "active" && sub.plan in paidBreakdown) {
        const plan = sub.plan as keyof typeof paidBreakdown;
        paidBreakdown[plan] = Number(sub.count);
        revenueByPlan[plan] = Number(sub.total_amount);
      }
    }

    // Build category counts
    const categoryMap: Record<string, number> = {};
    for (const row of productsByCategory) {
      categoryMap[row.category] = Number(row.count);
    }

    // Build score counts
    const scoreMap: Record<string, number> = {};
    for (const row of productsByScore) {
      scoreMap[row.reliability_score] = Number(row.count);
    }

    // Build provider counts
    const providerMap: Record<string, number> = {};
    for (const row of usersByProvider) {
      providerMap[row.auth_provider] = Number(row.count);
    }

    // Build recent activity from real data
    const recentActivity = [];

    for (const user of recentUsers.slice(0, 5)) {
      recentActivity.push({
        action: "New signup",
        detail: `${user.email} (${user.authProvider})`,
        time: user.createdAt.toISOString(),
      });
    }

    for (const log of recentRefreshLogs.slice(0, 3)) {
      recentActivity.push({
        action: log.status === "completed" ? "Data refresh completed" : "Data refresh " + log.status,
        detail: `${log.changesApplied}/${log.changesFound} changes applied`,
        time: log.createdAt.toISOString(),
      });
    }

    // Sort recent activity by time
    recentActivity.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

    const totalSuccessRevenue = Number(totalPaymentsSuccess[0]?.total || 0);

    return NextResponse.json({
      users: {
        total: totalUsers,
        free: freeUsers,
        premium: premiumUsers,
        byProvider: providerMap,
      },
      products: {
        total: totalProducts,
        active: activeProducts,
        byCategory: categoryMap,
        byScore: scoreMap,
        sponsored: sponsoredProducts,
      },
      institutions: {
        total: totalInstitutions,
        active: activeInstitutions,
      },
      news: {
        total: totalNewsArticles,
      },
      revenue: {
        totalPayments: totalSuccessRevenue,
        paidBreakdown,
        revenueByPlan,
        planPrices: PLAN_PRICES,
      },
      recentActivity,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Dashboard query failed", message }, { status: 500 });
  }
}
