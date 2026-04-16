import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { allInstitutions, allProducts } from "@/lib/data";

export const maxDuration = 120;

export async function POST(request: Request) {
  try {
    // Verify admin access via setup secret or admin session
    const body = await request.json().catch(() => ({}));
    const { secret } = body as { secret?: string };
    const setupSecret = process.env.SETUP_SECRET || "ratecompare-setup-2026";

    if (secret !== setupSecret) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Step 1: Seed institutions
    let institutionsCreated = 0;
    let institutionsSkipped = 0;

    for (const inst of allInstitutions) {
      try {
        await prisma.institution.upsert({
          where: { slug: inst.slug },
          update: {
            name: inst.name,
            type: inst.type as "Bank" | "MFB" | "Fintech" | "Investment_House",
            regulator: inst.regulator as "CBN" | "SEC" | "NDIC" | "FCCPC",
            licenseNumber: inst.licenseNumber,
            licenseStatus: inst.licenseStatus as "Active" | "Suspended" | "Revoked" | "Under_Review",
            logoUrl: inst.logoUrl || null,
            websiteUrl: inst.websiteUrl || null,
            isActive: true,
          },
          create: {
            id: inst.id,
            name: inst.name,
            type: inst.type as "Bank" | "MFB" | "Fintech" | "Investment_House",
            regulator: inst.regulator as "CBN" | "SEC" | "NDIC" | "FCCPC",
            licenseNumber: inst.licenseNumber,
            licenseStatus: inst.licenseStatus as "Active" | "Suspended" | "Revoked" | "Under_Review",
            logoUrl: inst.logoUrl || null,
            websiteUrl: inst.websiteUrl || null,
            slug: inst.slug,
            isActive: true,
          },
        });
        institutionsCreated++;
      } catch {
        institutionsSkipped++;
      }
    }

    // Step 2: Seed products
    let productsCreated = 0;
    let productsSkipped = 0;

    for (const prod of allProducts) {
      try {
        // Get the real institution ID from DB (match by slug or original ID)
        const dbInst = await prisma.institution.findFirst({
          where: {
            OR: [
              { id: prod.institutionId },
              { slug: allInstitutions.find(i => i.id === prod.institutionId)?.slug || "" },
            ],
          },
        });

        if (!dbInst) {
          productsSkipped++;
          continue;
        }

        await prisma.product.upsert({
          where: { slug: prod.slug },
          update: {
            name: prod.name,
            institutionId: dbInst.id,
            category: prod.category as "Loan" | "Savings" | "Fixed_Deposit" | "Investment",
            subcategory: prod.subcategory,
            interestRate: prod.interestRate,
            rateType: prod.rateType as "Fixed" | "Variable" | "Tiered",
            tenorMin: prod.tenorMin,
            tenorMax: prod.tenorMax,
            minimumAmount: prod.minimumAmount,
            maximumAmount: prod.maximumAmount ?? null,
            fees: prod.fees || {},
            collateralRequired: prod.collateralRequired ?? null,
            ndicInsured: prod.ndicInsured ?? null,
            reliabilityScore: prod.reliabilityScore as "A" | "B" | "C" | "D",
            sourceUrl: prod.sourceUrl,
            lastVerified: new Date(prod.lastVerified),
            verifiedBy: prod.verifiedBy,
            isSponsored: prod.isSponsored,
            affiliateLink: prod.affiliateLink || null,
            productActive: prod.productActive,
            displayOrder: prod.displayOrder ?? 0,
          },
          create: {
            id: prod.id,
            institutionId: dbInst.id,
            name: prod.name,
            category: prod.category as "Loan" | "Savings" | "Fixed_Deposit" | "Investment",
            subcategory: prod.subcategory,
            interestRate: prod.interestRate,
            rateType: prod.rateType as "Fixed" | "Variable" | "Tiered",
            tenorMin: prod.tenorMin,
            tenorMax: prod.tenorMax,
            minimumAmount: prod.minimumAmount,
            maximumAmount: prod.maximumAmount ?? null,
            fees: prod.fees || {},
            collateralRequired: prod.collateralRequired ?? null,
            ndicInsured: prod.ndicInsured ?? null,
            reliabilityScore: prod.reliabilityScore as "A" | "B" | "C" | "D",
            sourceUrl: prod.sourceUrl,
            lastVerified: new Date(prod.lastVerified),
            verifiedBy: prod.verifiedBy,
            isSponsored: prod.isSponsored,
            affiliateLink: prod.affiliateLink || null,
            productActive: prod.productActive,
            displayOrder: prod.displayOrder ?? 0,
            slug: prod.slug,
          },
        });
        productsCreated++;
      } catch {
        productsSkipped++;
      }
    }

    return NextResponse.json({
      success: true,
      institutions: { created: institutionsCreated, skipped: institutionsSkipped },
      products: { created: productsCreated, skipped: productsSkipped },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: "Seed failed", message }, { status: 500 });
  }
}
