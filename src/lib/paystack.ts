import { PLAN_PRICES } from "@/types";
import type { SubscriptionPlan } from "@/types";

const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || "";
const PAYSTACK_PUBLIC_KEY = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || "";
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://ratecompare.ng";

export function getPaystackPublicKey() {
  return PAYSTACK_PUBLIC_KEY;
}

export function getAmountInKobo(plan: SubscriptionPlan): number {
  return PLAN_PRICES[plan] * 100; // Paystack uses kobo (1 NGN = 100 kobo)
}

export async function initializePayment({
  email,
  plan,
  userId,
  reference,
}: {
  email: string;
  plan: SubscriptionPlan;
  userId: string;
  reference: string;
}) {
  const amount = getAmountInKobo(plan);

  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      amount,
      reference,
      callback_url: `${BASE_URL}/payment/verify?reference=${reference}`,
      metadata: {
        custom_fields: [
          { display_name: "Plan", variable_name: "plan", value: plan },
          { display_name: "User ID", variable_name: "user_id", value: userId },
        ],
      },
    }),
  });

  const data = await response.json();
  return data;
}

export async function verifyPayment(reference: string) {
  const response = await fetch(
    `https://api.paystack.co/transaction/verify/${reference}`,
    {
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
      },
    }
  );

  const data = await response.json();
  return data;
}

export function generateReference(): string {
  return `RC-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

// Airtime payment config
export const AIRTIME_PHONE_NUMBER = "08012345678"; // Admin's number for airtime
export const AIRTIME_INSTRUCTIONS =
  "Send the exact amount as airtime to the number below. Your access will be activated within 30 minutes after admin verification.";
