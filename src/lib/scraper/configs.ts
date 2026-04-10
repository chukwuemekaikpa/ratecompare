import type { ScraperConfig } from "./types";
import { allInstitutions } from "@/lib/data";

/**
 * Scraper configurations for institutions with known rate pages.
 * Key = institutionId, Value = config with rate page URLs and selectors.
 *
 * Institutions not listed here will use generic scraping (fetch homepage,
 * look for rate patterns) or be marked as "manual check needed."
 */
export const scraperConfigs: Record<string, Partial<ScraperConfig>> = {
  // === TIER 1: Major Commercial Banks (known rate pages) ===
  "inst-001": {
    ratePages: [
      { url: "https://www.accessbankplc.com/personal-banking/loans", category: "Loan" },
      { url: "https://www.accessbankplc.com/personal-banking/accounts/savings", category: "Savings" },
      { url: "https://www.accessbankplc.com/personal-banking/investments/fixed-deposits", category: "Fixed_Deposit" },
    ],
    scrapable: true,
  },
  "inst-002": {
    ratePages: [
      { url: "https://www.gtbank.com/personal-banking/loans", category: "Loan" },
      { url: "https://www.gtbank.com/personal-banking/savings-accounts", category: "Savings" },
      { url: "https://www.gtbank.com/personal-banking/investments", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-003": {
    ratePages: [
      { url: "https://www.zenithbank.com/personal/loans-and-mortgages", category: "Loan" },
      { url: "https://www.zenithbank.com/personal/savings", category: "Savings" },
      { url: "https://www.zenithbank.com/personal/investments", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-004": {
    ratePages: [
      { url: "https://www.firstbanknigeria.com/personal/borrow/", category: "Loan" },
      { url: "https://www.firstbanknigeria.com/personal/save/", category: "Savings" },
      { url: "https://www.firstbanknigeria.com/personal/invest/", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-005": {
    ratePages: [
      { url: "https://www.ubagroup.com/nigeria/personal-banking/loans", category: "Loan" },
      { url: "https://www.ubagroup.com/nigeria/personal-banking/savings", category: "Savings" },
    ],
    scrapable: true,
  },
  "inst-006": {
    ratePages: [
      { url: "https://www.stanbicibtc.com/nigeria/personal/save-and-invest", category: "All" },
    ],
    scrapable: true,
  },

  // === TIER 1: Major Fintechs ===
  "inst-007": {
    ratePages: [
      { url: "https://www.kuda.com", category: "Savings", selectors: [".rate", ".interest", "[class*='rate']"] },
    ],
    scrapable: true,
    notes: "Kuda rates often on homepage or /spend-and-save page",
  },
  "inst-008": {
    ratePages: [
      { url: "https://www.piggyvest.com", category: "Savings", selectors: [".rate", "[class*='interest']"] },
      { url: "https://www.piggyvest.com/safelock", category: "Fixed_Deposit" },
    ],
    scrapable: true,
    notes: "PiggyVest rates are usually on their product pages",
  },
  "inst-009": {
    ratePages: [
      { url: "https://www.cowrywise.com", category: "Savings" },
      { url: "https://www.cowrywise.com/save", category: "Savings" },
    ],
    scrapable: true,
  },
  "inst-010": {
    ratePages: [
      { url: "https://www.arm.com.ng/individual/invest", category: "Investment" },
      { url: "https://www.arm.com.ng/individual/mutual-funds", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-011": {
    ratePages: [
      { url: "https://www.fairmoney.io", category: "Loan" },
    ],
    scrapable: true,
  },
  "inst-012": {
    ratePages: [
      { url: "https://www.getcarbon.co", category: "Loan" },
    ],
    scrapable: true,
  },

  // === TIER 2: Other Banks ===
  "inst-013": {
    ratePages: [
      { url: "https://www.alat.ng", category: "Savings" },
      { url: "https://www.wemabank.com/personal-banking/savings", category: "Savings" },
    ],
    scrapable: true,
  },
  "inst-014": {
    ratePages: [
      { url: "https://www.sterling.ng/personal/save", category: "Savings" },
      { url: "https://www.sterling.ng/personal/investments", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-015": {
    ratePages: [
      { url: "https://www.fidelitybank.ng/personal/savings-account", category: "Savings" },
      { url: "https://www.fidelitybank.ng/personal/loans", category: "Loan" },
    ],
    scrapable: true,
  },
  "inst-016": {
    ratePages: [
      { url: "https://www.unionbankng.com/personal/savings", category: "Savings" },
      { url: "https://www.unionbankng.com/personal/loans", category: "Loan" },
    ],
    scrapable: true,
  },
  "inst-017": {
    ratePages: [
      { url: "https://www.ecobank.com/ng/personal-banking/everyday-banking/savings-account", category: "Savings" },
    ],
    scrapable: true,
  },
  "inst-018": {
    ratePages: [
      { url: "https://www.fcmb.com/personal-banking/savings-accounts", category: "Savings" },
      { url: "https://www.fcmb.com/personal-banking/loans", category: "Loan" },
    ],
    scrapable: true,
  },

  // === TIER 2: Investment Houses ===
  "inst-151": {
    ratePages: [
      { url: "https://www.meristemng.com/mutual-funds", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-152": {
    ratePages: [
      { url: "https://www.afrinvest.com/asset-management/", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-153": {
    ratePages: [
      { url: "https://www.cordros.com/asset-management", category: "Investment" },
    ],
    scrapable: true,
  },

  // === TIER 2: Fintechs with rate pages ===
  "inst-036": {
    ratePages: [
      { url: "https://www.renmoney.com", category: "Loan" },
    ],
    scrapable: true,
  },
  "inst-101": {
    ratePages: [
      { url: "https://www.opayweb.com", category: "Savings" },
    ],
    scrapable: true,
    notes: "OPay rates may be on app page or homepage",
  },
  "inst-107": {
    ratePages: [
      { url: "https://www.risevest.com", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-121": {
    ratePages: [
      { url: "https://www.mintyn.com", category: "Savings" },
    ],
    scrapable: true,
  },
  "inst-201": {
    ratePages: [
      { url: "https://www.sycamore.ng", category: "Investment" },
    ],
    scrapable: true,
    notes: "Sycamore has fixed return rates on their landing page",
  },
  "inst-197": {
    ratePages: [
      { url: "https://www.ladda.io", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-195": {
    ratePages: [
      { url: "https://www.wealth.ng", category: "Investment" },
    ],
    scrapable: true,
  },
  "inst-035": {
    ratePages: [
      { url: "https://www.vfdgroup.com", category: "Savings" },
    ],
    scrapable: true,
  },
};

/**
 * Build a full ScraperConfig for a given institution.
 * Merges known scraper configs with institution data.
 */
export function getScraperConfig(institutionId: string): ScraperConfig | null {
  const inst = allInstitutions.find((i) => i.id === institutionId);
  if (!inst) return null;

  const override = scraperConfigs[institutionId];
  const websiteUrl = inst.websiteUrl || "";

  if (!websiteUrl && !override) return null;

  return {
    institutionId: inst.id,
    institutionName: inst.name,
    websiteUrl,
    ratePages: override?.ratePages || (websiteUrl ? [{ url: websiteUrl, category: "All" as const }] : []),
    scrapable: override?.scrapable ?? false,
    notes: override?.notes,
  };
}

/**
 * Get all scrapable institution configs.
 * Returns only institutions that have a websiteUrl set.
 */
export function getAllScraperConfigs(): ScraperConfig[] {
  return allInstitutions
    .filter((inst) => inst.websiteUrl)
    .map((inst) => getScraperConfig(inst.id)!)
    .filter(Boolean);
}
