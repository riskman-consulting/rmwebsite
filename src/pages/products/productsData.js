import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  Database,
  FileText,
  Gauge,
  Landmark,
  Layers,
  ListChecks,
  Repeat,
  ShieldCheck,
  Stamp,
  Target,
} from "lucide-react";

// Product screenshots. Only the modules with artwork carry a `screens` array —
// `ModuleScreens` is skipped entirely for the ones that do not, so a module
// without a screenshot still renders as a finished page.
import rbiaPlanOverview from "../../assets/products/riskman-grc/rbia/project-dashboard.webp";
import controlTestingProject from "../../assets/products/riskman-grc/control-testing/project-dashboard.webp";
import ermOverview from "../../assets/products/riskman-grc/erm/dashboard-01-overview.webp";
import ermRiskProfile from "../../assets/products/riskman-grc/erm/dashboard-02-risk-profile.webp";
import ermDistribution from "../../assets/products/riskman-grc/erm/dashboard-03-distribution.webp";
import ermOverdue from "../../assets/products/riskman-grc/erm/dashboard-04-overdue.webp";
import ermOwners from "../../assets/products/riskman-grc/erm/dashboard-05-owners.webp";
import atrAnalytics from "../../assets/products/riskman-grc/atr/dashboard-01-analytics.webp";
import atrOverdue from "../../assets/products/riskman-grc/atr/dashboard-02-overdue-summary.webp";
import policyAcknowledgements from "../../assets/products/riskman-grc/policy-sop/dashboard-acknowledgements.webp";

export const PRODUCTS_BASE_PATH = "/products";

/**
 * RiskMan's product catalogue.
 *
 * One product for now — RiskMan GRC — with the modules it ships. This array
 * drives the Products mega menu, the product sub-nav, the overview page and
 * every module page, so adding a module only has to happen here (plus a thin
 * route file and a <Route> in App.jsx).
 *
 * Each module carries its own documentation set: its screens, the lifecycle it
 * runs, the artefacts it produces, the governance references it is built around
 * and the roles that use it. The marketing copy (headline, capabilities, buying
 * guidance, rollout steps, FAQs, search snippet) is in `productsContent.js`.
 * ERM has no entry there, so its copy is still held here in full.
 * `components/ModulePage.jsx` renders both.
 *
 * NOTE FOR REVIEW: the statutory and framework references below (Companies Act
 * 2013, SEBI LODR, COSO, ISO, ICAI guidance) describe the governance context
 * each module is designed around — they are not a claim of certification.
 * Product and compliance owners should confirm both the feature claims and the
 * section references before this goes live.
 */
