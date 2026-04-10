import { NextResponse } from "next/server";
import crypto from "crypto";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || "";

export async function POST(request: Request) {
  try {
    const body = await request.text();

    // Verify webhook signature
    const signature = request.headers.get("x-paystack-signature");
    const hash = crypto
      .createHmac("sha512", PAYSTACK_SECRET_KEY)
      .update(body)
      .digest("hex");

    if (signature !== hash) {
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 401 }
      );
    }

    const event = JSON.parse(body);

    switch (event.event) {
      case "charge.success": {
        const { reference, metadata, amount } = event.data;
        const plan = metadata?.custom_fields?.find(
          (f: { variable_name: string }) => f.variable_name === "plan"
        )?.value;
        const userId = metadata?.custom_fields?.find(
          (f: { variable_name: string }) => f.variable_name === "user_id"
        )?.value;

        if (plan && userId) {
          // TODO: When DB is connected:
          // 1. Update Payment record status to "success"
          // 2. Create/update Subscription record
          // 3. Update User tier to "premium"
          // 4. Calculate expiry date based on plan
          console.log(
            `[Paystack Webhook] Payment success: ${reference}, Plan: ${plan}, User: ${userId}, Amount: ${amount}`
          );
        }
        break;
      }

      case "subscription.create":
      case "subscription.not_renew":
      case "subscription.disable": {
        // Handle subscription lifecycle events
        console.log(
          `[Paystack Webhook] Subscription event: ${event.event}`,
          event.data
        );
        break;
      }

      default:
        console.log(`[Paystack Webhook] Unhandled event: ${event.event}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Paystack Webhook] Error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
