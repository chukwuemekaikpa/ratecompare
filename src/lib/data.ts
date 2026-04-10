import type { Institution, Product, NewsArticle } from "@/types";
import { expandedInstitutions, expandedProducts } from "./data-expanded";

export const institutions: Institution[] = [
  {
    id: "inst-001",
    name: "Access Bank",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/001",
    licenseStatus: "Active",
    logoUrl: "/logos/access-bank.svg",
    websiteUrl: "https://www.accessbankplc.com",
    slug: "access-bank",
  },
  {
    id: "inst-002",
    name: "GTBank (Guaranty Trust)",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/002",
    licenseStatus: "Active",
    logoUrl: "/logos/gtbank.svg",
    websiteUrl: "https://www.gtbank.com",
    slug: "gtbank",
  },
  {
    id: "inst-003",
    name: "Zenith Bank",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/003",
    licenseStatus: "Active",
    logoUrl: "/logos/zenith-bank.svg",
    websiteUrl: "https://www.zenithbank.com",
    slug: "zenith-bank",
  },
  {
    id: "inst-004",
    name: "First Bank of Nigeria",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/004",
    licenseStatus: "Active",
    logoUrl: "/logos/first-bank.svg",
    websiteUrl: "https://www.firstbanknigeria.com",
    slug: "first-bank",
  },
  {
    id: "inst-005",
    name: "UBA (United Bank for Africa)",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/005",
    licenseStatus: "Active",
    logoUrl: "/logos/uba.svg",
    websiteUrl: "https://www.ubagroup.com",
    slug: "uba",
  },
  {
    id: "inst-006",
    name: "Stanbic IBTC",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/006",
    licenseStatus: "Active",
    logoUrl: "/logos/stanbic.svg",
    websiteUrl: "https://www.stanbicibtc.com",
    slug: "stanbic-ibtc",
  },
  {
    id: "inst-007",
    name: "Kuda Bank",
    type: "Fintech",
    regulator: "CBN",
    licenseNumber: "CBN/MFB/007",
    licenseStatus: "Active",
    logoUrl: "/logos/kuda.svg",
    websiteUrl: "https://www.kuda.com",
    slug: "kuda-bank",
  },
  {
    id: "inst-008",
    name: "PiggyVest",
    type: "Fintech",
    regulator: "SEC",
    licenseNumber: "SEC/FIN/008",
    licenseStatus: "Active",
    logoUrl: "/logos/piggyvest.svg",
    websiteUrl: "https://www.piggyvest.com",
    slug: "piggyvest",
  },
  {
    id: "inst-009",
    name: "Cowrywise",
    type: "Fintech",
    regulator: "SEC",
    licenseNumber: "SEC/FIN/009",
    licenseStatus: "Active",
    logoUrl: "/logos/cowrywise.svg",
    websiteUrl: "https://www.cowrywise.com",
    slug: "cowrywise",
  },
  {
    id: "inst-010",
    name: "ARM Investment Managers",
    type: "Investment_House",
    regulator: "SEC",
    licenseNumber: "SEC/INV/010",
    licenseStatus: "Active",
    logoUrl: "/logos/arm.svg",
    websiteUrl: "https://www.arm.com.ng",
    slug: "arm-investment",
  },
  {
    id: "inst-011",
    name: "FairMoney",
    type: "Fintech",
    regulator: "CBN",
    licenseNumber: "CBN/MFB/011",
    licenseStatus: "Active",
    logoUrl: "/logos/fairmoney.svg",
    websiteUrl: "https://www.fairmoney.io",
    slug: "fairmoney",
  },
  {
    id: "inst-012",
    name: "Carbon (formerly Paylater)",
    type: "Fintech",
    regulator: "CBN",
    licenseNumber: "CBN/MFB/012",
    licenseStatus: "Active",
    logoUrl: "/logos/carbon.svg",
    websiteUrl: "https://www.getcarbon.co",
    slug: "carbon",
  },
  {
    id: "inst-013",
    name: "Wema Bank (ALAT)",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/013",
    licenseStatus: "Active",
    logoUrl: "/logos/wema.svg",
    websiteUrl: "https://www.wemabank.com",
    slug: "wema-bank",
  },
  {
    id: "inst-014",
    name: "Sterling Bank",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/014",
    licenseStatus: "Active",
    logoUrl: "/logos/sterling.svg",
    websiteUrl: "https://www.sterling.ng",
    slug: "sterling-bank",
  },
  {
    id: "inst-015",
    name: "Fidelity Bank",
    type: "Bank",
    regulator: "CBN",
    licenseNumber: "CBN/BK/015",
    licenseStatus: "Active",
    logoUrl: "/logos/fidelity.svg",
    websiteUrl: "https://www.fidelitybank.ng",
    slug: "fidelity-bank",
  },
];

