import { NextRequest } from "next/server";
import { allProducts as products, getInstitutionById } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const limit = parseInt(searchParams.get("limit") || "100");
  const offset = parseInt(searchParams.get("offset") || "0");
  const sort = searchParams.get("sort") || "rate-desc";
  const search = searchParams.get("search");

  let filtered = products.filter((p) => p.productActive);

  // Filter by category
  if (category) {
    filtered = filtered.filter((p) => p.category === category);
  }

  // Search
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        getInstitutionById(p.institutionId)?.name.toLowerCase().includes(q)
    );
  }

  // Sort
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
      filtered.sort((a, b) =>
        a.reliabilityScore.localeCompare(b.reliabilityScore)
      );
      break;
  }

  const total = filtered.length;
  const paginated = filtered.slice(offset, offset + limit);

  // Attach institution data
  const withInstitutions = paginated.map((p) => ({
    ...p,
    institution: getInstitutionById(p.institutionId),
  }));

  return Response.json({
    data: withInstitutions,
    meta: {
      total,
      limit,
      offset,
      hasMore: offset + limit < total,
    },
  });
}
