import type { Source } from "./types.ts";

const s = (label: string, url: string, kind: Source["kind"]): Source => ({ label, url, kind });

export const SRC = {
  law26: s("Law No. 26 of 2007", "https://dlp.dubai.gov.ae/Legislation%20Reference/2007/Law%20No.%20%2826%29%20of%202007.html", "law"),
  law33: s("Law No. 33 of 2008", "https://dlp.dubai.gov.ae/Legislation%20Reference/2009/Law%20No.%20(33)%20of%202008%20Amending%20Law%20No.%20(26)%20of%202007.html", "law"),
  decree43: s("Decree No. 43 of 2013", "https://dlp.dubai.gov.ae/Legislation%20Reference/2013/Decree%20No.%20%2843%29%20of%202013%20Determining%20Rent%20Increase%20for%20Real%20Property.html", "law"),
  decree26: s("Decree No. 26 of 2013", "https://dlp.dubai.gov.ae/Legislation%20Reference/2013/Decree%2026%20of%202013.html", "law"),
  form: s("DLD Unified Tenancy Contract", "https://dubailand.gov.ae/media/4cglen5i/ejari_unified_tenancy_contract.pdf", "law"),
  renewalFee: s("DLD on renewal fees", "https://dubailand.gov.ae/en/news-media/landlord-is-prohibited-from-claiming-lease-renewal-fee/", "official"),
  sharedLaw: s("Dubai Media Office on Law No. 4 of 2026", "https://mediaoffice.ae/en/news/2026/march/11-03/mohammed-bin-rashid-issues-law-regulating-the-management", "official"),
  sharedGuide: s("Dubai Municipality guide, 7 October 2026", "https://mediaoffice.ae/en/news/2026/october/07-10/dubai-municipality-issues-planning-and-building-requirements-guide", "official"),
  sharedDetail: s("Legal Services Dubai on Law No. 4 of 2026", "https://legalservicesdubai.com/dubai-shared-housing-law-2026/", "secondary"),
  civil: s("Civil Transactions Law 2025, unofficial English", "https://nexala.ai/laws/federal-decree-by-law-no-25-of-2025-promulgating-the-civil-transactions-law", "secondary"),
  rdcWarning: s("RDC warning, Gulf News, October 2026", "https://gulfnews.com/uae/dubai/dubai-tenants-warned-read-rental-contracts-carefully-1.500718409", "secondary"),
  judge: s("RDC judge, Gulf News, November 2025", "https://gulfnews.com/uae/dubai-judge-reveals-key-tenant-rights-on-rent-eviction-and-maintenance-1.500327297", "secondary"),
  notice: s("Gulf News on notice periods, 2017", "https://gulfnews.com/business/property/clear-up-doubts-about-rent-caps-and-notices-1.1993788", "secondary"),
  dubaiNow: s("DLD: tenancy contracts via DubaiNow", "https://dubailand.gov.ae/en/eservices/register-renew-terminate-tenancy-contract-via-dubai-now/", "official"),
  smartIndex: s("DLD on the Smart Rental Index, 2025", "https://dubailand.gov.ae/en/news-media/the-smart-rent-index-mitigates-inflation-in-dubai-and-enhances-market-transparency/", "official"),
  rdcProcess: s("Gulf News on the RDC process, September 2026", "https://gulfnews.com/living-in-uae/housing/dubai-rental-dispute-process-1.500690006", "secondary"),
  conduct: s("RDC Rental Good Conduct Certificate", "https://rdc.gov.ae/en/services/rental-good-conduct-certificate", "official"),
  depositCustom: s("Emarat Al Youm on deposits, November 2026", "https://www.emaratalyoum.com/business/local/2026-11-01-1.2098014", "secondary"),
} as const;

export const OFFICIAL_CHECKS = [
  { id: "deed", title: "Verify the title deed", why: "Confirms the deed is valid and the owner's name matches.", url: "https://dubailand.gov.ae/en/eservices/all-services/" },
  { id: "status", title: "Check the property status", why: "Shows municipality violations and active rental cases on the unit.", url: "https://dubailand.gov.ae/en/eservices/property-status-overview/property-status/" },
  { id: "broker", title: "Check the agent's licence", why: "Confirms the agent and company are licensed.", url: "https://dubailand.gov.ae/en/eservices/all-services/" },
  { id: "index", title: "Check the rental index", why: "Shows whether a rent increase is allowed.", url: "https://dubailand.gov.ae/en/eservices/rental-index/" },
  { id: "conduct", title: "Ask for a Rental Good Conduct Certificate", why: "Shows the other party's rental case history. Consent may be needed.", url: "https://rdc.gov.ae/en/services/rental-good-conduct-certificate" },
  { id: "ejari", title: "Confirm who registers Ejari, and when", why: "The official form makes this the landlord's job.", url: "https://dubailand.gov.ae/en/eservices/register-renew-terminate-tenancy-contract-via-dubai-now/" },
] as const;