const now = new Date().toISOString();
const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString();
const fiveDaysAgo = new Date(Date.now() - 5 * 86400000).toISOString();
const tenDaysAgo = new Date(Date.now() - 10 * 86400000).toISOString();
const twentyDaysAgo = new Date(Date.now() - 20 * 86400000).toISOString();

export const products: Product[] = [
  // === LOANS ===
  {
    id: "prod-001",
    institutionId: "inst-001",
    name: "Access Quick Credit",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 2.5,
    rateType: "Fixed",
    tenorMin: 30,
    tenorMax: 180,
    minimumAmount: 10000,
    maximumAmount: 5000000,
    fees: { processing: 1.0 },
    collateralRequired: false,
    reliabilityScore: "A",
    sourceUrl: "https://www.accessbankplc.com/personal/loans",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "access-quick-credit",
  },
  {
    id: "prod-002",
    institutionId: "inst-011",
    name: "FairMoney Instant Loan",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 3.0,
    rateType: "Fixed",
    tenorMin: 14,
    tenorMax: 90,
    minimumAmount: 5000,
    maximumAmount: 1000000,
    fees: { processing: 1.5 },
    collateralRequired: false,
    reliabilityScore: "A",
    sourceUrl: "https://www.fairmoney.io/loans",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "fairmoney-instant-loan",
  },
  {
    id: "prod-003",
    institutionId: "inst-012",
    name: "Carbon Quick Loan",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 3.5,
    rateType: "Fixed",
    tenorMin: 14,
    tenorMax: 180,
    minimumAmount: 2000,
    maximumAmount: 1500000,
    fees: { processing: 1.0, earlyExit: 0 },
    collateralRequired: false,
    reliabilityScore: "A",
    sourceUrl: "https://www.getcarbon.co",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "carbon-quick-loan",
  },
  {
    id: "prod-004",
    institutionId: "inst-002",
    name: "GTBank Salary Advance",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 1.75,
    rateType: "Fixed",
    tenorMin: 30,
    tenorMax: 60,
    minimumAmount: 50000,
    maximumAmount: 5000000,
    fees: { processing: 0.5 },
    collateralRequired: false,
    reliabilityScore: "A",
    sourceUrl: "https://www.gtbank.com/personal/loans",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: true,
    affiliateLink: "https://apply.gtbank.com/salary-advance",
    productActive: true,
    slug: "gtbank-salary-advance",
  },
  {
    id: "prod-005",
    institutionId: "inst-003",
    name: "Zenith SME Quick Fund",
    category: "Loan",
    subcategory: "SME",
    interestRate: 18.0,
    rateType: "Fixed",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 500000,
    maximumAmount: 50000000,
    fees: { processing: 1.0, management: 0.5 },
    collateralRequired: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.zenithbank.com/business/loans",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "zenith-sme-quick-fund",
  },
  {
    id: "prod-006",
    institutionId: "inst-004",
    name: "FirstBank Personal Loan",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 2.0,
    rateType: "Fixed",
    tenorMin: 30,
    tenorMax: 365,
    minimumAmount: 50000,
    maximumAmount: 10000000,
    fees: { processing: 1.0 },
    collateralRequired: false,
    reliabilityScore: "B",
    sourceUrl: "https://www.firstbanknigeria.com/personal-loans",
    lastVerified: tenDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "firstbank-personal-loan",
  },
  {
    id: "prod-007",
    institutionId: "inst-005",
    name: "UBA Click Credit",
    category: "Loan",
    subcategory: "Personal",
    interestRate: 2.8,
    rateType: "Fixed",
    tenorMin: 7,
    tenorMax: 90,
    minimumAmount: 10000,
    maximumAmount: 3000000,
    fees: { processing: 1.0 },
    collateralRequired: false,
    reliabilityScore: "A",
    sourceUrl: "https://www.ubagroup.com/personal/loans",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "uba-click-credit",
  },

  // === SAVINGS ===
  {
    id: "prod-010",
    institutionId: "inst-007",
    name: "Kuda Spend+Save",
    category: "Savings",
    subcategory: "High-yield savings",
    interestRate: 15.0,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 0,
    fees: {},
    ndicInsured: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.kuda.com/savings",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "kuda-spend-save",
  },
  {
    id: "prod-011",
    institutionId: "inst-008",
    name: "PiggyVest Flex Savings",
    category: "Savings",
    subcategory: "Target savings",
    interestRate: 16.0,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 100,
    fees: {},
    reliabilityScore: "A",
    sourceUrl: "https://www.piggyvest.com",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: true,
    affiliateLink: "https://www.piggyvest.com/signup",
    productActive: true,
    slug: "piggyvest-flex-savings",
  },
  {
    id: "prod-012",
    institutionId: "inst-009",
    name: "Cowrywise Regular Plan",
    category: "Savings",
    subcategory: "Target savings",
    interestRate: 14.0,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 100,
    fees: {},
    reliabilityScore: "A",
    sourceUrl: "https://www.cowrywise.com",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "cowrywise-regular-plan",
  },
  {
    id: "prod-013",
    institutionId: "inst-002",
    name: "GTBank Savings Account",
    category: "Savings",
    subcategory: "Regular savings",
    interestRate: 4.2,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 1000,
    fees: {},
    ndicInsured: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.gtbank.com/savings",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "gtbank-savings-account",
  },
  {
    id: "prod-014",
    institutionId: "inst-013",
    name: "ALAT High Yield Savings",
    category: "Savings",
    subcategory: "High-yield savings",
    interestRate: 12.5,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 0,
    fees: {},
    ndicInsured: true,
    reliabilityScore: "B",
    sourceUrl: "https://www.alat.ng/savings",
    lastVerified: tenDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "alat-high-yield-savings",
  },
  {
    id: "prod-015",
    institutionId: "inst-015",
    name: "Fidelity Smart Save",
    category: "Savings",
    subcategory: "High-yield savings",
    interestRate: 10.0,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 5000,
    fees: {},
    ndicInsured: true,
    reliabilityScore: "B",
    sourceUrl: "https://www.fidelitybank.ng/savings",
    lastVerified: tenDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "fidelity-smart-save",
  },

  // === FIXED DEPOSITS ===
  {
    id: "prod-020",
    institutionId: "inst-006",
    name: "Stanbic IBTC Fixed Deposit",
    category: "Fixed_Deposit",
    subcategory: "Mid-term 90 to 365 days",
    interestRate: 18.5,
    rateType: "Fixed",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 100000,
    fees: { earlyExit: 0.5 },
    ndicInsured: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.stanbicibtc.com/fixed-deposit",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "stanbic-fixed-deposit",
  },
  {
    id: "prod-021",
    institutionId: "inst-003",
    name: "Zenith Fixed Deposit",
    category: "Fixed_Deposit",
    subcategory: "Mid-term 90 to 365 days",
    interestRate: 17.0,
    rateType: "Fixed",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 1000000,
    fees: { earlyExit: 1.0 },
    ndicInsured: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.zenithbank.com/fixed-deposit",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: true,
    affiliateLink: "https://www.zenithbank.com/apply-fd",
    productActive: true,
    slug: "zenith-fixed-deposit",
  },
  {
    id: "prod-022",
    institutionId: "inst-008",
    name: "PiggyVest Safelock",
    category: "Fixed_Deposit",
    subcategory: "Short-term 30 to 90 days",
    interestRate: 20.0,
    rateType: "Fixed",
    tenorMin: 30,
    tenorMax: 730,
    minimumAmount: 1000,
    fees: {},
    reliabilityScore: "A",
    sourceUrl: "https://www.piggyvest.com/safelock",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "piggyvest-safelock",
  },
  {
    id: "prod-023",
    institutionId: "inst-004",
    name: "FirstBank Fixed Deposit",
    category: "Fixed_Deposit",
    subcategory: "Mid-term 90 to 365 days",
    interestRate: 15.0,
    rateType: "Fixed",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 500000,
    fees: { earlyExit: 1.0 },
    ndicInsured: true,
    reliabilityScore: "A",
    sourceUrl: "https://www.firstbanknigeria.com/fixed-deposit",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "firstbank-fixed-deposit",
  },
  {
    id: "prod-024",
    institutionId: "inst-001",
    name: "Access Bank Fixed Deposit",
    category: "Fixed_Deposit",
    subcategory: "Long-term 1yr+",
    interestRate: 16.5,
    rateType: "Fixed",
    tenorMin: 365,
    tenorMax: 730,
    minimumAmount: 500000,
    fees: { earlyExit: 0.5 },
    ndicInsured: true,
    reliabilityScore: "B",
    sourceUrl: "https://www.accessbankplc.com/fixed-deposit",
    lastVerified: tenDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "access-fixed-deposit",
  },
  {
    id: "prod-025",
    institutionId: "inst-014",
    name: "Sterling Bank Term Deposit",
    category: "Fixed_Deposit",
    subcategory: "Short-term 30 to 90 days",
    interestRate: 14.0,
    rateType: "Fixed",
    tenorMin: 30,
    tenorMax: 90,
    minimumAmount: 100000,
    fees: {},
    ndicInsured: true,
    reliabilityScore: "B",
    sourceUrl: "https://www.sterling.ng/fixed-deposit",
    lastVerified: twentyDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "sterling-term-deposit",
  },

  // === INVESTMENTS ===
  {
    id: "prod-030",
    institutionId: "inst-010",
    name: "ARM Money Market Fund",
    category: "Investment",
    subcategory: "Money Market Fund",
    interestRate: 15.2,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 5000,
    fees: { management: 0.75 },
    reliabilityScore: "A",
    sourceUrl: "https://www.arm.com.ng/money-market-fund",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "arm-money-market-fund",
  },
  {
    id: "prod-031",
    institutionId: "inst-009",
    name: "Cowrywise Mutual Fund",
    category: "Investment",
    subcategory: "Money Market Fund",
    interestRate: 14.0,
    rateType: "Variable",
    tenorMin: 1,
    tenorMax: 365,
    minimumAmount: 100,
    fees: { management: 0.5 },
    reliabilityScore: "A",
    sourceUrl: "https://www.cowrywise.com/mutual-fund",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "cowrywise-mutual-fund",
  },
  {
    id: "prod-032",
    institutionId: "inst-006",
    name: "Stanbic IBTC Treasury Bills",
    category: "Investment",
    subcategory: "Treasury Bills",
    interestRate: 19.0,
    rateType: "Fixed",
    tenorMin: 91,
    tenorMax: 364,
    minimumAmount: 50000,
    fees: {},
    reliabilityScore: "A",
    sourceUrl: "https://www.stanbicibtc.com/treasury-bills",
    lastVerified: twoDaysAgo,
    verifiedBy: "system",
    isSponsored: true,
    affiliateLink: "https://www.stanbicibtc.com/apply-tbills",
    productActive: true,
    slug: "stanbic-treasury-bills",
  },
  {
    id: "prod-033",
    institutionId: "inst-010",
    name: "ARM Fixed Income Fund",
    category: "Investment",
    subcategory: "Fixed Income",
    interestRate: 17.5,
    rateType: "Variable",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 10000,
    fees: { management: 1.0 },
    reliabilityScore: "A",
    sourceUrl: "https://www.arm.com.ng/fixed-income",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "arm-fixed-income-fund",
  },
  {
    id: "prod-034",
    institutionId: "inst-002",
    name: "GTBank Dollar Fund",
    category: "Investment",
    subcategory: "Money Market Fund",
    interestRate: 12.0,
    rateType: "Variable",
    tenorMin: 30,
    tenorMax: 365,
    minimumAmount: 100000,
    fees: { management: 0.75 },
    reliabilityScore: "A",
    sourceUrl: "https://www.gtbank.com/investments",
    lastVerified: fiveDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "gtbank-dollar-fund",
  },
  {
    id: "prod-035",
    institutionId: "inst-008",
    name: "PiggyVest Investify",
    category: "Investment",
    subcategory: "Fixed Income",
    interestRate: 22.0,
    rateType: "Fixed",
    tenorMin: 90,
    tenorMax: 365,
    minimumAmount: 10000,
    fees: {},
    reliabilityScore: "B",
    sourceUrl: "https://www.piggyvest.com/investify",
    lastVerified: tenDaysAgo,
    verifiedBy: "system",
    isSponsored: false,
    productActive: true,
    slug: "piggyvest-investify",
  },
];

