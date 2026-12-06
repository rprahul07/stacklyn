import type { MarketPage } from "./types";

const CONTACT_CTA = "WhatsApp +91 74836 52267 or email projects@stacklyn.in";

export const specialistMarketPages: MarketPage[] = [
  // ------------------------------------------------------------------
  {
    slug: "icv-reporting-software-uae",
    name: "ICV Reporting Software (UAE)",
    region: "United Arab Emirates",
    areaServed: ["AE"],
    metaTitle:
      "ICV Reporting Software for UAE Companies | In-Country Value Score Tracking | Stacklyn",
    metaDescription:
      "Custom ICV reporting software for UAE suppliers and ADNOC contractors — track local spend, supplier ICV certificates, workforce and Emiratisation data, simulate your ICV score, and prepare certification audits.",
    keywords:
      "ICV reporting software UAE, ICV certificate software, in-country value calculation tool, ICV score calculator UAE, MoIAT ICV reporting, ADNOC ICV supplier software, ICV certificate renewal tracking, Emiratisation reporting software, ICV compliance software Abu Dhabi, supplier ICV certificate tracking",
    eyebrow: "National ICV Program · MoIAT · ADNOC Suppliers · Score Simulation · Audit Packs",
    headline: "ICV Reporting Software That Builds Your In-Country Value Score All Year",
    intro:
      "Your ICV score influences which UAE tenders you win, yet most companies calculate it once a year from spreadsheets under deadline pressure. Stacklyn builds ICV reporting software that captures local spend, supplier certificates, workforce, and investment data continuously, simulates your score before the audit, and prepares the evidence your certification body needs.",
    context: {
      heading: "Why ICV scores deserve a system, not a spreadsheet",
      body: "The UAE National In-Country Value Program, managed by the Ministry of Industry and Advanced Technology, gives certified companies an advantage in tender evaluation based on their ICV score. The certificate is based on audited financial statements and must be renewed to stay eligible. Scores depend on details spread across accounting, procurement, HR, and asset records — which suppliers are UAE-based and ICV-certified, how much is manufactured locally, the size of the Emirati workforce, and investment in the country. When that data is assembled once a year, opportunities to improve the score are already gone.",
    },
    keyFacts: [
      {
        label: "Programme",
        value: "UAE National In-Country Value (ICV) Program, managed by MoIAT",
      },
      {
        label: "Why it matters",
        value:
          "ICV certificates carry weight in tender evaluation for government entities and major operators such as ADNOC",
      },
      {
        label: "Validity",
        value:
          "The certificate is tied to your latest audited financial statements and must be renewed to remain eligible",
      },
      {
        label: "Inputs",
        value:
          "Local spend, supplier ICV certificates, UAE manufacturing, Emirati workforce, and investment in UAE assets",
      },
      {
        label: "Who certifies",
        value:
          "Approved certification bodies audit and issue certificates — software prepares the data, it does not issue certificates",
      },
    ],
    compliance: {
      heading: "Designed around the ICV methodology",
      points: [
        {
          title: "Spend classification from your accounts",
          desc: "Purchases pulled from your accounting system and classified by supplier location and ICV status, with manual review for edge cases.",
        },
        {
          title: "Supplier ICV certificate register",
          desc: "Supplier certificates and scores tracked with expiry alerts, because spend with ICV-certified suppliers affects your own score.",
        },
        {
          title: "Workforce and Emiratisation data",
          desc: "Headcount and payroll data by nationality summarised in the form the methodology requires.",
        },
        {
          title: "Audit-ready evidence",
          desc: "Source documents, calculations, and change history kept together so your certification body can verify figures quickly.",
        },
      ],
    },
    solutions: [
      {
        title: "ICV Score Simulator",
        desc: "Estimate your score from current data and model what-if scenarios — switching suppliers, hiring plans, or local manufacturing changes — before your audit.",
      },
      {
        title: "Accounting & ERP Integration",
        desc: "Automatic import of purchase and payroll data from Tally, Zoho Books, SAP, Oracle, or Excel exports.",
      },
      {
        title: "Supplier ICV Tracker",
        desc: "Supplier register with certificate uploads, scores, expiry reminders, and requests for renewed certificates.",
      },
      {
        title: "Renewal & Deadline Management",
        desc: "Reminders for financial statement dates, certificate expiry, and renewal milestones so you never lose eligibility between certificates.",
      },
      {
        title: "Audit Document Pack",
        desc: "One-click export of calculations and supporting documents organised for your certification body.",
      },
      {
        title: "Management Dashboard",
        desc: "Current estimated score, trend over time, and the actions with the biggest impact on your next certificate.",
      },
    ],
    delivery: [
      {
        title: "Built for your data",
        desc: "We connect to the accounting and HR systems you already use.",
      },
      {
        title: "UAE hosting available",
        desc: "Deployment in the UAE or on your own servers for sensitive financial data.",
      },
      {
        title: "Fast first version",
        desc: "A working score tracker from your existing data in 6–10 weeks.",
      },
      {
        title: "Your advisors in the loop",
        desc: "Designed to work alongside your auditor or ICV consultant, not replace them.",
      },
    ],
    faqs: [
      {
        q: "What is ICV reporting software?",
        a: "ICV reporting software collects the data used to calculate a UAE In-Country Value score — local spend, supplier ICV certificates, workforce and Emiratisation, and investment — and turns it into score estimates, reports, and audit evidence.",
      },
      {
        q: "Does the software issue ICV certificates?",
        a: "No. ICV certificates are issued by approved certification bodies under the MoIAT methodology. The software prepares and organises your data so certification is faster and your score is better understood.",
      },
      {
        q: "Can it calculate our ICV score in advance?",
        a: "Yes. The simulator estimates your score from current data and lets you model changes such as switching to ICV-certified suppliers or adjusting hiring plans. The official score is determined in your certification audit.",
      },
      {
        q: "Can it connect to our accounting system?",
        a: "Yes. We integrate with Tally, Zoho Books, SAP, Oracle, and Excel exports to import purchase and payroll data automatically.",
      },
      {
        q: "Why do supplier ICV certificates matter?",
        a: "Spend with UAE-based and ICV-certified suppliers contributes to your own score, so tracking which suppliers hold valid certificates, and their scores, is essential to improving it.",
      },
      {
        q: "Who needs ICV reporting software?",
        a: "Suppliers and contractors bidding for work with UAE government entities and major operators such as ADNOC, especially manufacturers and service companies with large supplier bases.",
      },
      {
        q: "How much does ICV reporting software cost?",
        a: "A focused ICV tracker with accounting integration and score simulation typically costs $6,000–12,000. Broader platforms combining ICV, procurement, and Emiratisation reporting are quoted after discovery.",
      },
      {
        q: "How do we start?",
        a: `${CONTACT_CTA} with your accounting system and supplier count. We reply within 24 hours and can show a working prototype on sample data.`,
      },
    ],
    related: ["oil-gas-software-uae", "oil-gas-software-saudi-arabia", "oil-gas-software-oman"],
    relatedLinks: [
      { name: "Tally & GST Automation", href: "/ai-automation/tally-gst-automation" },
      { name: "AI Document Processing", href: "/ai-automation/invoice-document-ai" },
      { name: "Oil & Gas Software", href: "/industries/oil-gas-software" },
      { name: "Custom Software Development", href: "/services/custom-software-development" },
    ],
  },
  // ------------------------------------------------------------------
  {
    slug: "oil-gas-software-outsourcing-india",
    name: "Outsource Oil & Gas Software to India",
    region: "Global",
    areaServed: ["US", "GB", "CA", "AU", "NO", "NL", "AE", "SA"],
    metaTitle: "Outsource Oil & Gas Software Development to India | Dedicated Team | Stacklyn",
    metaDescription:
      "Outsource oil and gas software development to an India-based engineering team — HSE, permit to work, field apps, SCADA dashboards, and operations platforms for companies in the US, UK, Canada, Australia, Norway, and the Gulf.",
    keywords:
      "outsource oil and gas software development India, oil and gas software development company India, offshore software development oil and gas, oil and gas software outsourcing, hire oil and gas software developers India, energy software development outsourcing, custom oilfield software development India, oil and gas app development company India, dedicated development team oil and gas, industrial software outsourcing India",
    eyebrow:
      "US · UK · Canada · Australia · Norway · Gulf · Dedicated Teams · Fixed-Price Projects",
    headline: "Outsource Oil & Gas Software Development to an Engineering Team in India",
    intro:
      "Stacklyn is an India-based engineering team that builds custom software for oil and gas and industrial companies worldwide — HSE and permit to work systems, field inspection apps, SCADA and production dashboards, and operations platforms. You get senior engineers who understand industrial workflows, at a fraction of local development costs.",
    context: {
      heading: "Why oil and gas companies outsource software to India",
      body: "Internal IT teams in energy companies are usually stretched across ERP, infrastructure, and security, leaving little capacity for the operational tools field teams actually ask for. Local development agencies are expensive and rarely understand permits, isolations, or production data. Outsourcing to an Indian team with industrial domain knowledge gives you engineers who can work from your procedures and regulatory requirements, with time zones that allow overnight progress for North America and strong overlap with Europe, the Gulf, and Australia.",
    },
    keyFacts: [
      {
        label: "Regulators we build for",
        value:
          "OSHA PSM and BSEE (US), HSE and NSTA (UK), Havtil (Norway), AER (Canada), NOPSEMA (Australia), plus Gulf operator requirements",
      },
      {
        label: "Time zones",
        value:
          "Overnight progress for the US and Canada; half-day overlap with the UK and Europe; strong overlap with the Gulf and Australia",
      },
      {
        label: "Engagement models",
        value: "Fixed-price projects, dedicated developers, or a full dedicated team",
      },
      {
        label: "Ownership",
        value:
          "You own the source code, data, and intellectual property, under NDA from the first conversation",
      },
      {
        label: "Rates",
        value: "Dedicated developers from $2,500–4,000 per month; hourly consulting from $65–95",
      },
    ],
    compliance: {
      heading: "Security and control for regulated industrial clients",
      points: [
        {
          title: "Your cloud, your data",
          desc: "We build and deploy inside your own cloud account or servers, so production data never has to leave your environment.",
        },
        {
          title: "NDA and IP assignment",
          desc: "Confidentiality from the first call, and full assignment of source code and intellectual property on delivery.",
        },
        {
          title: "Built to your regulator's requirements",
          desc: "Reporting formats, audit trails, and record retention configured from your documented regulatory and company requirements.",
        },
        {
          title: "Access control and audit trails",
          desc: "Role-based access, least-privilege credentials, and full change history for systems that hold safety-critical records.",
        },
      ],
    },
    solutions: [
      {
        title: "HSE & Permit to Work Systems",
        desc: "Electronic permits, isolations, incident management, audits, and safety KPIs built around your management system.",
      },
      {
        title: "Field Inspection & Maintenance Apps",
        desc: "Offline-capable mobile apps for inspections, maintenance rounds, and defect reporting with photos and signatures.",
      },
      {
        title: "SCADA & Production Dashboards",
        desc: "Data from SCADA, historians, and IoT sensors consolidated into live dashboards for operations and management.",
      },
      {
        title: "Crew, Competency & Rotation Tracking",
        desc: "Rotation schedules, certificate expiry alerts, and site access eligibility for onshore and offshore crews.",
      },
      {
        title: "Document Control & Engineering Portals",
        desc: "Controlled documents, transmittals, and vendor data with revision history and approvals.",
      },
      {
        title: "AI for Industrial Documents",
        desc: "AI that extracts data from inspection reports, invoices, and certificates, and assistants that answer questions from your procedures.",
      },
    ],
    delivery: [
      {
        title: "Start small",
        desc: "A paid discovery or pilot proves fit before any larger commitment.",
      },
      {
        title: "Weekly demos",
        desc: "Working software every week in a shared test environment, not status reports.",
      },
      {
        title: "Senior engineers",
        desc: "You work directly with the engineers building your system, not an account manager.",
      },
      {
        title: "Clear exit",
        desc: "Documented code and handover, so your team or another vendor can take over at any time.",
      },
    ],
    faqs: [
      {
        q: "Why outsource oil and gas software development to India?",
        a: "India offers experienced software engineers at significantly lower cost than the US, UK, Europe, or Australia, with time zones that allow overnight progress for North America and good overlap with Europe, the Gulf, and Australia. Choosing a team with industrial domain knowledge matters more than location alone.",
      },
      {
        q: "Does Stacklyn have oil and gas domain experience?",
        a: "We build software for industrial workflows such as permits to work, isolations, HSE incidents, inspections, crew rotation, and production dashboards, and we work from your procedures and regulatory requirements when designing each system.",
      },
      {
        q: "How do you protect our data and intellectual property?",
        a: "We sign an NDA before detailed discussions, build inside your own cloud account or servers where possible, apply role-based access and audit trails, and assign full ownership of source code and IP to you.",
      },
      {
        q: "Which engagement models do you offer?",
        a: "Fixed-price projects for well-defined scopes, dedicated developers for ongoing work, and dedicated teams for larger programmes. Most clients start with a small fixed-price pilot.",
      },
      {
        q: "How do you handle time zones with US and UK clients?",
        a: "For North American clients we deliver overnight and meet at the start or end of your day. For UK and European clients we overlap for several hours each working day. We agree on a fixed meeting schedule at kickoff.",
      },
      {
        q: "How much does it cost to outsource oil and gas software to India?",
        a: "Focused modules typically start from $6,000 as a pilot, and integrated platforms start with a 2-week paid discovery sprint ($1,000, credited in full to the build) before fixed-price phases. Dedicated developers cost $2,500–4,000 per month and hourly consulting is $65–95.",
      },
      {
        q: "Can you work with our existing systems?",
        a: "Yes. We integrate with SAP, Maximo, historians, SCADA exports, SharePoint, and other systems through their APIs or data exports.",
      },
      {
        q: "How do we start?",
        a: `${CONTACT_CTA} with the problem you want to solve. We reply within 24 hours and can arrange a call in your time zone.`,
      },
    ],
    related: [
      "oil-gas-software-uae",
      "oil-gas-software-saudi-arabia",
      "oil-gas-software-qatar",
      "oil-gas-software-oman",
    ],
    relatedLinks: [
      { name: "Oil & Gas Software", href: "/industries/oil-gas-software" },
      { name: "HSE & Compliance Software", href: "/industries/hse-compliance-software" },
      { name: "Manufacturing Software", href: "/industries/manufacturing-software" },
      { name: "AI Agent Development", href: "/ai-automation/ai-agent-development" },
      { name: "Hire Backend Developer", href: "/hire-backend-developer" },
    ],
  },
];
