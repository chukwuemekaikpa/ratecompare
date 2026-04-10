import { NextResponse } from "next/server";
import type { SubscriptionPlan } from "@/types";
import { PLAN_PRICES } from "@/types";
import { AIRTIME_PHONE_NUMBER } from "@/lib/paystack";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, plan, phoneNumber } = body as {
      userId: string;
      plan: SubscriptionPlan;
      phoneNumber: string;
    };

    if (!userId || !plan || !phoneNumber) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const amount = PLAN_PRICES[plan];
    if (!amount) {
      return NextResponse.json(
        { error: "Invalid plan" },
        { status: 400 }
      );
    }

    // TODO: When DB is connected:
    // Create AirtimeRequest record with status "pending"
    // Admin will verify and activate manually

    return NextResponse.json({
      message: "Airtime payment request submitted",
      sendTo: AIRTIME_PHONE_NUMBER,
      amount,
      plan,
      status: "pending",
      note: "Send the exact airtime amount to the number provided. Access will be activated after admin verification.",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