export const newsArticles: NewsArticle[] = [
  {
    id: "news-001",
    title: "CBN Holds Interest Rate at 27.5% Amid Inflation Concerns",
    slug: "cbn-holds-interest-rate-27-5-percent",
    excerpt:
      "The Central Bank of Nigeria maintained its benchmark interest rate at 27.5%, citing persistent inflationary pressures in the economy.",
    content: `The Central Bank of Nigeria (CBN) has decided to maintain its benchmark Monetary Policy Rate (MPR) at 27.5%, following its latest Monetary Policy Committee (MPC) meeting held in Abuja.

The decision comes as Nigeria continues to grapple with elevated inflation, which stood at 33.2% year-on-year in the latest consumer price index report. The committee noted that while there are signs of economic stabilization, the inflationary environment remains a concern.

CBN Governor Olayemi Cardoso stated that the decision reflects the committee's commitment to price stability. "We recognize the challenges that the current rate environment poses for borrowers and businesses. However, premature easing could undermine the progress we have made in anchoring inflation expectations," he said.

The hold marks the second consecutive meeting where the CBN has kept rates unchanged, following a series of aggressive hikes totaling 875 basis points since early 2024.

Market analysts had largely anticipated the hold. "The CBN is walking a tightrope between supporting growth and taming inflation. Given the current data, holding rates steady is the prudent course of action," said Bismarck Rewane, CEO of Financial Derivatives Company.

For depositors and savers, the high rate environment continues to offer attractive yields on fixed deposits and money market instruments, with some institutions offering rates as high as 20-25% on term deposits.

The next MPC meeting is scheduled for July 2026, where the committee will reassess economic conditions and determine the future direction of monetary policy.`,
    source: "CBN Official",
    categoryTag: "Policy",
    readTimeMinutes: 3,
    publishedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: "news-002",
    title: "Top 5 Banks Increase Fixed Deposit Rates for Q2 2026",
    slug: "top-banks-increase-fixed-deposit-rates-q2-2026",
    excerpt:
      "Major Nigerian banks have revised their fixed deposit rates upward in response to the high interest rate environment, offering better returns for savers.",
    content: `Several of Nigeria's largest commercial banks have announced upward revisions to their fixed deposit rates for the second quarter of 2026, providing savers with improved returns in the current high interest rate environment.

Access Bank, Zenith Bank, First Bank, GTBank, and UBA have all updated their fixed deposit offerings, with rates now ranging from 15% to 22% depending on the tenor and deposit amount.

Access Bank is now offering up to 20% on 12-month fixed deposits of N10 million and above, up from 18% in the previous quarter. Zenith Bank has matched this with similar rates for high-value deposits, while First Bank has positioned its rates slightly lower at 19.5%.

GTBank (now GTCO) has taken a competitive stance, offering 21% on 180-day deposits above N5 million. UBA rounds out the top five with rates of up to 19% across various tenors.

The rate increases reflect the broader monetary tightening environment, with the CBN's benchmark rate at 27.5%. Banks have been passing on a larger portion of these rate increases to depositors as competition for funds intensifies.

Financial advisors note that savers should compare rates carefully. "The headline rate is important, but also consider the minimum deposit requirement, early withdrawal penalties, and whether interest is paid monthly or at maturity," advised Ayo Ibrahim, a certified financial planner based in Lagos.

For those with smaller amounts, fintech platforms continue to offer competitive savings rates, with PiggyVest, Cowrywise, and Kuda Bank providing options starting from as low as N100.`,
    source: "Nairametrics",
    categoryTag: "Rates",
    readTimeMinutes: 4,
    publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "news-003",
    title: "SEC Approves New Framework for Digital Investment Platforms",
    slug: "sec-approves-framework-digital-investment-platforms",
    excerpt:
      "The Securities and Exchange Commission has released updated guidelines for digital investment platforms operating in Nigeria.",
    content: `The Securities and Exchange Commission (SEC) of Nigeria has officially released an updated regulatory framework governing digital investment platforms, establishing clearer guidelines for fintech companies offering investment products to retail investors.

The new framework, which takes effect from July 1, 2026, introduces several key requirements including mandatory registration for all digital platforms offering investment products, minimum capital requirements of N500 million for fund managers, and strict customer asset segregation rules.

SEC Director General, Emomotimi Agama, described the framework as a balanced approach. "Our goal is to foster innovation while ensuring that Nigerian investors are adequately protected. The growth of digital investment platforms has been remarkable, but it must be accompanied by robust regulatory oversight," he stated.

Key provisions of the new framework include enhanced Know Your Customer (KYC) requirements for all investor accounts, mandatory quarterly reporting to the SEC on fund performance and client assets, clear disclosure requirements including risk warnings and fee structures, and a mandatory investor compensation fund contribution.

The framework also establishes a new category of "Digital Investment Platform Operators" (DIPOs), distinct from traditional fund managers and broker-dealers. DIPOs will have their own licensing requirements and operational standards.

Industry response has been largely positive. "This provides the regulatory clarity that the industry has been seeking. Platforms that are already operating transparently will find compliance straightforward," said Odunayo Eweniyi, co-founder of PiggyVest.

The SEC has given existing platforms a 6-month grace period to comply with the new requirements.`,
    source: "SEC Nigeria",
    categoryTag: "Regulation",
    readTimeMinutes: 5,
    publishedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: "news-004",
    title: "Nigerian Money Market Funds See Record Inflows in March",
    slug: "money-market-funds-record-inflows-march",
    excerpt:
      "Money market funds in Nigeria attracted record investor inflows in March 2026, driven by attractive yields and increased financial awareness.",
    content: `Nigeria's money market fund industry recorded its highest-ever monthly net inflows in March 2026, with an estimated N1.2 trillion in new investments flowing into the sector, according to data from the Securities and Exchange Commission.

The surge in inflows has been attributed to the attractive yields offered by money market instruments in the current high interest rate environment, with most funds delivering annualized returns between 18% and 24%.

Leading fund managers including ARM Investment Managers, Stanbic IBTC Asset Management, and Meristem Wealth Management have all reported significant growth in their money market fund portfolios.

ARM's Money Market Fund, one of the largest in the market, saw its assets under management grow by 28% in Q1 2026 alone. "Investors are increasingly recognizing that money market funds offer a compelling combination of competitive yields, liquidity, and professional management," said an ARM spokesperson.

The trend reflects a broader shift in Nigerian savings behavior. As financial literacy improves and digital platforms make investing more accessible, more Nigerians are moving beyond traditional savings accounts.

Fintech platforms have played a significant role in democratizing access to money market funds. Cowrywise, for instance, allows investments starting from as little as N100, while PiggyVest's mutual fund feature has attracted over 500,000 users.

Industry analysts expect the trend to continue as long as the high interest rate environment persists. "Money market funds are benefiting from a perfect storm of high yields, increasing digital access, and growing financial awareness among young Nigerians," noted Yinka Adeleye, head of research at CardinalStone.`,
    source: "BusinessDay",
    categoryTag: "Market",
    readTimeMinutes: 3,
    publishedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
  {
    id: "news-005",
    title: "NDIC Increases Deposit Insurance Coverage to N5 Million",
    slug: "ndic-increases-deposit-insurance-coverage",
    excerpt:
      "The Nigeria Deposit Insurance Corporation has raised the maximum deposit insurance coverage from N500,000 to N5 million per depositor.",
    content: `In a landmark move aimed at strengthening depositor confidence in the Nigerian banking system, the Nigeria Deposit Insurance Corporation (NDIC) has announced a tenfold increase in its deposit insurance coverage, raising the maximum from N500,000 to N5 million per depositor per insured institution.

The new coverage limit takes immediate effect and applies to all deposits held at NDIC-insured institutions, including commercial banks, microfinance banks, and primary mortgage institutions.

NDIC Managing Director, Bello Hassan, explained that the increase reflects the changing economic realities in Nigeria. "The previous coverage limit of N500,000 was set many years ago and no longer adequately reflects the value of deposits that Nigerians hold. This increase ensures that the vast majority of depositors are fully protected," he said.

According to NDIC data, the new N5 million threshold will cover approximately 98.5% of all deposit accounts in Nigeria, up from 96.2% under the previous limit. The remaining 1.5% of accounts, typically held by high-net-worth individuals and corporate entities, will continue to benefit from partial coverage.

The increase is expected to boost public confidence in the banking system, particularly among depositors in microfinance banks and smaller financial institutions. "This is especially significant for customers of microfinance banks, where concerns about institutional stability have sometimes been a barrier to adoption," noted Ayodeji Ebo, managing director of Afrinvest Securities.

The NDIC also announced enhanced monitoring and early intervention mechanisms to accompany the coverage increase, ensuring that the expanded protection does not create moral hazard in the banking system.

For Nigerian savers, the increased coverage means greater peace of mind when holding funds across regulated financial institutions. Financial advisors recommend spreading deposits across multiple institutions to maximize coverage protection.`,
    source: "NDIC",
    categoryTag: "Policy",
    readTimeMinutes: 4,
    publishedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

// Merge expanded data with original
export const allInstitutions: Institution[] = [...institutions, ...expandedInstitutions];
export const allProducts: Product[] = [...products, ...expandedProducts];

// Helper functions to query mock data (uses all data including expanded)
export function getProductsByCategory(category: string): Product[] {
  return allProducts
    .filter((p) => p.category === category && p.productActive)
    .sort((a, b) => {
      // Sponsored first within reliability tier, then by rate
      if (a.reliabilityScore !== b.reliabilityScore) {
        return a.reliabilityScore.localeCompare(b.reliabilityScore);
      }
      // For loans, lower rate is better; for others, higher rate is better
      if (category === "Loan") {
        return a.interestRate - b.interestRate;
      }
      return b.interestRate - a.interestRate;
    });
}

export function getTopProducts(category: string, limit: number = 3): Product[] {
  return getProductsByCategory(category).slice(0, limit);
}

export function getTotalProductCount(category: string): number {
  return allProducts.filter((p) => p.category === category && p.productActive)
    .length;
}

export function getInstitutionById(id: string): Institution | undefined {
  return allInstitutions.find((i) => i.id === id);
}

export function getProductWithInstitution(product: Product): Product {
  return {
    ...product,
    institution: getInstitutionById(product.institutionId),
  };
}

export function getAllCategories() {
  return [
    { key: "Loan" as const, label: "Loans", count: getTotalProductCount("Loan") },
    { key: "Savings" as const, label: "Savings", count: getTotalProductCount("Savings") },
    {
      key: "Fixed_Deposit" as const,
      label: "Fixed Deposits",
      count: getTotalProductCount("Fixed_Deposit"),
    },
    {
      key: "Investment" as const,
      label: "Investments",
      count: getTotalProductCount("Investment"),
    },
  ];
}

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}
