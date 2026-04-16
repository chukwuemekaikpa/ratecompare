import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST() {
  const session = await getAdminSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Add password_hash column if missing
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "password_hash" TEXT;
    `);

    // Add role column if missing
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "role" TEXT NOT NULL DEFAULT 'user';
    `);

    return NextResponse.json({ success: true, message: "Migration applied successfully" });
  } catch (err) {
    console.error("[migrate] Error:", err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : "Migration failed" },
      { status: 500 }
    );
  }
}