export const PRODUCTS = [
  {
    slug: "riskman-grc",
    path: `${PRODUCTS_BASE_PATH}/riskman-grc`,
    name: "RiskMan GRC",
    shortName: "RiskMan GRC",
    // Other names buyers search for. Shown on the page ("Also known as"),
    // so list only names that describe what the software really does.
    alsoKnownAs: {
      text:
        "Also described as a GRC platform, integrated GRC software, GRC management software or risk and compliance management software. RiskMan GRC is built for enterprise GRC programmes that span several entities: audit, risk and compliance work sit on one platform and share the same entities, processes, users and approvals.",
      terms: [
        "GRC platform",
        "Governance, risk and compliance software",
        "GRC management software",
        "Enterprise GRC software",
        "Integrated GRC software",
        "Risk and compliance management software",
        "Audit, risk and compliance software",
      ],
    },
    modules: [
      /* ---------------------------------------------------------------- */
      /* 1. Enterprise Risk Management                                     */
      /* ---------------------------------------------------------------- */
      {
        slug: "enterprise-risk-management",
        name: "Enterprise Risk Management",
        navLabel: "Enterprise Risk Management",
        shortName: "ERM",
        seoTitle: "Enterprise Risk Management (ERM) Software",
        seoDescription:
          "ERM software with a live risk register, automated inherent and residual risk scoring, approval workflows, mitigation tracking and periodic owner confirmation.",
        heading: "Enterprise Risk Management (ERM) Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Teams look for this under several names: risk management software, a risk management system, risk register software or a risk assessment tool. The module covers each of them: enterprise risk assessment against your own published scoring guideline, risk analysis through the heat map and distribution views, risk monitoring through periodic owner confirmation, and risk mitigation through tracked plans that become controls once complete.",
          terms: [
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
        // The consulting service for the same subject, linked from this page
        relatedServices: [
          { label: "Enterprise risk management consulting", path: "/services/risk-advisory/erm" },
          { label: "ISO 31000 risk management framework", path: "/services/iso-certifications/iso-31000" },
        ],
        icon: Layers,
        summary:
          "A live risk register with named owners, scores based on your own guideline, approval for every change and periodic owner confirmation.",
        tagline: "A single risk register, scored consistently across the organisation and kept current throughout the year",
        description:
          "Publish your risk scoring guideline, build the register, and let the system calculate inherent and residual scores. Risks become active only after approval, every subsequent change is approved before it takes effect, and owners confirm their risks on a schedule you define.",
        overview:
          "Many risk registers are updated only in preparation for a committee meeting. In RiskMan GRC, the register remains live. Your organisation publishes a scoring guideline that sets out its categories and its impact, probability and control scales, and every risk is scored against it. The inherent score is impact multiplied by probability, and the residual score reflects the controls in place. A new risk becomes active only after the Business HOD and the Audit Manager approve it. Thereafter, every addition, change or deletion is processed through a change request, and risk and control owners confirm their risks each period.",
        atAGlance: [
          { label: "Built for", value: "Risk owners, business heads and audit teams" },
          { label: "Replaces", value: "Register workbooks and quarterly presentations" },
          { label: "Cycle", value: "Continuous, with periodic owner confirmation" },
          { label: "Ends with", value: "A register that supports reporting on any day" },
        ],
        challenges: [
          {
            title: "Registers updated only before meetings",
            text: "Risks are reviewed in the fortnight before the committee meets, so the register reflects a single point in time rather than the current position.",
          },
          {
            title: "Inconsistent scoring across functions",
            text: "Without a single published scale, a 'high' rating in operations and a 'high' rating in treasury do not carry the same meaning, and heat maps cannot be compared across the organisation.",
          },
          {
            title: "Unapproved changes to ratings",
            text: "Ratings are edited directly in the workbook, with no record of who made the change, when it was made or why.",
          },
          {
            title: "Untracked mitigation deadlines",
            text: "Plans have an owner and a due date, but no follow-up mechanism, so overdue actions surface only when someone enquires.",
          },
        ],
        outcomes: [
          "A single published scoring guideline applied to every risk",
          "Inherent and residual scores calculated automatically",
          "New risks activated only after HOD and Audit Manager approval",
          "Every change to an active risk approved before it takes effect",
          "Risk owners confirm their risks every period",
          "Automated reminders for overdue controls and plans",
        ],
        capabilities: [
          {
            icon: BookOpen,
            title: "Risk scoring guideline",
            text: "Define your risk categories, impact and probability scales, control scale and residual rating bands, or extract them from an existing Excel, Word or PDF file. Users acknowledge each published version.",
            points: [
              "Your own categories and scale levels",
              "Previous versions retained when a new version is published",
            ],
          },
          {
            icon: Database,
            title: "Risk register",
            text: "Import risks in bulk from the Excel template, with a mapping and validation step, or add them individually. Each risk records its entity, sub-entity, department, category, risk event, owner and associated controls.",
            points: [
              "Import history retained for every upload",
              "A single register, filtered by entity and department",
            ],
          },
          {
            icon: Gauge,
            title: "Automated risk scoring",
            text: "The inherent score is impact multiplied by probability. The residual score takes the controls into account, and the rating is derived from the bands in your guideline.",
            points: [
              "Inherent and residual scores displayed side by side",
              "Controls scored individually or collectively",
            ],
          },
          {
            icon: Stamp,
            title: "Approval before activation",
            text: "A new risk is routed to the Business HOD and then to the Audit Manager. Either approver can return it with a reason. The risk becomes active only after final approval.",
            points: ["Up to five approval stages, configured by your administrator"],
          },
          {
            icon: Repeat,
            title: "Controlled change requests",
            text: "An active risk cannot be edited directly. Any addition, change or deletion raises a change request for approval by the process owner and the Audit Manager, with a before-and-after comparison.",
          },
          {
            icon: Target,
            title: "Controls and mitigation plans",
            text: "Every control has an owner, a status and key dates. Each mitigation plan has an owner and a due date, and owners upload evidence as work progresses. A completed plan is converted into a control.",
          },
          {
            icon: CalendarClock,
            title: "Periodic confirmation",
            text: "On a schedule you choose, whether monthly, quarterly, half-yearly, yearly or on custom dates, risk and control owners confirm their risks or propose changes. The HOD and Audit Manager approve the confirmations, and late confirmations are flagged.",
          },
          {
            icon: Bell,
            title: "Reminders and escalation",
            text: "Owners receive reminders before, on and after each due date, with escalation for items that remain open. Pending approvals and guideline acknowledgements are also followed up.",
          },
          {
            icon: BarChart3,
            title: "Dashboards, reports and audit trail",
            text: "The dashboard presents totals, the heat map, distribution by department and category, top risks, overdue items and owner workload. Export the register to Excel, PDF or CSV, run the standard reports, and review every field change in the audit trail.",
          },
        ],
        screens: [
          {
            image: ermOverview,
            width: 1549,
            height: 372,
            tab: "Overview",
            alt: "RiskMan GRC ERM dashboard header with department, category, status and owner filters and tiles for total risks, active risks and risks awaiting acknowledgement",
            title: "Register overview",
            caption:
              "Total risks, active risks and risks awaiting acknowledgement, with filters for department, category, status and owner.",
          },
          {
            image: ermRiskProfile,
            width: 1549,
            height: 528,
            tab: "Risk profile",
            alt: "Risks by department and category table alongside an impact versus probability risk heat map with low, medium, high and critical bands",
            title: "Risk profile",
            caption:
              "Active risks by department and category alongside the impact and probability heat map, both drawn from the same register.",
          },
          {
            image: ermDistribution,
            width: 1549,
            height: 880,
            tab: "Distribution",
            alt: "Department-wise and category-wise risk distribution bar charts above a mitigation plan timeline chart across the year",
            title: "Risk distribution and mitigation timeline",
            caption:
              "Risks by department and by category, with every mitigation due date across the year shown below.",
          },
          {
            image: ermOverdue,
            width: 1549,
            height: 910,
            tab: "Overdue",
            alt: "Overdue mitigation plans table listing control, owner, due date and ageing band, beside a periodic confirmation panel",
            title: "Overdue items",
            caption:
              "Mitigation plans past their due date, each with its control, owner, due date and ageing, alongside the status of periodic confirmation.",
          },
          {
            image: ermOwners,
            width: 1549,
            height: 840,
            tab: "Owners",
            alt: "Risk owner-wise and control owner-wise distribution bar charts showing active risks and controls per owner",
            title: "Accountability by owner",
            caption:
              "Active risks per risk owner and controls per control owner, highlighting where responsibility is concentrated in too few individuals.",
          },
        ],
        lifecycle: [
          {
            title: "Publish the scoring guideline",
            text: "The Audit Manager publishes the categories, scales and rating bands. Users acknowledge each published version.",
          },
          {
            title: "Build the register",
            text: "Import risks from the Excel template or add them individually, each with an entity, department, category, owner and controls.",
          },
          {
            title: "Calculate scores",
            text: "The inherent score is impact multiplied by probability. The residual score reflects the controls, and the rating is derived from the bands.",
          },
          {
            title: "Approve and activate",
            text: "Each risk is approved by the Business HOD and then the Audit Manager. It becomes active only after final approval.",
          },
          {
            title: "Manage changes",
            text: "Once a risk is active, every addition, change or deletion is raised as a change request and approved before it takes effect.",
          },
          {
            title: "Track controls and plans",
            text: "Owners upload evidence against due dates. Reminders and escalations are issued, and a completed plan is converted into a control.",
          },
          {
            title: "Confirm each period",
            text: "Risk and control owners confirm or revise their risks on the defined schedule, and the HOD and Audit Manager approve them.",
          },
          {
            title: "Report",
            text: "Dashboards, the heat map and reports draw directly from the register, supported by exports and a complete audit trail.",
          },
        ],
        deliverables: [
          "Published risk scoring guideline with user acknowledgements",
          "Risk register by entity, department and category",
          "Inherent and residual scores for every risk",
          "Approval and change request history",
          "Register of overdue controls and mitigation plans",
          "Periodic owner confirmation record",
          "Register exports (Excel, PDF, CSV) and standard reports",
          "Field-level audit trail",
        ],
        standards: [
          {
            name: "COSO ERM (2017)",
            note: "Provides a register, scoring method and review cycle that can be aligned with the framework's components.",
          },
          {
            name: "ISO 31000:2018",
            note: "Supports identification, assessment, treatment, monitoring and reporting, with a complete recorded trail.",
          },
          {
            name: "Companies Act 2013, Sec 134(3)(n)",
            note: "Supports the risk management statement in the Board's report.",
          },
          {
            name: "Companies Act 2013, Sec 177(4)",
            note: "Supports the Audit Committee's evaluation of risk management systems.",
          },
          {
            name: "SEBI LODR, Reg 21",
            note: "Supports reporting to the Risk Management Committee of listed entities.",
          },
        ],
        roles: [
          {
            role: "Audit Manager",
            text: "Publishes the scoring guideline, provides final approval for risks and changes, and approves periodic confirmations.",
          },
          {
            role: "Staff Auditor",
            text: "Builds and maintains the register, and corrects risks that are returned.",
          },
          {
            role: "Business HOD and process owners",
            text: "Approve new risks and change requests for their area, and approve periodic confirmations.",
          },
          {
            role: "Risk owners and control owners",
            text: "Keep their risks, controls and plans up to date, upload evidence and confirm their risks each period.",
          },
        ],
        faqs: [
          {
            q: "Can we retain our existing scales and categories?",
            a: "Yes. The scoring guideline holds your own categories, impact and probability scales, control scale and rating bands. You can enter them manually or extract them from an existing Excel, Word or PDF document.",
          },
          {
            q: "How are risk scores calculated?",
            a: "The inherent score is impact multiplied by probability. The residual score takes the controls into account, and the residual rating is derived from the bands in your published guideline.",
          },
          {
            q: "Who can change a risk once it is active?",
            a: "An active risk cannot be edited directly. Any addition, change or deletion is raised as a change request, approved by the process owner and the Audit Manager, and applied only after approval. Both the original and revised versions are retained.",
          },
          {
            q: "How often do owners review their risks?",
            a: "At the frequency your organisation defines: monthly, quarterly, half-yearly, yearly or on custom dates. Owners confirm each risk or propose a change, and late confirmations are flagged.",
          },
          {
            q: "What is enterprise risk management software?",
            a: "Enterprise risk management (ERM) software is a system for identifying, assessing, treating and monitoring an organisation's risks in one place. In RiskMan GRC, that means a single risk register scored against your own published guideline, approval for every new risk and every change, tracked controls and mitigation plans, and dashboards drawn from the same record.",
          },
          {
            q: "Can it be used as risk register software or a risk assessment tool?",
            a: "Yes. The risk register is at the centre of the module: risks are imported from Excel or added individually, each with an entity, department, category, owner and controls. Risk assessment is built in, with inherent scores (impact multiplied by probability), residual scores that reflect the controls in place, and a heat map for analysis.",
          },
          {
            q: "How does it support risk monitoring and mitigation?",
            a: "Every mitigation plan has an owner and a due date. Owners upload evidence as the work progresses, reminders and escalations are sent before and after each due date, and the dashboard shows overdue items and owner workload. A completed plan is converted into a control.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 2. Risk Based Internal Audit                                      */
      /* ---------------------------------------------------------------- */
      {
        slug: "risk-based-internal-audit",
        name: "Risk Based Internal Audit",
        navLabel: "Risk Based Internal Audit",
        shortName: "RBIA",
        heading: "Risk-Based Internal Audit (RBIA) Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also used as internal audit software, internal audit management software or an audit management system. Audit planning starts from the audit universe and ends with a CAE-approved annual plan. Audit execution then runs process by process through a defined audit workflow of document requests, testing, review and reporting, with each audit programme built in the module and every audit tracked against the approved plan.",
          terms: [
            "Internal audit software",
            "Internal audit management software",
            "Audit management software",
            "Audit management system",
            "Internal audit system",
            "Audit planning software",
            "Audit universe management software",
            "Audit execution software",
            "Audit workflow software",
            "Audit tracking software",
            "Audit programme management software",
          ],
        },
        relatedServices: [
          { label: "Risk-based internal audit services", path: "/services/risk-advisory/rbia" },
          { label: "Concurrent audit services", path: "/services/risk-advisory/concurrent-audits" },
        ],
        icon: ClipboardCheck,
        summary:
          "Score the audit universe on risk, obtain CAE approval for the annual plan, and execute each audit from request to final report.",
        tagline: "A risk-based audit plan, approved by the CAE and carried through to the final report",
        atAGlance: [
          { label: "Built for", value: "Heads of Internal Audit and internal audit teams" },
          { label: "Replaces", value: "Planning workbooks and shared-drive files" },
          { label: "Cycle", value: "Annual plan, executed process by process" },
          { label: "Ends with", value: "A CAE-approved final report for each area" },
        ],
        screens: [
          {
            image: rbiaPlanOverview,
            width: 1456,
            height: 892,
            alt: "RiskMan GRC internal audit plan overview showing scored universe objects, risk profile by band, plan disposition and a risk heat map by quarter",
            title: "Approved plan overview",
            caption:
              "The plan overview follows the sequence in which the plan was built: universe, risk factors, scoring, annual plan and assignments. Below these, it shows the scored areas by band, the coverage for the year and the quarter assigned to each area, along with the plan's submitter and approver.",
          },
        ],
        lifecycle: [
          {
            title: "Set up the plan",
            text: "Select the group, entities and year, and decide whether to use assurance mapping.",
          },
          {
            title: "Build the universe",
            text: "Define auditable areas by category, process and sub-process, using the library, an Excel import or an RCM upload.",
          },
          {
            title: "Score against risk factors",
            text: "Weight the factors to total 100% and score each area. The score, adjusted for audit history, sets its band and rank.",
          },
          {
            title: "Map assurance (optional)",
            text: "Rate the coverage other functions already provide, so the ranking shows where internal audit is still needed.",
          },
          {
            title: "Build the annual plan",
            text: "The band sets audit frequency. Areas due this year receive a quarter and hours. Others can be deferred with a reason.",
          },
          {
            title: "Approve the plan",
            text: "The Audit Manager submits the plan, and the CAE approves or returns it. Approval locks the scores and schedule.",
          },
          {
            title: "Assign auditors",
            text: "The approved plan becomes one audit project, with each area as a process. Each area receives a lead auditor and a start date.",
          },
          {
            title: "Execute each process",
            text: "The audit programme is prepared and approved, the information request is sent to the auditee, and testing is reviewed by the Audit Manager and approved by the CAE.",
          },
          {
            title: "Respond and report",
            text: "Management responds to each observation, the response is approved in sequence, and the final report is issued. Failed items move to the Action Taken Report.",
          },
        ],
        flowLead:
          "Four phases, from building the plan to following up on findings. Each step shows who performs it and the record it produces.",
        flow: [
          {
            title: "Phase 1: Build the annual plan",
            text: "The Audit Manager builds the plan in a guided wizard. Progress is saved at each step, and the plan cannot be submitted until every step is complete.",
            steps: [
              {
                title: "Organisation setup",
                text: "Select the group, the entities and sub-entities in scope, the financial year and the scoring scale. At this stage, you also decide whether the plan will use assurance mapping.",
                who: "Audit Manager",
                result: "Plan scope and year",
              },
              {
                title: "Audit universe",
                text: "Define every auditable area for each entity at three levels: category, process and sub-process. Start from the built-in library of ten categories, import an Excel file, or populate the universe by uploading an RCM.",
                points: [
                  "Categories include business process, compliance, third party, projects and change, enterprise risk, application, infrastructure, data and cyber, emerging risk and location",
                  "Each area records its inherent risk, control adequacy, automation, control type and frequency",
                ],
                who: "Audit Manager",
                result: "Audit universe by entity",
              },
              {
                title: "Risk factors and weights",
                text: "Select the relevant risk factors from the library, grouped into four pillars, each with a defined 1, 3 or 5 scoring guide. Assign a weight to each factor. The weights for an entity must total 100%.",
                who: "Audit Manager",
                result: "Weighted risk framework",
              },
              {
                title: "Risk assessment",
                text: "Score every area against the selected factors. Audit history adjusts the score, based on when the area was last audited, its previous rating and any concern raised by management. Each area then receives a composite score, a band and a rank.",
                points: ["Bands: Critical, High, Medium, Low", "Every area receives an ID such as AU-007"],
                who: "Audit Manager",
                result: "Scored and ranked universe",
              },
              {
                title: "Assurance mapping (if selected)",
                text: "Weight the first line, second line, external providers and third line, and score the coverage each already provides for an area on a scale of 0 to 3. The ranking then reflects the assurance internal audit still needs to provide.",
                who: "Audit Manager",
                result: "Assurance map and adjusted ranking",
              },
              {
                title: "Audit frequency",
                text: "The band determines audit frequency: every 6 months for Critical, every year for High, every 2 years for Medium and every 3 years for Low. Each area receives its next due date, and the areas due this year are identified.",
                who: "Audit Manager",
                result: "Audit cycle and next due dates",
              },
              {
                title: "Annual audit plan",
                text: "Areas due this year are added to the plan. Each is assigned a quarter (Q1 to Q4, or allocated automatically) and audit hours, from which days and cost are calculated. Align the plan with your team's capacity, defer an area with a reason, or bring one forward.",
                who: "Audit Manager",
                result: "Draft annual plan",
              },
            ],
          },
          {
            title: "Phase 2: Approve and assign",
            text: "The plan is approved once, by the CAE, and that approval initiates the audit work.",
            steps: [
              {
                title: "Submit for CAE approval",
                text: "The Audit Manager submits the plan, which is validated first. The universe must not be empty, the weights must total 100%, all areas must be scored and the plan must contain at least one line.",
                who: "Audit Manager",
                result: "Plan pending approval",
              },
              {
                title: "CAE approves or returns",
                text: "The CAE approves the plan or returns it with a mandatory reason. On approval, the scores, weights, bands, ranking, quarters and hours are locked, and the decision is logged with the approver and date.",
                who: "CAE",
                result: "Approved, locked plan",
              },
              {
                title: "Audit project created",
                text: "The approved plan automatically becomes one audit project. Every area in the plan becomes a process within it, and the team is populated from the plan: the CAE, the Audit Manager and the assigned auditors.",
                who: "Automatic",
                result: "One audit project for the plan",
              },
              {
                title: "Assign lead auditors",
                text: "Each area is assigned a lead auditor and a planned start date, and the auditor is notified by email. Reminders are sent for unassigned areas, and to the auditor on the morning the start date arrives.",
                who: "Audit Manager",
                result: "Assigned areas with start dates",
              },
            ],
          },
          {
            title: "Phase 3: Execute each process",
            text: "Each process in the project moves through its own stages, so one area can be in testing while another is still awaiting documents.",
            steps: [
              {
                title: "Prepare the audit programme",
                text: "The Staff Auditor builds the audit programme for the process by uploading it from Excel, generating test procedures and the information request with AI, or entering them line by line. Each line is assigned a client contact. Early documents can be requested through a preliminary data request.",
                who: "Staff Auditor",
                result: "Draft audit programme and IDR",
              },
              {
                title: "Approve and release the IDR",
                text: "The Staff Auditor submits the programme to the Audit Manager, who approves it or returns it. On approval, the Information and Document Request (IDR) is released to the auditee.",
                who: "Audit Manager",
                result: "IDR released to the business",
              },
              {
                title: "Auditee uploads evidence",
                text: "The client contact uploads documents against each request from their own screens, and the audit team tracks received and pending items. All files are stored in the project's drive.",
                who: "Auditee / control owner",
                result: "Evidence on file",
              },
              {
                title: "Test and document the workpaper",
                text: "For each line, the auditor records the audit procedure, the design walkthrough and its conclusion, the population, sample size and method, the attributes tested, exceptions and the final conclusion. Annexures and evidence are attached to the workpaper.",
                who: "Staff Auditor",
                result: "Completed workpapers",
              },
              {
                title: "Audit Manager and CAE approve the testing",
                text: "The Audit Manager reviews the workpapers line by line, and the CAE then approves them. Either reviewer can return a line with comments. On CAE approval, a finding is raised for every failed line, classified by type and rated Low, Medium, High or Critical.",
                who: "Audit Manager, then CAE",
                result: "Approved testing and findings",
              },
            ],
          },
          {
            title: "Phase 4: Respond, report and follow up",
            text: "Findings are sent to management for a response, and the report is issued once that response is approved.",
            steps: [
              {
                title: "Management responds",
                text: "For each observation, the control owner records the management response, action plan, responsible person and target date, for both the immediate and the systemic remediation. The auditor's observation, risk, recommendation and root cause are displayed alongside.",
                who: "Control owner",
                result: "Management response submitted",
              },
              {
                title: "Response approved in sequence",
                text: "The response is reviewed by the process owner, then the Staff Auditor, the Audit Manager and finally the CAE. Any of them can return it for revision.",
                who: "Process owner, Staff Auditor, Audit Manager, CAE",
                result: "CAE-approved response",
              },
              {
                title: "Final report issued",
                text: "On CAE approval of the response, the final audit report for the area is generated as a PDF from the approved tests and responses. An area with no gaps is reported as soon as its testing is approved.",
                who: "Automatic, on CAE approval",
                result: "Final audit report",
              },
              {
                title: "Survey and follow-up",
                text: "An auditee satisfaction survey opens with the report. Failed items and their responses move to the Action Taken Report module, where each action is tracked to closure.",
                who: "Automatic",
                result: "Survey and ATR actions",
              },
            ],
          },
        ],
        deliverables: [
          "Audit universe by entity, category, process and sub-process",
          "Risk scores, bands and ranking for every area",
          "Assurance map (where used)",
          "Annual audit plan with quarters and hours",
          "Approval record with submitter, approver and date",
          "Approved audit programme and information requests",
          "Testing workpapers with Audit Manager review and CAE approval",
          "Final audit report for each area, with approved management responses",
        ],
        standards: [
          {
            name: "Companies Act 2013, Sec 138 and Rule 13",
            note: "Supports the internal audit plan and scope approved by the Audit Committee.",
          },
          {
            name: "Companies Act 2013, Sec 177",
            note: "Supports the Audit Committee's review of internal audit and its findings.",
          },
          {
            name: "SEBI LODR, Reg 18",
            note: "Supports the Audit Committee's oversight of internal audit for listed entities.",
          },
          {
            name: "ICAI Standards on Internal Audit",
            note: "Supports risk-based planning, documentation and reporting in line with the Standards.",
          },
          {
            name: "IIA International Professional Practices Framework",
            note: "Supports a risk-based plan and engagement work aligned with the Standards.",
          },
        ],
        roles: [
          {
            role: "Chief Audit Executive",
            text: "Approves the plan, the testing and the management responses, and signs off each final report.",
          },
          {
            role: "Audit Manager",
            text: "Builds and submits the plan, assigns auditors, approves audit programmes and reviews testing.",
          },
          {
            role: "Staff Auditors",
            text: "Prepare the audit programme, raise requests, perform testing, document workpapers and review responses.",
          },
          {
            role: "Control owners and auditees",
            text: "Upload the requested documents and record the management response to each observation.",
          },
          {
            role: "Process owners",
            text: "Approve the management response for their process before it is passed to the audit team.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 3. Control Testing                                                */
      /* ---------------------------------------------------------------- */
      {
        slug: "control-testing",
        name: "Control Testing",
        navLabel: "Control Testing",
        shortName: "Control Testing",
        heading: "Control Testing Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also known as controls testing software, control assessment software or risk and control matrix (RCM) software. The RCM is managed inside each project, each control is evaluated against the evidence its owner provides and concluded as passed or failed, and the same workflow supports internal financial control (IFC) testing and SOX control testing, giving a documented view of control effectiveness.",
          terms: [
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
        relatedServices: [
          { label: "SOX, ICOFR and IFC compliance services", path: "/services/risk-advisory/sox-icofr-ifc" },
          { label: "Control self-assessment (CSA) services", path: "/services/risk-advisory/csa" },
          { label: "ITGC and ITAC review services", path: "/services/itgc-itac" },
        ],
        icon: ShieldCheck,
        summary:
          "Manage each testing project end to end, covering the RCM, information requests, testing, approvals, management responses and the final report.",
        tagline: "From RCM to final report, with every request, test and approval in a single project",
        atAGlance: [
          { label: "Built for", value: "CFOs, financial controllers and IFC / SOX teams" },
          { label: "Replaces", value: "RCM workbooks and evidence exchanged over email" },
          { label: "Runs as", value: "One project per entity, period and set of processes" },
          { label: "Ends with", value: "A report released on the CAE's final approval" },
        ],
        screens: [
          {
            image: controlTestingProject,
            width: 1596,
            height: 922,
            alt: "RiskMan GRC control testing project showing RCM controls, IDR fields, report and analytics tabs with testing progress, pass rate and open findings",
            title: "Inside a testing project",
            caption:
              "The project holds the RCM controls and the requests raised against them, together with the report and analytics: controls in scope, testing progress, pass rate and open findings. The status bar shows the stage the project has reached.",
          },
        ],
        lifecycle: [
          {
            title: "Create the project",
            text: "The Audit Manager sets up the project for the entity, period and processes, and assigns the team.",
          },
          {
            title: "Upload the RCM",
            text: "The Staff Auditor loads the Risk and Control Matrix and reviews it before confirming.",
          },
          {
            title: "Approve the IDR",
            text: "The Staff Auditor specifies what is required for each control. The Audit Manager approves the request before it is released.",
          },
          {
            title: "Collect evidence",
            text: "Control owners upload documents against each request, with reminders until the request is complete.",
          },
          {
            title: "Test the controls",
            text: "The Staff Auditor records the test steps, sample, design and operating effectiveness, and the conclusion.",
          },
          {
            title: "Approve the testing",
            text: "The Audit Manager and then the CAE approve or return each workpaper. Passed controls are finalised at this stage.",
          },
          {
            title: "Prepare the management response",
            text: "For each failed control, the control owner records the action plan, responsible person and target dates.",
          },
          {
            title: "Approve the response",
            text: "The Staff Auditor, the Audit Manager and the CAE review the response in turn. Any of them can return it.",
          },
          {
            title: "Release the report",
            text: "The CAE's final approval releases the report and moves failed controls to the Action Taken Report.",
          },
        ],
        deliverables: [
          "Project scope with team and status",
          "Uploaded Risk and Control Matrix",
          "Approved information requests with their status",
          "Evidence filed against each request",
          "Testing workpapers with Audit Manager and CAE approval",
          "Management responses with action plans and an approval trail",
          "Final control testing report (PDF)",
        ],
        standards: [
          {
            name: "Companies Act 2013, Sec 134(5)(e)",
            note: "Supports the directors' responsibility statement on internal financial controls.",
          },
          {
            name: "Companies Act 2013, Sec 143(3)(i)",
            note: "Provides the documentation the statutory auditor reviews when reporting on IFC.",
          },
          {
            name: "ICAI Guidance Note on Audit of Internal Financial Controls over Financial Reporting",
            note: "Design and operating effectiveness testing aligned with the Guidance Note.",
          },
          {
            name: "COSO Internal Control (2013)",
            note: "The relevant COSO component is recorded for each control.",
          },
          {
            name: "SEBI LODR, Reg 17(8)",
            note: "Supports the CEO and CFO certification on internal controls.",
          },
          {
            name: "SOX Section 404",
            note: "For groups with a US-listed parent. See also the Global SOX module.",
          },
        ],
        roles: [
          {
            role: "Audit Manager",
            text: "Creates the project, approves information requests, and reviews testing and management responses.",
          },
          {
            role: "Chief Audit Executive",
            text: "Approves the testing and management responses, and releases the report.",
          },
          {
            role: "Staff Auditor",
            text: "Loads the RCM, raises requests, tests the controls and performs the first review of management responses.",
          },
          {
            role: "Control owners",
            text: "Upload the requested evidence and prepare the management response when a control fails.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 4. Action Taken Report                                            */
      /* ---------------------------------------------------------------- */
      {
        slug: "action-taken-report",
        name: "Action Taken Report",
        navLabel: "Action Taken Report",
        shortName: "ATR",
        heading: "Action Taken Report (ATR) and Audit Remediation Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also used as audit issue management software, audit follow-up software or an audit finding tracking system. Every audit observation and recommendation becomes a tracked action with a management action plan. Owners carry out the corrective action and upload evidence, and the audit team reviews it before closure, so remediation management, from finding to closure, is recorded in one place.",
          terms: [
            "Audit issue management software",
            "Audit finding tracking system",
            "Audit observation management software",
            "Audit follow-up software",
            "Remediation management software",
            "Corrective action tracking software",
            "Action plan management software",
            "Audit recommendation tracking software",
            "Audit closure management software",
            "Finding closure tracking software",
          ],
        },
        relatedServices: [
          { label: "Risk-based internal audit services", path: "/services/risk-advisory/rbia" },
          { label: "Internal control review services", path: "/services/cpa-us-assurance/internal-control-reviews" },
        ],
        icon: ListChecks,
        summary:
          "Track every audit observation through to closure, with a named owner, a target date and evidence reviewed by the audit team.",
        tagline: "Every audit observation tracked through to an approved closure",
        videoSection: {
          title: "Streamline Audit Remediation",
          lead: "See how audit observations become tracked actions. Owners are assigned, reminders are sent automatically, and every closure is reviewed and approved in one place rather than over email.",
          cta: {
            label: "Learn More",
            href: `${PRODUCTS_BASE_PATH}/riskman-grc`,
          },
        },
        atAGlance: [
          { label: "Built for", value: "Internal audit teams and action owners" },
          { label: "Replaces", value: "Follow-up trackers and status emails" },
          { label: "Actions from", value: "Internal audit, control testing or an Excel upload" },
          { label: "Ends with", value: "Every action closed after audit review" },
        ],
        screens: [
          {
            image: atrAnalytics,
            width: 1812,
            height: 862,
            tab: "Analytics",
            alt: "Remediation analytics dashboard with tiles for total, closed, open and overdue actions and closure rate, above a distribution by process, an ageing chart of overdue actions and a breakdown by risk",
            title: "Remediation status at a glance",
            caption:
              "Total, closed, open and overdue actions, with the closure rate measured against its target. Below these sit actions by process, the ageing of overdue items, and a breakdown that can be switched between risk, status and priority.",
          },
          {
            image: atrOverdue,
            width: 1812,
            height: 710,
            tab: "Overdue summary",
            alt: "Overdue summary table listing project and process, observation, management response, point of contact, risk, priority and the number of days each action is past its deadline",
            title: "Every action past its deadline",
            caption:
              "Each overdue action with its observation, the agreed management response, the responsible person, the risk and priority, and the number of days past the target date.",
          },
        ],
        lifecycle: [
          {
            title: "Set up",
            text: "The Audit Manager creates a remediation project, selects the audit team and records each owner's process owner and head of department.",
          },
          {
            title: "Import actions",
            text: "Actions are created from a released internal audit report, an approved control testing report or an uploaded ATR template.",
          },
          {
            title: "Assign",
            text: "Each action receives an owner, a target date and a Staff Auditor, and is released to the owner once the Audit Manager confirms it.",
          },
          {
            title: "Remind",
            text: "Owners are reminded before and after the due date. Overdue actions can be copied to the process owner and head of department.",
          },
          {
            title: "Submit evidence",
            text: "The owner uploads and submits evidence, or requests more time with a reason for the process owner to approve.",
          },
          {
            title: "Review and close",
            text: "The Staff Auditor reviews the evidence. The Audit Manager then closes the action, returns it, or refers it to the CAE for final sign-off.",
          },
          {
            title: "Report",
            text: "Dashboards show the closure rate and overdue ageing by owner, process and entity, and can be exported with the project report.",
          },
        ],
        deliverables: [
          "Action register with observation, owner, priority and target date",
          "Evidence submitted against each action",
          "Review and approval trail for every closure",
          "Extension requests with original and revised dates",
          "Overdue summary with days past due",
          "Closure rate and ageing dashboard (PDF, Word or Excel)",
          "Remediation report for each project",
        ],
        standards: [
          {
            name: "Companies Act 2013, Sec 177(4)",
            note: "Supports the Audit Committee's review of the follow-up of internal audit findings.",
          },
          {
            name: "SEBI LODR, Reg 18 and Schedule II Part C",
            note: "Supports the Audit Committee's review of internal audit reports and the actions taken on them.",
          },
          {
            name: "ICAI Standards on Internal Audit",
            note: "Follow-up of observations documented with evidence and the auditor's review.",
          },
          {
            name: "IIA International Professional Practices Framework",
            note: "Monitoring of management's actions on audit results.",
          },
        ],
        roles: [
          {
            role: "Audit Manager",
            text: "Sets up the project, confirms actions, manages reminders, and closes or escalates reviewed actions.",
          },
          {
            role: "Staff Auditor",
            text: "Reviews each owner's evidence and marks the action as implemented, or returns it with remarks.",
          },
          {
            role: "Chief Audit Executive",
            text: "Provides final sign-off where the review chain includes the CAE, and monitors closure and overdue figures.",
          },
          {
            role: "Action owners",
            text: "Upload evidence, submit it for review, and request more time where required.",
          },
          {
            role: "Process owners and heads of department",
            text: "Receive copies of overdue action reminders and approve date extensions.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 5. Policy and SOP                                                 */
      /* ---------------------------------------------------------------- */
      {
        slug: "policy",
        name: "Policy and SOP",
        navLabel: "Policy and SOP",
        shortName: "Policy and SOP",
        heading: "Policy and SOP Management Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also known as a policy management system, SOP management software or procedure management software. It covers the full policy lifecycle: drafting, a policy approval workflow, scheduled policy review, version control with every previous version retained, and acknowledgement tracking that shows policy compliance across the people each policy or standard operating procedure applies to.",
          terms: [
            "Policy management system",
            "Policy lifecycle management software",
            "Standard operating procedure (SOP) management software",
            "Procedure management software",
            "Policy approval workflow software",
            "Policy review software",
            "Policy version control software",
            "Policy compliance software",
            "Policy governance software",
          ],
        },
        relatedServices: [
          { label: "Policy and SOP formulation services", path: "/services/risk-advisory/formulation-of-policies-and-sops" },
          { label: "Governance and compliance policies", path: "/governance" },
        ],
        icon: FileText,
        summary:
          "A single library for policies and SOPs, with recorded review and approval, version control and employee-level acknowledgement tracking.",
        tagline: "The current version, the approval behind it and evidence that it has been read",
        atAGlance: [
          { label: "Built for", value: "Compliance teams, Company Secretaries and process owners" },
          { label: "Replaces", value: "Shared drives and multiple 'final_v3' documents" },
          { label: "Cycle", value: "A defined review date for each document" },
          { label: "Ends with", value: "A published version, acknowledged by its audience" },
        ],
        screens: [
          {
            image: policyAcknowledgements,
            width: 1572,
            height: 890,
            tab: "Acknowledgements",
            alt: "Policy and SOP acknowledgement dashboard showing total assigned, acknowledged and pending tiles above a list of policies awaiting acknowledgement and a department progress panel",
            title: "Acknowledgement status at a glance",
            caption:
              "Documents assigned, acknowledged and still pending, with the oldest due dates shown first and progress tracked by department.",
          },
        ],
        lifecycle: [
          {
            title: "Draft",
            text: "The owner uploads a document or drafts one with AI, then sets its audience, reviewers and review frequency.",
          },
          {
            title: "Submit",
            text: "The owner submits the draft for review. It remains locked while reviewers assess it.",
          },
          {
            title: "Review and approve",
            text: "Each reviewer, or each stage of the approval chain, approves the draft or returns it with a reason.",
          },
          {
            title: "Publish",
            text: "Final approval publishes it immediately or on a scheduled date. The previous version is marked as superseded and retained.",
          },
          {
            title: "Acknowledge",
            text: "Every member of the audience reads and acknowledges it, with reminders until they do so.",
          },
          {
            title: "Review",
            text: "The owner is alerted when the review date arrives. If it is not reviewed in time, the document is marked as expired.",
          },
          {
            title: "Revise or archive",
            text: "The owner either starts a new version with a change summary, which goes through review again, or archives the document.",
          },
        ],
        deliverables: [
          "Document library with reference numbers and owners",
          "Approval trail for every version",
          "Version history with change summaries",
          "Timestamped acknowledgement record by employee",
          "List of reviews due and overdue",
          "Links from documents to processes, risks and controls",
          "Master list export",
        ],
        standards: [
          {
            name: "Companies Act 2013, board-approved policies",
            note: "Keeps policies such as CSR, related party transactions and the vigil mechanism current, with their approval trail.",
          },
          {
            name: "SEBI LODR, Reg 9 and Schedule II",
            note: "Keeps the policies that listed entities are required to maintain up to date.",
          },
          {
            name: "SEBI PIT Regulations",
            note: "Maintains the code of conduct and records its acknowledgement by designated persons.",
          },
          {
            name: "ISO 9001 / ISO 27001",
            note: "Supports control of documented information, including approval, versioning, distribution and retention.",
          },
          {
            name: "DPDP Act 2023",
            note: "Keeps the privacy notice and its related policies current.",
          },
        ],
        roles: [
          {
            role: "Policy owners",
            text: "Draft and submit documents, define their audience and review dates, and initiate new versions.",
          },
          {
            role: "Reviewers and approvers",
            text: "Review drafts and either approve them or return them with a reason.",
          },
          {
            role: "Compliance and Company Secretary",
            text: "Keep the library current and monitor acknowledgement status and review dates.",
          },
          {
            role: "Employees",
            text: "Access the current version of each document and acknowledge those that apply to them.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 6. Global SOX                                                     */
      /* ---------------------------------------------------------------- */
      {
        slug: "global-sox",
        name: "Global SOX",
        navLabel: "Global SOX",
        shortName: "Global SOX",
        heading: "Global SOX Compliance Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also used as SOX management software, SOX audit software or Sarbanes-Oxley compliance software. It supports SOX 404 testing of internal control over financial reporting across entities: SOX control testing against one library, SOX evidence management through information requests and Additional Data Requests, and the approval trail the external auditor reviews.",
          terms: [
            "SOX compliance management system",
            "SOX management software",
            "SOX audit software",
            "SOX testing software",
            "SOX control testing software",
            "SOX 404 compliance software",
            "Sarbanes-Oxley compliance software",
            "SOX evidence management software",
            "Financial compliance software",
          ],
        },
        relatedServices: [
          { label: "SOX, ICOFR and IFC compliance services", path: "/services/risk-advisory/sox-icofr-ifc" },
          { label: "ITGC and ITAC review services", path: "/services/itgc-itac" },
        ],
        icon: Landmark,
        summary:
          "Designed for groups that test the same SOX controls across multiple entities. A single control library, an approved scope, and testing projects that conclude in a signed-off report.",
        tagline: "Your SOX programme across every entity, in one platform",
        atAGlance: [
          { label: "Built for", value: "Group SOX teams, CAEs and financial controllers" },
          { label: "Replaces", value: "Separate RCM workbooks for each entity and evidence requested over email" },
          { label: "Runs as", value: "Projects by entity, process and audit period" },
          { label: "Ends with", value: "A final report signed off by the CAE" },
        ],
        lifecycle: [
          {
            title: "Load the RCM",
            text: "Upload the Risk and Control Matrix and roll out each control to the entities that perform it.",
          },
          {
            title: "Approve the scope",
            text: "Mark which entities are in SOX scope for the period. The CAE approves the scope.",
          },
          {
            title: "Set up the project",
            text: "The Audit Manager selects the period, scope, controls and staff, and submits the project to the CAE.",
          },
          {
            title: "Issue the IDR",
            text: "Staff prepare the document request for each control. The Audit Manager approves and releases it.",
          },
          {
            title: "Collect evidence",
            text: "Control owners upload files. Staff accept them, return them or request additional data.",
          },
          {
            title: "Test controls",
            text: "Staff complete the workpaper and conclude each control as Pass or Fail.",
          },
          {
            title: "Review testing",
            text: "The Audit Manager and then the CAE approve or return each control.",
          },
          {
            title: "Obtain management responses",
            text: "Control owners respond on failed controls. The business and then audit approve the responses.",
          },
          {
            title: "Issue the report",
            text: "The final report is issued to the audit team and the client contacts.",
          },
        ],
        deliverables: [
          "Risk and control library, showing the entities to which each control applies",
          "Approved SOX applicability for each period",
          "Approved project scope and staff assignments",
          "IDR list with the evidence received against each line",
          "Workpapers with samples, exceptions and conclusions",
          "Gap analysis for every failed control",
          "Management responses with action plans and target dates",
          "Final SOX testing report (PDF)",
          "Log of every change made to the library",
        ],
        standards: [
          {
            name: "SOX Section 404",
            note: "Testing of internal control over financial reporting across all entities in scope.",
          },
          {
            name: "SOX Section 302",
            note: "A current view of control status to support officer certifications.",
          },
          {
            name: "PCAOB AS 2201",
            note: "Workpapers and evidence in the format reviewed by the external auditor.",
          },
          {
            name: "COSO Internal Control (2013)",
            note: "Each control is mapped to its COSO component, and each risk to its financial statement assertions.",
          },
          {
            name: "Companies Act 2013, Sec 134(5)(e) and 143(3)(i)",
            note: "Supports Indian groups operating Internal Financial Controls (IFC) on the same control library.",
          },
        ],
        roles: [
          {
            role: "Chief Audit Executive",
            text: "Approves the scope, each project and changes to the library, and provides final sign-off on testing and management responses.",
          },
          {
            role: "Audit Manager",
            text: "Sets up projects, approves IDRs before they are released, and reviews testing.",
          },
          {
            role: "Staff Auditor",
            text: "Prepares IDRs, examines evidence, tests controls and reviews management responses.",
          },
          {
            role: "Control owners",
            text: "Upload evidence and prepare the management response on failed controls.",
          },
          {
            role: "Process Owners and Business Heads",
            text: "Act as escalation contacts on each control and as first approvers of the management response.",
          },
        ],
      },

      /* ---------------------------------------------------------------- */
      /* 7. GIAS by IIA Global                                             */
      /* ---------------------------------------------------------------- */
      {
        slug: "gias",
        name: "GIAS by IIA Global",
        navLabel: "GIAS",
        shortName: "GIAS",
        heading: "Global Internal Audit Standards (GIAS) Conformance Software",
        // Other names buyers search for. Shown on the page ("Also known as"),
        // so list only names that describe what the software really does.
        alsoKnownAs: {
          text:
            "Also used as QAIP software, internal audit quality assessment software or IIA Standards conformance software. It runs the internal assessments of a Quality Assurance and Improvement Programme (QAIP) against the Global Internal Audit Standards: evidence collected by standard, rated by a reviewer, rolled up to principles and domains, and reported to the Board.",
          terms: [
            "GIAS conformance software",
            "QAIP software",
            "Internal audit quality assessment software",
            "IIA Standards conformance software",
            "Internal audit self-assessment software",
            "Pre-EQA readiness software",
          ],
        },
        relatedServices: [
          { label: "Risk-based internal audit services", path: "/services/risk-advisory/rbia" },
        ],
        icon: Award,
        summary:
          "The internal audit function's own self-check against the Global Internal Audit Standards. Evidence is gathered and rated for every standard, gaps become action plans, and the results go to the Board in a QAIP report.",
        tagline: "Conformance with the Global Internal Audit Standards, evidenced standard by standard",
        atAGlance: [
          { label: "Built for", value: "Chief Audit Executives, audit managers and quality teams" },
          { label: "Replaces", value: "Conformance spreadsheets and folders of evidence kept by hand" },
          { label: "Runs as", value: "Periodic, ongoing and pre-EQA internal assessments" },
          { label: "Ends with", value: "A Board QAIP report, frozen when the assessment closes" },
        ],
        lifecycle: [
          {
            title: "Adopt the library",
            text: "Adopt the current version of the Standards library and add any local requirements.",
          },
          {
            title: "Create the assessment",
            text: "Choose a periodic, ongoing or pre-EQA assessment, its scope and its evidence owners.",
          },
          {
            title: "Collect evidence",
            text: "Owners upload files or link existing records, and submit them for review.",
          },
          {
            title: "Rate the evidence",
            text: "The reviewer rates each item or returns it with a reason.",
          },
          {
            title: "Roll up the ratings",
            text: "Standard, principle and domain ratings are derived from the evidence and confirmed by the assessment owner.",
          },
          {
            title: "Raise action plans",
            text: "Each gap becomes an action plan with an owner, priority and target date.",
          },
          {
            title: "Approve and report",
            text: "The assessment is approved, the Board QAIP report is issued, and the assessment is closed.",
          },
        ],
        deliverables: [
          "Conformance rating for every standard, principle and domain",
          "Evidence register, showing the standards each item confirms",
          "Observations and action plans with owners and target dates",
          "Nonconformance disclosures",
          "Stakeholder and post-engagement survey results",
          "Board QAIP report (PDF), frozen at close",
          "Trend against the previous assessment",
        ],
        standards: [
          {
            name: "Global Internal Audit Standards (2024), The IIA",
            note: "The library follows the Standards' 5 domains, 15 principles and 52 standards, including the Essential Conditions for the Board and senior management.",
          },
          {
            name: "Principle 12: Enhance Quality",
            note: "Supports the internal assessments of the Quality Assurance and Improvement Programme and their communication to the Board.",
          },
          {
            name: "External Quality Assessment",
            note: "The pre-EQA assessment checks readiness across every domain before the external assessment required at least once every five years.",
          },
        ],
        roles: [
          {
            role: "Chief Audit Executive",
            text: "Sees every assessment and its results, is notified when one closes, and can run assessments of their own.",
          },
          {
            role: "Audit Manager",
            text: "Creates assessments and, as their owner, reviews the evidence, sets the final ratings, approves and closes them.",
          },
          {
            role: "Staff Auditor",
            text: "Provides the evidence assigned to them.",
          },
          {
            role: "Business Heads, Process Owners and Control Owners",
            text: "Answer stakeholder and post-engagement surveys. Business Heads also see the summary dashboard.",
          },
        ],
      },
      /* ---------------------------------------------------------------- */
      /* 8. AI Capability                                                  */
      /* ---------------------------------------------------------------- */
      {
        slug: "ai-powered-audit-software",
        name: "AI Capability",
        navLabel: "AI Capability",
        shortName: "AI Capability",
        heading: "AI Capability: Document and Payroll Verification Software",
        relatedServices: [
          { label: "Forensics and investigation", path: "/services/forensics-investigation" },
        ],
        icon: BrainCircuit,
        summary:
          "Checks supplier documents for signs of forgery, and reconciles payroll with PF ECR and ESIC filings for every employee.",
        tagline: "Document forgery checks and PF and ESIC payroll reconciliation in one module",
        atAGlance: [
          { label: "Built for", value: "Internal audit, forensic, HR and payroll compliance teams" },
          { label: "Replaces", value: "Checking documents by eye and matching ECR PDFs by hand" },
          { label: "Works with", value: "PDF, JPG and PNG documents, payroll Excel files, ECR and ESIC PDFs" },
          { label: "Ends with", value: "Explained findings and reports for the audit file" },
        ],
        separateFlows: true,
        flowLead: "The two workspaces run separately, each from upload to report.",
        flow: [
          {
            title: "Document verification",
            steps: [
              { title: "Upload documents", text: "Add a single file, several files or a whole folder.", result: "Files queued for analysis" },
              { title: "Run the forensic checks", text: "Each layer runs on its own. Scanned pages are read with OCR on the server.", result: "Findings with severity and confidence" },
              { title: "Review the findings", text: "Open the marked areas on the page, then confirm each finding or mark it as a false positive.", who: "Reviewer", result: "Risk score from 0 to 100" },
              { title: "Download the report", text: "The report covers the verdict, findings, checks performed and chain of custody.", result: "PDF or Word report" },
            ],
          },
          {
            title: "PF and ESIC reconciliation",
            steps: [
              { title: "Upload", text: "Add the payroll Excel and the ECR or ESIC PDFs for the same month." },
              { title: "Preview", text: "Check that every file was read correctly before anything is compared." },
              { title: "Match columns", text: "Confirm the Excel columns, pre-filled from your last run, and pair vendors with their PDFs." },
              { title: "Review and export", text: "Follow up the employees who are missing or different, then export the results.", result: "Excel or Word report" },
            ],
          },
        ],
        deliverables: [
          "Forensic document report in PDF or Word",
          "Batch workbook with every document and check",
          "PF ECR reconciliation report",
          "ESIC reconciliation report",
          "Vendor compliance scorecard",
          "Compiled KYC list and filled pay sheet",
        ],
        standards: [
          { name: "EPFO ECR", note: "Payroll is compared with the member details in the monthly Electronic Challan cum Return." },
          { name: "ESIC contributions", note: "Payroll is compared with the contribution history by IP Number and employer code." },
          { name: "GST invoice rules", note: "GSTIN format and check digit, the CGST, SGST and IGST structure, and invoice totals." },
          { name: "CCA India root certificates", note: "Used to verify the chain of trust behind digital signatures in PDFs." },
        ],
        roles: [
          { role: "Internal auditors and investigators", text: "Upload documents, review findings and attach the report to the audit file." },
          { role: "HR and payroll compliance teams", text: "Run the monthly PF and ESIC reconciliations and follow up differences with vendors." },
          { role: "Administrators", text: "Control who can use the module and whether AI review is switched on." },
        ],
      },
    ],
  },
];

export const getProduct = (slug) =>
  PRODUCTS.find((product) => product.slug === slug);

export const getModule = (productSlug, moduleSlug) =>
  getProduct(productSlug)?.modules.find((m) => m.slug === moduleSlug);

export default PRODUCTS;
