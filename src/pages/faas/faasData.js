import {
  Wallet,
  Briefcase,
  TrendingUp,
  FileSearch,
  Factory,
  ShieldCheck,
} from "lucide-react";

// Hero imagery. Only groups with a genuinely matching photo carry one — the
// hero layout falls back to full-width text when `image` is null, so a group
// without artwork still reads as finished rather than broken.
import strategicLeadershipImg from "../../assets/images/hero-section/contact/consultation-team.webp";
import transactionReadinessImg from "../../assets/images/hero-section/about/about-us.webp";
import costingPlantFinanceImg from "../../assets/images/hero-section/industry/manufacturing.webp";
// Sourced from Unsplash (Unsplash License — free for commercial use, no
// attribution required). Swap for RiskMan's own photography when available.
import managedServicesImg from "../../assets/images/faas/managed-services.webp";
import financialAdvisoryImg from "../../assets/images/faas/financial-advisory.jpg";
import complianceAssuranceImg from "../../assets/images/faas/compliance-assurance.jpg";

export const FAAS_BASE_PATH = "/services/faas";

/**
 * Financial Accounting and Advisory Services (FAAS)
 *
 * Six service groups, each with its own page under /services/faas/<slug>.
 * This array is the single source for the FAAS sub-nav, the overview page
 * grid, and every group page — so a new group only has to be added here
 * (plus its copy in faasContent.js, a thin route file + a <Route> in App.jsx).
 *
 * `id` is kept as the anchor used on the overview page. `navShort` is the
 * label the sub-nav falls back to below 1280px, where six full titles cannot
 * share a row with the brand.
 */
export const FAAS_GROUPS = [
  {
    id: "managed-services",
    slug: "managed-services",
    path: `${FAAS_BASE_PATH}/managed-services`,
    title: "Managed Services",
    image: managedServicesImg,
    imageAlt:
      "Two colleagues reviewing financial paperwork and laptops at a desk",
    navLabel: "Managed Services",
    navShort: "Managed",
    icon: Wallet,
    summary:
      "End-to-end ownership of the day-to-day finance function, run by a dedicated team.",
    items: [
      "Accounts Receivable (AR)",
      "Accounts Payable (AP)",
      "Record-to-Report (R2R)",
      "Financial Reporting & MIS",
      "Banking and Treasury",
      "Financial Planning and Analysis (FP&A)",
      "Fixed Asset Management",
    ],
  },
  {
    id: "strategic-leadership",
    slug: "strategic-leadership",
    path: `${FAAS_BASE_PATH}/strategic-leadership`,
    title: "Strategic Leadership",
    image: strategicLeadershipImg,
    imageAlt: "Finance team working through a plan around a meeting table",
    navLabel: "Strategic Leadership",
    navShort: "Leadership",
    icon: Briefcase,
    summary:
      "Senior finance leadership on demand, without carrying a full-time hire.",
    items: [
      "Virtual / Fractional / Interim CFO",
      "Controller Services",
      "Finance Function Setup & Transformation",
      "Performance Management",
      "Management Reporting & MIS",
    ],
  },
  {
    id: "financial-advisory",
    slug: "financial-advisory",
    path: `${FAAS_BASE_PATH}/financial-advisory`,
    title: "Financial Advisory",
    image: financialAdvisoryImg,
    imageAlt:
      "Laptop showing a financial analytics dashboard with charts and metrics",
    navLabel: "Financial Advisory",
    navShort: "Advisory",
    icon: TrendingUp,
    summary:
      "Valuation, funding and feasibility support for capital and growth decisions.",
    items: [
      "Corporate Valuation",
      "Debt Structuring",
      "Project Feasibility Study",
      "Credit Rating Advisory",
    ],
  },
  {
    id: "transaction-audit-readiness",
    slug: "transaction-audit-readiness",
    path: `${FAAS_BASE_PATH}/transaction-audit-readiness`,
    title: "Transaction & Audit Readiness",
    image: transactionReadinessImg,
    imageAlt: "Advisers shaking hands across a table after agreeing a deal",
    navLabel: "Transaction & Audit Readiness",
    navShort: "Transaction",
    icon: FileSearch,
    summary:
      "Getting the books, controls and disclosures ready before a deal or an audit begins.",
    items: [
      "Financial Due Diligence",
      "Pre-Audit Health Checks",
      "Process & Control Readiness",
      "Financial Reporting Readiness",
      "Transaction / Deal Support",
      "Statutory Reporting Support",
    ],
  },
  {
    id: "costing-plant-finance",
    slug: "costing-plant-finance",
    path: `${FAAS_BASE_PATH}/costing-plant-finance`,
    title: "Costing & Plant Finance",
    image: costingPlantFinanceImg,
    imageAlt: "Production line on a manufacturing plant floor",
    navLabel: "Costing & Plant Finance",
    navShort: "Costing",
    icon: Factory,
    summary:
      "Plant-floor costing and margin visibility for manufacturing operations.",
    items: [
      "Costing Framework Development",
      "MTO Costing",
      "Standard & Actual Costing",
      "Inventory Valuation",
      "Cost & Margin Analysis",
      "Shop-Floor Profitability Analysis",
      "Cost Optimization",
    ],
  },
  {
    id: "compliance-assurance",
    slug: "compliance-assurance",
    path: `${FAAS_BASE_PATH}/compliance-assurance`,
    title: "Compliance & Assurance",
    image: complianceAssuranceImg,
    imageAlt:
      "Hand signing off a set of printed financial documents",
    navLabel: "Compliance & Assurance",
    navShort: "Compliance",
    icon: ShieldCheck,
    summary:
      "Technical accounting positions and regulatory reporting you can stand behind.",
    items: [
      "Technical Accounting Advisory",
      "Regulatory Compliance Support",
      "Financial Reporting Assurance",
    ],
  },
];

export const FAAS_TAGLINE = "Professional, creative with the whole-hearted";

export const getFaasGroup = (slug) =>
  FAAS_GROUPS.find((group) => group.slug === slug);

export default FAAS_GROUPS;
