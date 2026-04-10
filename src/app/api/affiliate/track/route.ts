import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { productId, institutionId, referrerUrl } = body;

  if (!productId || !institutionId) {
    return Response.json(
      { error: "productId and institutionId are required" },
      { status: 400 }
    );
  }

  // TODO: Store in database when connected
  // For now, log the click event
  console.log("Affiliate click tracked:", {
    productId,
    institutionId,
    referrerUrl,
    clickedAt: new Date().toISOString(),
  });

  return Response.json({ success: true });
}
