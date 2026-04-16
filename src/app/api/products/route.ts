import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { allProducts as fallbackProducts, getInstitutionById } from "@/lib/data";
import type { Prisma } from "@/generated/prisma/client";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const limit = parseInt(searchParams.get("limit") || "100");
  const offset = parseInt(searchParams.get("offset") || "0");
  const sort = searchParams.get("sort") || "rate-desc";
  const search = searchParams.get("search");

  try {
    // Try database first (with 5s timeout to avoid hanging)
    const dbCount = await Promise.race([
      prisma.product.count(),
      new Promise<number>((_, reject) =>
        setTimeout(() => reject(new Error("DB timeout")), 5000)
      ),
    ]);

    if (dbCount > 0) {
      // Build where clause
      const where: Prisma.ProductWhereInput = { productActive: true };

      if (category) {
        where.category = category as "Loan" | "Savings" | "Fixed_Deposit" | "Investment";
      }

      if (search) {
        where.OR = [
          { name: { contains: search, mode: "insensitive" } },
          { subcategory: { contains: search, mode: "insensitive" } },
          { institution: { name: { contains: search, mode: "insensitive" } } },
        ];
      }

      // Build orderBy
      let orderBy: Prisma.ProductOrderByWithRelationInput = {};
      switch (sort) {
        case "rate-asc":
          orderBy = { interestRate: "asc" };
          break;
        case "rate-desc":
          orderBy = { interestRate: "desc" };
          break;
        case "amount-asc":
          orderBy = { minimumAmount: "asc" };
          break;
        case "reliability":
          orderBy = { reliabilityScore: "asc" };
          break;
        default:
          orderBy = { interestRate: "desc" };
      }

      const [products, total] = await Promise.all([
        prisma.product.findMany({
          where,
          orderBy,
          skip: offset,
          take: limit,
          include: {
            institution: true,
          },
        }),
        prisma.product.count({ where }),
      ]);

      // Map to match the expected response shape
      const data = products.map((p) => ({
        id: p.id,
        institutionId: p.institutionId,
        name: p.name,
        category: p.category,
        subcategory: p.subcategory,
        interestRate: Number(p.interestRate),
        rateType: p.rateType,
        tenorMin: p.tenorMin,
        tenorMax: p.tenorMax,
        minimumAmount: Number(p.minimumAmount),
        maximumAmount: p.maximumAmount ? Number(p.maximumAmount) : undefined,
        fees: p.fees,
        collateralRequired: p.collateralRequired,
        ndicInsured: p.ndicInsured,
        reliabilityScore: p.reliabilityScore,
        sourceUrl: p.sourceUrl,
        lastVerified: p.lastVerified.toISOString(),
        verifiedBy: p.verifiedBy,
        isSponsored: p.isSponsored,
        affiliateLink: p.affiliateLink,
        productActive: p.productActive,
        slug: p.slug,
        displayOrder: p.displayOrder,
        institution: p.institution
          ? {
              id: p.institution.id,
              name: p.institution.name,
              type: p.institution.type,
              regulator: p.institution.regulator,
              licenseNumber: p.institution.licenseNumber,
              licenseStatus: p.institution.licenseStatus,
              logoUrl: p.institution.logoUrl,
              websiteUrl: p.institution.websiteUrl,
              slug: p.institution.slug,
            }
          : undefined,
      }));

      return Response.json({
        data,
        meta: { total, limit, offset, hasMore: offset + limit < total },
        source: "database",
      });
    }
  } catch {
    // Fall through to hardcoded data
  }

  // Fallback to hardcoded data
  let filtered = fallbackProducts.filter((p) => p.productActive);

  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        getInstitutionById(p.institutionId)?.name.toLowerCase().includes(q)
    );
  }

  switch (sort) {
    case "rate-asc":
      filtered.sort((a, b) => a.interestRate - b.interestRate);
      break;
    case "rate-desc":
      filtered.sort((a, b) => b.interestRate - a.interestRate);
      break;
    case "amount-asc":
      filtered.sort((a, b) => a.minimumAmount - b.minimumAmount);
      break;
    case "reliability":
      filtered.sort((a, b) => a.reliabilityScore.localeCompare(b.reliabilityScore));
      break;
  }

  const total = filtered.length;
  const paginated = filtered.slice(offset, offset + limit);

  const withInstitutions = paginated.map((p) => ({
    ...p,
    institution: getInstitutionById(p.institutionId),
  }));

  return Response.json({
    data: withInstitutions,
    meta: { total, limit, offset, hasMore: offset + limit < total },
    source: "static",
  });
}
