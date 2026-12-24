/**
 * Search terms each important page is written for.
 *
 * Read by `scripts/generate-meta.mjs` at build time to check every page in the
 * SEO report (Sanity Studio → Analytics → SEO): is a primary term in the
 * title, the description and the h1, which alternative terms the page text
 * already covers, and whether any term is repeated so often it reads as
 * stuffing. Nothing here is written into the page — Google ignores the meta
 * keywords tag, so the terms have to appear in real copy to count.
 *
 * - primary: the terms the page should rank for. A page passes a location
 *   (title, description, h1) when any one of them appears there.
 * - alternatives: other names buyers and auditors search for the same thing.
 *   Use them in body copy and FAQs only where they are accurate; the report
 *   lists the ones missing as information, not as errors.
 *
 * Keep this file free of imports — Node loads it directly.
 */

const GRC = "/products/riskman-grc";
const FAAS = "/services/faas";

export const KEYWORD_MAP = {
  /* ------------------------------------------------------------------ */
  /* RiskMan GRC — software                                              */
  /* ------------------------------------------------------------------ */
  [GRC]: {
    primary: ["GRC Software"],
    alternatives: [
      "Governance Risk and Compliance Software",
      "Enterprise GRC Software",
      "GRC Management Software",
      "GRC Platform",
      "GRC Automation Software",
      "Governance, risk and compliance software",
      "Integrated GRC software",
      "Risk and compliance management software",
      "Audit, risk and compliance software",
    ],
  },
  [`${GRC}/enterprise-risk-management`]: {
    primary: ["enterprise risk management software", "ERM software"],
    alternatives: [
      "Risk management software",
      "Risk management system",
      "Risk register software",
      "Risk assessment software",
      "Enterprise risk assessment software",
      "Risk analysis software",
      "Risk monitoring software",
      "Risk mitigation software",
      "Corporate risk management software",
      "Business risk management software",
      "Risk management tool",
    ],
  },
  [`${GRC}/risk-based-internal-audit`]: {
    primary: ["Risk-Based Internal Audit Software"],
    alternatives: [
      "Internal Audit Management Software",
      "Internal Audit Automation Software",
      "Risk-Based Audit Management Software",
      "Audit Planning Software",
      "Internal Audit Software",
      "Audit management software",
      "Audit management system",
      "Internal audit system",
      "Audit universe management software",
      "Audit execution software",
      "Audit workflow software",
      "Audit tracking software",
      "Audit programme management software",
    ],
  },
  [`${GRC}/control-testing`]: {
    primary: ["Control Testing Software"],
    alternatives: [
      "Internal Controls Testing Software",
      "Automated Control Testing Software",
      "Audit Control Testing Software",
      "Internal Control Management Software",
      "Controls Assessment Software",
      "Controls testing software",
      "Internal controls management software",
      "Control assessment software",
      "Control evaluation software",
      "Risk and control matrix (RCM) software",
      "RCM management software",
      "Internal financial control (IFC) testing software",
      "SOX control testing software",
      "Control effectiveness testing software",
    ],
  },
  [`${GRC}/action-taken-report`]: {
    primary: ["Audit Remediation Software"],
    alternatives: [
      "Audit Issue Management Software",
      "Audit Findings Management Software",
      "Audit Action Tracking Software",
      "Audit Recommendation Tracking Software",
      "Audit Follow-Up Software",
      "Audit finding tracking system",
      "Audit observation management software",
      "Remediation management software",
      "Corrective action tracking software",
      "Action plan management software",
      "Audit closure management software",
      "Finding closure tracking software",
    ],
  },
  [`${GRC}/policy`]: {
    primary: ["Policy Management Software"],
    alternatives: [
      "Policy and Procedure Management Software",
      "SOP Management Software",
      "Policy Lifecycle Management Software",
      "Policy Compliance Management Software",
      "Policy Management System",
      "Standard operating procedure (SOP) management software",
      "Procedure management software",
      "Policy approval workflow software",
      "Policy review software",
      "Policy version control software",
      "Policy compliance software",
      "Policy governance software",
    ],
  },
  [`${GRC}/global-sox`]: {
    primary: ["SOX Compliance Software"],
    alternatives: [
      "SOX Compliance Management Software",
      "SOX Audit Software",
      "SOX Controls Management Software",
      "SOX Testing Software",
      "SOX Compliance Platform",
      "SOX compliance management system",
      "SOX management software",
      "SOX control testing software",
      "SOX 404 compliance software",
      "Sarbanes-Oxley compliance software",
      "SOX evidence management software",
      "Financial compliance software",
    ],
  },
  [`${GRC}/gias`]: {
    primary: ["Global Internal Audit Standards Compliance Software"],
    alternatives: [
      "GIAS Compliance Software",
      "GIAS Conformance Software",
      "Internal Audit Standards Compliance Software",
      "Global Internal Audit Standards Software",
      "Internal Audit Standards Management Software",
      "QAIP software",
      "Internal audit quality assessment software",
      "IIA Standards conformance software",
      "Internal audit self-assessment software",
      "Pre-EQA readiness software",
      "Quality Assurance and Improvement Programme",
    ],
  },
  [`${GRC}/ai-powered-audit-software`]: {
    primary: ["AI-Powered Audit Software"],
    alternatives: [
      "AI-Powered Internal Audit Software",
      "AI Audit Automation Software",
      "Document forgery detection software",
      "Invoice fraud detection",
      "PF ECR reconciliation",
      "ESIC reconciliation",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* FAAS                                                               */
  /* ------------------------------------------------------------------ */
  [FAAS]: {
    primary: ["Financial Accounting and Advisory Services"],
    alternatives: [
      "Financial Accounting and Advisory Firm",
      "Financial Advisory and Accounting Services",
      "Corporate Finance and Accounting Services",
      "Financial Management Advisory Services",
      "Financial Consulting Services for Businesses",
    ],
  },
  [`${FAAS}/managed-services`]: {
    primary: ["Outsourced Accounting Services"],
    alternatives: [
      "Finance and Accounting Outsourcing Services",
      "Managed Accounting Services",
      "Outsourced Finance Services",
      "Finance Function Outsourcing",
      "Corporate Accounting Services",
    ],
  },
  [`${FAAS}/strategic-leadership`]: {
    primary: ["Virtual CFO Services"],
    alternatives: [
      "Outsourced CFO Services",
      "Fractional CFO Services",
      "CFO Consulting Services",
      "CFO Advisory Services",
      "Strategic Financial Management Services",
    ],
  },
  [`${FAAS}/financial-advisory`]: {
    primary: ["Corporate Financial Advisory Services"],
    alternatives: [
      "Corporate Finance Advisory",
      "Debt Structuring Advisory Services",
      "Debt Restructuring Advisory Services",
      "Business Valuation Services",
      "Credit Rating Advisory Services",
    ],
  },
  [`${FAAS}/transaction-audit-readiness`]: {
    primary: ["Financial Due Diligence Services"],
    alternatives: [
      "Transaction Advisory Services",
      "Financial Due Diligence Consultants",
      "M&A Financial Advisory Services",
      "Pre Acquisition Due Diligence Services",
      "Financial Audit Readiness Services",
    ],
  },
  [`${FAAS}/costing-plant-finance`]: {
    primary: ["Cost Accounting Services"],
    alternatives: [
      "Cost Accounting Consultants",
      "Manufacturing Cost Optimisation Consulting",
      "Plant Finance Consulting Services",
      "Product Costing Services",
      "Cost Management Consulting Services",
    ],
  },
  [`${FAAS}/compliance-assurance`]: {
    primary: ["Financial Compliance Services"],
    alternatives: [
      "Accounting Compliance Services",
      "Financial Reporting Advisory Services",
      "Technical Accounting Advisory Services",
      "Internal Financial Controls Consulting",
      "Financial Controls Consulting Services",
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Advisory services                                                  */
  /* ------------------------------------------------------------------ */
  "/": {
    primary: ["risk advisory", "RiskMan Consulting"],
    alternatives: ["internal audit", "GRC", "compliance", "cybersecurity", "ESG"],
  },
  "/services": {
    primary: ["risk advisory", "compliance services"],
    alternatives: ["internal audit", "SOX", "SOC", "ISO", "cybersecurity", "data privacy", "ESG", "forensic"],
  },
  "/services/risk-advisory": {
    primary: ["risk advisory", "risk assurance"],
    alternatives: ["enterprise risk management", "internal audit", "SOX", "internal controls", "third-party risk", "policies"],
  },
  "/services/risk-advisory/erm": {
    primary: ["enterprise risk management", "ERM"],
    alternatives: ["ERM consulting", "ERM framework", "risk assessment", "risk register", "risk appetite", "risk maturity"],
  },
  "/services/risk-advisory/rbia": {
    primary: ["risk-based internal audit", "RBIA"],
    alternatives: ["internal audit services", "audit plan", "audit universe", "outsourced", "co-sourced", "risk assessment"],
  },
  "/services/risk-advisory/sox-icofr-ifc": {
    primary: ["SOX", "ICOFR", "IFC"],
    alternatives: ["internal financial controls", "SOX compliance", "control testing", "risk and control matrix", "COSO"],
  },
  "/services/risk-advisory/formulation-of-policies-and-sops": {
    primary: ["policy and SOP", "policies and SOPs", "standard operating procedures"],
    alternatives: ["policy framework", "policy formulation", "governance", "procedures", "compliance"],
  },
  "/services/risk-advisory/csa": {
    primary: ["control self-assessment", "CSA"],
    alternatives: ["internal controls", "three lines", "control owners", "risk and control"],
  },
  "/services/risk-advisory/tprm": {
    primary: ["third-party risk management", "TPRM"],
    alternatives: ["vendor risk", "vendor onboarding", "due diligence", "continuous monitoring"],
  },
  "/services/risk-advisory/concurrent-audits": {
    primary: ["concurrent audit"],
    alternatives: ["internal audit", "continuous audit", "real-time", "banks"],
  },
  "/services/itgc-itac": {
    primary: ["ITGC", "ITAC"],
    alternatives: ["IT general controls", "application controls", "change management", "access controls"],
  },
  "/services/soc-services": {
    primary: ["SOC", "SOC 1", "SOC 2"],
    alternatives: ["SOC 3", "SOC report", "attestation", "service organization"],
  },
  "/services/iso-certifications/iso-27001": {
    primary: ["ISO 27001"],
    alternatives: ["ISMS", "information security", "certification", "audit"],
  },
  "/services/cybersecurity": {
    primary: ["cybersecurity"],
    alternatives: ["VAPT", "vulnerability", "penetration testing", "security audit"],
  },
  "/services/data-privacy/dpdp": {
    primary: ["DPDP"],
    alternatives: ["Digital Personal Data Protection", "data fiduciary", "consent", "data privacy"],
  },
  "/services/data-privacy/gdpr": {
    primary: ["GDPR"],
    alternatives: ["data protection", "data subject", "DPIA", "data privacy"],
  },
  "/services/esg": {
    primary: ["ESG"],
    alternatives: ["sustainability", "BRSR", "ESG reporting", "carbon"],
  },
  "/services/bcp-dr": {
    primary: ["business continuity", "disaster recovery"],
    alternatives: ["BCP", "ISO 22301", "business impact analysis", "resilience"],
  },
  "/services/pci-dss-compliance": {
    primary: ["PCI DSS", "PCI-DSS"],
    alternatives: ["cardholder data", "payment card", "compliance"],
  },
  "/services/forensics-investigation": {
    primary: ["forensic", "investigation"],
    alternatives: ["fraud", "due diligence", "digital forensics"],
  },
};

export default KEYWORD_MAP;
