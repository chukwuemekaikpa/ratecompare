import { NextResponse } from "next/server";
import { initializePayment, generateReference } from "@/lib/paystack";
import type { SubscriptionPlan } from "@/types";
import { PLAN_PRICES } from "@/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, plan, userId } = body as {
      email: string;
      plan: SubscriptionPlan;
      userId: string;
    };

    if (!email || !plan || !userId) {
      return NextResponse.json(
        { error: "Missing required fields: email, plan, userId" },
        { status: 400 }
      );
    }

    if (!PLAN_PRICES[plan]) {
      return NextResponse.json(
        { error: "Invalid plan type" },
        { status: 400 }
      );
    }

    const reference = generateReference();

    const result = await initializePayment({
      email,
      plan,
      userId,
      reference,
    });

    if (!result.status) {
      return NextResponse.json(
        { error: result.message || "Payment initialization failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      authorization_url: result.data.authorization_url,
      reference: result.data.reference,
      access_code: result.data.access_code,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
