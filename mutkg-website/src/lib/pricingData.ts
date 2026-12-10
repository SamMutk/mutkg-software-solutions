export interface MaintenancePlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceLabel: string;
  target: string;
  popular?: boolean;
  features: string[];
}

export interface DeliveryStep {
  step: string;
  title: string;
  output: string;
}

export interface ProjectTypeOption {
  id: string;
  label: string;
  minKes: number;
  maxKes: number;
  timeline: string;
  description: string;
}

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: "basic",
    name: "Basic Care",
    priceMonthly: 3000,
    priceLabel: "KES 3,000 / mo",
    target: "Brochure & standard business websites",
    features: [
      "Routine software & dependency updates",
      "Basic security & uptime checks",
      "Monthly backup verification",
      "Minor content updates & email support",
    ],
  },
  {
    id: "business",
    name: "Business Care",
    priceMonthly: 7500,
    priceLabel: "KES 7,500 / mo",
    target: "Active SMEs, e-commerce & growing portals",
    popular: true,
    features: [
      "Everything in Basic Care",
      "Database health & performance monitoring",
      "Agreed bug fixes & priority support",
      "Monthly system health & activity report",
    ],
  },
  {
    id: "professional",
    name: "Professional Care",
    priceMonthly: 15000,
    priceLabel: "KES 15,000 / mo",
    target: "Custom management systems & institutional apps",
    features: [
      "Everything in Business Care",
      "Active application & security patching",
      "Defined monthly enhancement hours",
      "4-hour acknowledgement SLA for major issues",
    ],
  },
  {
    id: "managed",
    name: "Managed Systems",
    priceMonthly: 25000,
    priceLabel: "From KES 25,000 / mo",
    target: "Mission-critical & multi-branch deployments",
    features: [
      "Agreed uptime & incident escalation",
      "Tested backup & disaster recovery drills",
      "2-hour critical outage acknowledgement",
      "Quarterly architecture & security reviews",
    ],
  },
];

export const DELIVERY_LIFECYCLE: DeliveryStep[] = [
  {
    step: "01",
    title: "Discovery & Workflow Audit",
    output: "Clear problem statement, workflow notes, and success criteria.",
  },
  {
    step: "02",
    title: "Written Scope & Proposal",
    output: "Transparent fixed/milestone quote, exclusions, and timeline.",
  },
  {
    step: "03",
    title: "50% Deposit & Kickoff",
    output: "Signed service agreement and repository/environment setup.",
  },
  {
    step: "04",
    title: "Iterative Build & Demos",
    output: "Working prototype milestone (30%) with live progress reviews.",
  },
  {
    step: "05",
    title: "Testing, Training & Handover",
    output: "Acceptance sign-off (20%), deployment, and user documentation.",
  },
  {
    step: "06",
    title: "Ongoing Care & Growth",
    output: "Scheduled backups, monitoring, and continuous improvements.",
  },
];

export const PROJECT_TYPES: ProjectTypeOption[] = [
  {
    id: "landing",
    label: "High-Converting Landing Page",
    minKes: 10000,
    maxKes: 20000,
    timeline: "3 – 5 Days",
    description:
      "Focused campaign or product launch page with WhatsApp & lead capture.",
  },
  {
    id: "business-web",
    label: "Corporate / Business Website",
    minKes: 20000,
    maxKes: 45000,
    timeline: "1 – 2 Weeks",
    description: "Multi-page responsive website, SEO setup, and inquiry forms.",
  },
  {
    id: "ecommerce",
    label: "E-Commerce Storefront",
    minKes: 45000,
    maxKes: 100000,
    timeline: "2 – 4 Weeks",
    description:
      "Product catalogue, cart, order management, and payment integration.",
  },
  {
    id: "web-app",
    label: "Database Web Application",
    minKes: 60000,
    maxKes: 150000,
    timeline: "3 – 6 Weeks",
    description:
      "Custom portals, dashboards, role-based access, and reporting.",
  },
  {
    id: "management-system",
    label: "Custom SME / School Management System",
    minKes: 80000,
    maxKes: 250000,
    timeline: "4 – 8 Weeks",
    description:
      "End-to-end sales, stock, fees, records, and automated reporting.",
  },
  {
    id: "api-integration",
    label: "M-Pesa / Third-Party API Integration",
    minKes: 15000,
    maxKes: 60000,
    timeline: "1 – 2 Weeks",
    description:
      "Authorised payment flows, SMS/WhatsApp alerts, or DB optimisation.",
  },
];
