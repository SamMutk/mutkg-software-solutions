export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "SaaS Products", href: "#products" },
  { label: "Maintenance", href: "#maintenance" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const CORE_REGIONS = [
  "Nairobi County",
  "Kiambu County",
  "Machakos County",
  "Nakuru County",
  "Remote Across Kenya & East Africa",
];

export const SITE_CONFIG = {
  companyName: "Mutk-G Software Solutions Ltd.",
  shortName: "Mutk-G",
  tagline: "Building Software. Sustaining Growth.",
  email: "sammutk25@gmail.com",
  phoneDisplay: "+254 101 073 896", // Display format for phone number
  phoneHref: "tel:+254101073896", // Click-to-call format for phone number
  whatsappNumber: "254101073896", // Replace with your live WhatsApp Business number (no '+' or spaces)
  defaultWhatsappMessage:
    "Hello Mutk-G Software Solutions, I would like to discuss a software project / consultation.",
};

export interface SectorSandboxPreset {
  id: "retail" | "school" | "clinic";
  label: string;
  organizationSample: string;
  dailyRevenueKes: number;
  mpesaSharePercent: number;
  pendingItemsLabel: string;
  pendingCount: number;
  quickActionLabel: string;
  sampleEntry: {
    reference: string;
    description: string;
    channel: "M-Pesa Till" | "Paybill" | "Cash / Bank";
    amountKes: number;
    etimsStatus: "Synced" | "Queued";
  };
  recentLogs: {
    reference: string;
    description: string;
    channel: string;
    amountKes: number;
    time: string;
  }[];
}

export interface CaseScenario {
  id: string;
  sector: string;
  title: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  deliveryTimeline: string;
  recommendedProjectId: string;
}

export const SANDBOX_PRESETS: SectorSandboxPreset[] = [
  {
    id: "retail",
    label: "Retail & Wholesale",
    organizationSample: "Kiambu Hardware & Agro-Vet Ltd",
    dailyRevenueKes: 148500,
    mpesaSharePercent: 78,
    pendingItemsLabel: "Low-Stock SKUs Flagged",
    pendingCount: 4,
    quickActionLabel: "+ Simulate M-Pesa Till Sale (KES 6,400)",
    sampleEntry: {
      reference: "TXN-8842",
      description: "4x Simba Cement 50kg + Delivery",
      channel: "M-Pesa Till",
      amountKes: 6400,
      etimsStatus: "Synced",
    },
    recentLogs: [
      {
        reference: "TXN-8841",
        description: "Assorted Plumbing Fittings (Wholesale)",
        channel: "M-Pesa Till",
        amountKes: 18200,
        time: "14 mins ago",
      },
      {
        reference: "TXN-8840",
        description: "Dairy Meal 70kg x 3 Bags",
        channel: "Paybill",
        amountKes: 11700,
        time: "42 mins ago",
      },
      {
        reference: "TXN-8839",
        description: "Paint & Primers Counter Sale",
        channel: "Cash / Bank",
        amountKes: 4950,
        time: "1 hr ago",
      },
    ],
  },
  {
    id: "school",
    label: "Schools & Academies",
    organizationSample: "St. Jude Preparatory & Junior School",
    dailyRevenueKes: 312000,
    mpesaSharePercent: 91,
    pendingItemsLabel: "Fee Balances Auto-Reminded",
    pendingCount: 19,
    quickActionLabel: "+ Simulate Term 1 Fee Paybill (KES 18,500)",
    sampleEntry: {
      reference: "FEE-4091",
      description: "Grade 5 Term Fees — Adm #1042",
      channel: "Paybill",
      amountKes: 18500,
      etimsStatus: "Synced",
    },
    recentLogs: [
      {
        reference: "FEE-4090",
        description: "PP2 Tuition & Lunch — Adm #1188",
        channel: "Paybill",
        amountKes: 14000,
        time: "9 mins ago",
      },
      {
        reference: "FEE-4089",
        description: "Grade 7 Transport & Activity — Adm #0934",
        channel: "Paybill",
        amountKes: 9500,
        time: "35 mins ago",
      },
      {
        reference: "FEE-4088",
        description: "Uniform & Text Set — Adm #1205",
        channel: "M-Pesa Till",
        amountKes: 6200,
        time: "1 hr ago",
      },
    ],
  },
  {
    id: "clinic",
    label: "Clinics & Pharmacies",
    organizationSample: "RiftCare Outpatient & Diagnostic Centre",
    dailyRevenueKes: 96400,
    mpesaSharePercent: 84,
    pendingItemsLabel: "Expiring Batch Alerts",
    pendingCount: 2,
    quickActionLabel: "+ Simulate Lab + Pharmacy Bill (KES 3,850)",
    sampleEntry: {
      reference: "CLN-2219",
      description: "CBC Lab Panel + Outpatient Rx",
      channel: "M-Pesa Till",
      amountKes: 3850,
      etimsStatus: "Synced",
    },
    recentLogs: [
      {
        reference: "CLN-2218",
        description: "Consultation + Ultrasound Scan",
        channel: "M-Pesa Till",
        amountKes: 5500,
        time: "18 mins ago",
      },
      {
        reference: "CLN-2217",
        description: "Chronic Care Refill (30-Day Pack)",
        channel: "Paybill",
        amountKes: 4200,
        time: "51 mins ago",
      },
      {
        reference: "CLN-2216",
        description: "Antenatal Profile & Supplements",
        channel: "Cash / Bank",
        amountKes: 3100,
        time: "2 hrs ago",
      },
    ],
  },
];

export const CASE_SCENARIOS: CaseScenario[] = [
  {
    id: "case-retail",
    sector: "Retail & Distribution",
    title: "Multi-Branch POS, Stock Control & M-Pesa Auto-Reconciliation",
    challenge:
      "Manual end-of-day M-Pesa SMS verification and unrecorded branch transfers were causing weekly stock variances and slow restocking.",
    solution:
      "Deployed a centralized web POS with instant Safaricom Daraja Till/Paybill matching, automated low-stock alerts, and eTIMS-ready tax invoicing.",
    impactMetric: "Reduced daily cash-up from 90 mins to 6 mins",
    deliveryTimeline: "3 Weeks",
    recommendedProjectId: "sme-system",
  },
  {
    id: "case-school",
    sector: "Private & CBC Schools",
    title: "Parent Fee Portal, Paybill Allocation & Automated SMS Receipts",
    challenge:
      "Bursar staff spent days manually matching bank and Paybill slips to admission numbers while parents lacked real-time balance visibility.",
    solution:
      "Built an admission-keyed Paybill reconciliation engine with instant SMS receipts, termly fee structures, and automated balance reminders.",
    impactMetric: "99.4% same-day fee allocation accuracy",
    deliveryTimeline: "4 Weeks",
    recommendedProjectId: "sme-system",
  },
  {
    id: "case-clinic",
    sector: "Clinics & Healthcare",
    title: "Outpatient Triage, Pharmacy Dispensing & Batch Expiry Tracking",
    challenge:
      "Paper patient cards slowed queue turnaround and made pharmacy batch expiry and doctor consultation billing hard to audit.",
    solution:
      "Engineered a role-based clinic workflow linking reception, triage, lab requests, pharmacy dispensing, and unified M-Pesa checkout.",
    impactMetric: "42% faster patient check-out turnaround",
    deliveryTimeline: "4–5 Weeks",
    recommendedProjectId: "db-app",
  },
];

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.defaultWhatsappMessage,
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}
