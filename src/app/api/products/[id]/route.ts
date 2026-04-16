import type { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { allProducts as fallbackProducts, getInstitutionById } from "@/lib/data";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    // Try database first (with 5s timeout)
    const dbProduct = await Promise.race([
      prisma.product.findFirst({
      where: {
        OR: [{ id }, { slug: id }],
      },
      include: { institution: true },
    }),
      new Promise<null>((_, reject) =>
        setTimeout(() => reject(new Error("DB timeout")), 5000)
      ),
    ]);

    if (dbProduct) {
      return Response.json({
        data: {
          id: dbProduct.id,
          institutionId: dbProduct.institutionId,
          name: dbProduct.name,
          category: dbProduct.category,
          subcategory: dbProduct.subcategory,
          interestRate: Number(dbProduct.interestRate),
          rateType: dbProduct.rateType,
          tenorMin: dbProduct.tenorMin,
          tenorMax: dbProduct.tenorMax,
          minimumAmount: Number(dbProduct.minimumAmount),
          maximumAmount: dbProduct.maximumAmount ? Number(dbProduct.maximumAmount) : undefined,
          fees: dbProduct.fees,
          collateralRequired: dbProduct.collateralRequired,
          ndicInsured: dbProduct.ndicInsured,
          reliabilityScore: dbProduct.reliabilityScore,
          sourceUrl: dbProduct.sourceUrl,
          lastVerified: dbProduct.lastVerified.toISOString(),
          verifiedBy: dbProduct.verifiedBy,
          isSponsored: dbProduct.isSponsored,
          affiliateLink: dbProduct.affiliateLink,
          productActive: dbProduct.productActive,
          slug: dbProduct.slug,
          institution: dbProduct.institution
            ? {
                id: dbProduct.institution.id,
                name: dbProduct.institution.name,
                type: dbProduct.institution.type,
                regulator: dbProduct.institution.regulator,
                licenseNumber: dbProduct.institution.licenseNumber,
                licenseStatus: dbProduct.institution.licenseStatus,
                logoUrl: dbProduct.institution.logoUrl,
                websiteUrl: dbProduct.institution.websiteUrl,
                slug: dbProduct.institution.slug,
              }
            : undefined,
        },
        source: "database",
      });
    }
  } catch {
    // Fall through to hardcoded data
  }

  // Fallback to hardcoded data
  const product = fallbackProducts.find((p) => p.id === id || p.slug === id);

  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return Response.json({
    data: {
      ...product,
      institution: getInstitutionById(product.institutionId),
    },
    source: "static",
  });
}
