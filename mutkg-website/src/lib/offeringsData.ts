export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  priceHint: string;
  highlights: string[];
  featured?: boolean;
}

export interface SaasModule {
  name: string;
  description: string;
  stage: "MVP" | "Commercial" | "Growth";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "custom-systems",
    title: "Custom Web & Business Systems",
    summary:
      "Tailored web applications, management systems, and business websites built around real operational workflows rather than bloated templates.",
    priceHint: "From KES 20,000 – 400,000+",
    highlights: [
      "Sales, stock, expenses & reporting",
      "Role-based access & audit logs",
      "Responsive across mobile & desktop",
    ],
    featured: true,
  },
  {
    id: "integrations",
    title: "M-Pesa & Workflow Automation",
    summary:
      "Practical integrations and automated processes that connect payments, records, and notifications while respecting security and compliance.",
    priceHint: "From KES 15,000 – 60,000",
    highlights: [
      "Authorised M-Pesa payment flows",
      "Automated invoicing & alerts",
      "Database cleanup & optimisation",
    ],
  },
  {
    id: "maintenance",
    title: "Ongoing Maintenance & Care",
    summary:
      "Documented monthly support plans so your software stays secure, backed up, and healthy long after launch—no disappearing developers.",
    priceHint: "From KES 3,000 / month",
    highlights: [
      "Scheduled backup verification",
      "Security patches & uptime checks",
      "Clear SLA response targets",
    ],
  },
  {
    id: "institutional",
    title: "Schools, Clinics & SMEs",
    summary:
      "Focused digital tools for private schools, clinics, retailers, wholesalers, and professional firms replacing paper and scattered spreadsheets.",
    priceHint: "Scoped to workflow & scale",
    highlights: [
      "Practical onboarding & training",
      "Clear milestones & written scope",
      "Phased rollout without disruption",
    ],
  },
];

export const SME_SAAS_MODULES: SaasModule[] = [
  {
    name: "Auth & Role Permissions",
    description:
      "Secure sign-in, business profiles, and controlled staff permissions.",
    stage: "MVP",
  },
  {
    name: "Business Dashboard",
    description:
      "Clear snapshot of daily sales, expenses, and cash-flow health.",
    stage: "MVP",
  },
  {
    name: "Sales & Expense Logs",
    description:
      "Fast entry for transactions, receipts, and categorised costs.",
    stage: "MVP",
  },
  {
    name: "Profit & Summary Reports",
    description:
      "Actionable summaries replacing scattered notebooks and spreadsheets.",
    stage: "MVP",
  },
  {
    name: "Stock, Customers & Suppliers",
    description: "Inventory tracking, party records, and automated backups.",
    stage: "Commercial",
  },
  {
    name: "Multi-Branch & M-Pesa",
    description:
      "Expanded branches, richer analytics, and authorised M-Pesa flows.",
    stage: "Growth",
  },
];
