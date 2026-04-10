import type { NextRequest } from "next/server";
import { allProducts as products, getInstitutionById } from "@/lib/data";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = products.find((p) => p.id === id || p.slug === id);

  if (!product) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  return Response.json({
    data: {
      ...product,
      institution: getInstitutionById(product.institutionId),
    },
  });
}
