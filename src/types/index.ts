export type InstitutionType = "Bank" | "MFB" | "Fintech" | "Investment_House";

export type Regulator = "CBN" | "SEC" | "NDIC" | "FCCPC";

export type LicenseStatus = "Active" | "Suspended" | "Revoked" | "Under_Review";

export type ProductCategory = "Loan" | "Savings" | "Fixed_Deposit" | "Investment";

export type RateType = "Fixed" | "Variable" | "Tiered";

export type ReliabilityScore = "A" | "B" | "C" | "D";

export type NewsCategory = "Policy" | "Rates" | "Regulation" | "Market";

export type UserTier = "free" | "premium";

export type SubscriptionPlan = "monthly" | "quarterly" | "annual" | "one_time";

export type PaymentStatus = "pending" | "success" | "failed" | "expired";

export type PaymentMethod = "paystack" | "airtime";

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: "active" | "expired" | "cancelled";
  startDate: string;
  expiryDate: string;
  paymentMethod: PaymentMethod;
  amountPaid: number;
}

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  plan: SubscriptionPlan;
  method: PaymentMethod;
  status: PaymentStatus;
  paystackReference?: string;
  createdAt: string;
}

export interface AirtimeRequest {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  phoneNumber: string;
  amount: number;
  status: "pending" | "verified" | "rejected";
  adminNote?: string;
  createdAt: string;
}

export const PLAN_PRICES: Record<SubscriptionPlan, number> = {
  monthly: 2000,
  quarterly: 4000,
  annual: 12000,
  one_time: 500,
};

export const PLAN_LABELS: Record<SubscriptionPlan, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  annual: "Annual",
  one_time: "24-Hour Access",
};

export const PLAN_DURATIONS_DAYS: Record<SubscriptionPlan, number> = {
  monthly: 30,
  quarterly: 90,
  annual: 365,
  one_time: 1,
};

export interface Institution {
  id: string;
  name: string;
  type: InstitutionType;
  regulator: Regulator;
  licenseNumber: string;
  licenseStatus: LicenseStatus;
  logoUrl?: string;
  websiteUrl?: string;
  slug: string;
}

export interface ProductFees {
  processing?: number;
  management?: number;
  earlyExit?: number;
  [key: string]: number | undefined;
}

export interface Product {
  id: string;
  institutionId: string;
  institution?: Institution;
  name: string;
  category: ProductCategory;
  subcategory: string;
  interestRate: number;
  rateType: RateType;
  tenorMin: number;
  tenorMax: number;
  minimumAmount: number;
  maximumAmount?: number;
  fees: ProductFees;
  collateralRequired?: boolean;
  ndicInsured?: boolean;
  reliabilityScore: ReliabilityScore;
  sourceUrl: string;
  lastVerified: string;
  verifiedBy: string;
  isSponsored: boolean;
  affiliateLink?: string;
  productActive: boolean;
  slug: string;
  displayOrder?: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  source: string;
  categoryTag: NewsCategory;
  readTimeMinutes: number;
  publishedAt: string;
  imageUrl?: string;
  externalUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  tier: UserTier;
  authProvider: string;
  createdAt: string;
  subscription?: Subscription;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  Loan: "Loans",
  Savings: "Savings",
  Fixed_Deposit: "Fixed Deposits",
  Investment: "Investments",
};

export const CATEGORY_SLUGS: Record<string, ProductCategory> = {
  loans: "Loan",
  savings: "Savings",
  "fixed-deposits": "Fixed_Deposit",
  investments: "Investment",
};

export const RELIABILITY_CONFIG: Record<
  ReliabilityScore,
  { label: string; color: string; bgColor: string; description: string }
> = {
  A: {
    label: "Trusted",
    color: "text-trust-a",
    bgColor: "bg-green-50 dark:bg-green-950/30",
    description: "Fully licensed, verified, and updated within 7 days",
  },
  B: {
    label: "Verified",
    color: "text-trust-b",
    bgColor: "bg-blue-50 dark:bg-blue-950/30",
    description: "Licensed, partially verified, updated within 30 days",
  },
  C: {
    label: "Caution",
    color: "text-trust-c",
    bgColor: "bg-amber-50 dark:bg-amber-950/30",
    description: "Public rate, weak verification, updated within 90 days",
  },
  D: {
    label: "Warning",
    color: "text-trust-d",
    bgColor: "bg-red-50 dark:bg-red-950/30",
    description: "Unverified, expired, or flagged institution",
  },
};
