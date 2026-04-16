import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  const { secret } = await request.json().catch(() => ({ secret: "" }));

  // Simple secret check to prevent unauthorized access
  const setupSecret = process.env.SETUP_SECRET || "ratecompare-setup-2026";
  if (secret !== setupSecret) {
    return NextResponse.json({ error: "Invalid setup secret" }, { status: 401 });
  }

  const results: string[] = [];

  try {
    // Step 1: Ensure password_hash column exists
    try {
      await prisma.$executeRawUnsafe(
        `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "password_hash" TEXT;`
      );
      results.push("password_hash column: OK");
    } catch (e) {
      results.push(`password_hash column: ${e instanceof Error ? e.message : "failed"}`);
    }

    // Step 2: Ensure role column exists
    try {
      await prisma.$executeRawUnsafe(
        `ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "role" TEXT NOT NULL DEFAULT 'user';`
      );
      results.push("role column: OK");
    } catch (e) {
      results.push(`role column: ${e instanceof Error ? e.message : "failed"}`);
    }

    // Step 3: Ensure data_refresh_logs table exists
    try {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "data_refresh_logs" (
          "id" TEXT NOT NULL,
          "triggered_by" TEXT NOT NULL,
          "status" TEXT NOT NULL DEFAULT 'pending',
          "changes_found" INTEGER NOT NULL DEFAULT 0,
          "changes_applied" INTEGER NOT NULL DEFAULT 0,
          "details" JSONB NOT NULL DEFAULT '{}',
          "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          "completed_at" TIMESTAMP(3),
          CONSTRAINT "data_refresh_logs_pkey" PRIMARY KEY ("id")
        );
      `);
      results.push("data_refresh_logs table: OK");
    } catch (e) {
      results.push(`data_refresh_logs table: ${e instanceof Error ? e.message : "failed"}`);
    }

    // Step 4: Ensure rate_history table exists
    try {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS "rate_history" (
          "id" TEXT NOT NULL,
          "product_id" TEXT NOT NULL,
          "interest_rate" DECIMAL(5,2) NOT NULL,
          "recorded_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
          CONSTRAINT "rate_history_pkey" PRIMARY KEY ("id")
        );
      `);
      results.push("rate_history table: OK");
    } catch (e) {
      results.push(`rate_history table: ${e instanceof Error ? e.message : "failed"}`);
    }

    // Step 5: Create super admin account
    const adminEmail = "admin@ratecompare.ng";
    const adminPassword = "RateCompare@Super2026!";
    const adminHash = await bcrypt.hash(adminPassword, 12);

    const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });

    if (existingAdmin) {
      // Update existing admin to ensure correct role and password
      await prisma.user.update({
        where: { email: adminEmail },
        data: {
          passwordHash: adminHash,
          role: "super_admin",
          tier: "premium",
          name: "Super Admin",
        },
      });
      results.push("Super admin account: updated");
    } else {
      await prisma.user.create({
        data: {
          email: adminEmail,
          name: "Super Admin",
          passwordHash: adminHash,
          authProvider: "email",
          role: "super_admin",
          tier: "premium",
        },
      });
      results.push("Super admin account: created");
    }

    return NextResponse.json({ success: true, results });
  } catch (err) {
    console.error("[setup] Error:", err);
    return NextResponse.json(
      {
        success: false,
        results,
        error: err instanceof Error ? err.message : "Setup failed",
      },
      { status: 500 }
    );
  }
}
