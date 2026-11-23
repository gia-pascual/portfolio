// Central content file. Add new certifications or case studies here —
// the site's layout and components will pick them up automatically.

export const site = {
  name: "Gianni Pascual",
  title: "Virtual Bookkeeper | QuickBooks Online ProAdvisor | US Tax Support Specialist",
  headline:
    "Helping accounting firms and businesses maintain organized financial records while supporting US bookkeeping and tax preparation workflows.",
  email: "giannilycapascual@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/giannilycapascual-bookkeeper-quickbooks-qbo-xero/",
  calendly: "https://calendly.com/giannilpascual",
  location: "Pampanga, Philippines · Remote, U.S. hours (EST/CST)",
 resumeHref: "/resume/Gianni_Pascual_Bookkeeper_Tax_Preparer.pdf",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  code: string;
  title: string;
  summary: string;
  items: string[];
};

export const services: Service[] = [
  {
    code: "01",
    title: "Bookkeeping Support",
    summary:
      "Keeping day-to-day financial records organized, accurate, and ready for review.",
    items: [
      "Transaction organization",
      "Financial record maintenance",
      "Reconciliation support",
      "General bookkeeping assistance",
    ],
  },
  {
    code: "02",
    title: "QuickBooks Online Support",
    summary:
      "Setting up and maintaining QBO so your books stay structured from day one.",
    items: [
      "Company setup",
      "Chart of Accounts",
      "Products & Services",
      "Customer records",
      "Workflow organization",
    ],
  },
  {
    code: "03",
    title: "Accounts Receivable Support",
    summary: "Keeping invoices, billing, and customer balances up to date.",
    items: ["Invoice creation", "Payment application", "A/R aging monitoring"],
  },
  {
    code: "04",
    title: "Accounts Payable Support",
    summary: "Keeping vendor bills, payments, and balances organized and on time.",
    items: ["Vendor setup", "Bill & expense recording", "A/P aging monitoring"],
  },
  {
    code: "05",
    title: "Financial Reporting Support",
    summary:
      "Supporting the preparation and organization of clear, dependable reports.",
    items: [
      "Support preparing financial reports",
      "Financial organization",
      "Documentation support",
    ],
  },
  {
    code: "06",
    title: "US Tax Support",
    summary:
      "Supporting tax preparation workflows under professional guidance — organizing the data so preparation runs smoothly.",
    items: [
      "Support for tax preparation workflows",
      "Tax data organization",
      "Preparation support for Form 1040, 1065, and 1120-S",
    ],
  },
];

export type VideoDemo = {
  title: string;
  youtubeId: string;
};

// Video demos embedded on the QuickBooks Online case study page.
export const qboVideoDemos: VideoDemo[] = [
  {
    title: "QuickBooks Online Bookkeeping Walkthrough",
    youtubeId: "Op9MaROw-dM",
  },
  {
    title: "Month-End Close & Bank Reconciliation",
    youtubeId: "vv5mK8fT4wI",
  },
  {
    title: "From Transaction to Financial Statements",
    youtubeId: "Kp6CkHmi6dI",
  },
];

export type PortfolioGroup = "Bookkeeping" | "Tax Preparation";

export type PortfolioItem = {
  slug: string;
  title: string;
  group: PortfolioGroup;
  category: string;
  description: string;
  // Leave `image` unset for items that don't have a real screenshot or
  // document yet — the card renders a clean branded placeholder instead of
  // borrowing an unrelated certificate photo.
  image?: string;
  imageFit?: "cover" | "contain";
  href: string;
  documentHref?: string;
  hasVideo?: boolean;
};

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "quickbooks-setup",
    title: "QuickBooks Online Company Setup",
    group: "Bookkeeping",
    category: "Bookkeeping Case Study",
    description:
      "A full bookkeeping cycle for a sample consulting company — company setup, Chart of Accounts, invoicing, reconciliation, and monthly reports.",
    image: "/images/qbo-case-study-cover.jpg",
    imageFit: "contain",
    href: "/portfolio/quickbooks-setup",
    documentHref: "/documents/QBO_Bookkeeping_Case_Study.pdf",
    hasVideo: true,
  },
  {
    slug: "accounts-receivable",
    title: "Accounts Receivable Management",
    group: "Bookkeeping",
    category: "Bookkeeping Case Study",
    description:
      "The full customer billing cycle — customer setup, invoice creation, payment application, and A/R aging monitoring through financial review.",
    image: "/images/ar-case-study-cover.jpg",
    imageFit: "contain",
    href: "/portfolio/accounts-receivable",
    documentHref: "/documents/Accounts_Receivable_Case_Study.pdf",
  },
  {
    slug: "accounts-payable",
    title: "Accounts Payable Management",
    group: "Bookkeeping",
    category: "Bookkeeping Case Study",
    description:
      "The full vendor bill cycle — vendor setup, bill and expense recording, vendor payments, and A/P aging monitoring through financial review.",
    image: "/images/ap-case-study-cover.jpg",
    imageFit: "contain",
    href: "/portfolio/accounts-payable",
    documentHref: "/documents/Accounts_Payable_Case_Study.pdf",
  },
  {
    slug: "form-1040",
    title: "Form 1040 Case Study",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "Mock individual tax return prepared during training, applying IRS rules and best practices under professional guidance.",
    href: "/portfolio/form-1040",
  },
  {
    slug: "form-1065",
    title: "Form 1065 Case Study",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "Mock partnership return prepared as part of the US Business Tax Preparation training curriculum.",
    href: "/portfolio/form-1065",
  },
  {
    slug: "form-1120s",
    title: "Form 1120-S Case Study",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "Mock S-corporation return prepared as part of the US Business Tax Preparation training curriculum.",
    href: "/portfolio/form-1120s",
  },
];

export type Certification = {
  title: string;
  organization: string;
  year: string;
  image: string;
  documentHref: string;
  featured?: boolean;
};

// Software and workflow certifications — directly tied to the services offered.
export const certifications: Certification[] = [
  {
    title: "QuickBooks Online ProAdvisor — Level 1",
    organization: "Intuit QuickBooks",
    year: "2026",
    image: "/certificates/qbo-proadvisor-level1.jpg",
    documentHref: "/documents/QBO_ProAdvisor_Level1_Certificate.pdf",
    featured: true,
  },
  {
    title: "7-Week U.S. Bookkeeping & QuickBooks Online Training Program",
    organization: "Borderless Accountants Academy",
    year: "2026",
    image: "/certificates/bookkeeping-qbo-training.jpg",
    documentHref: "/documents/Bookkeeping_QBO_Training_Certificate.pdf",
  },
  {
    title: "US Tax Preparation — Internship Program",
    organization: "Borderless Accountants Academy",
    year: "2026",
    image: "/certificates/tax-prep-internship.jpg",
    documentHref: "/documents/Tax_Prep_Internship_Certificate.pdf",
  },
  {
    title: "US Form 1040 Tax Preparation: Individual Tax Return Training",
    organization: "Borderless Accountants Community",
    year: "2026",
    image: "/certificates/form-1040-training.jpg",
    documentHref: "/documents/Form_1040_Training_Certificate.pdf",
  },
  {
    title: "Xero Advisor Certified",
    organization: "Xero",
    year: "2025",
    image: "/certificates/xero-advisor.jpg",
    documentHref: "/documents/Xero_Advisor_Certificate.pdf",
  },
];

// Government and professional credentials — shown separately from the
// software certifications above since they represent a different kind of
// qualification (civil service eligibility, national vocational certificate).
export const professionalCredentials: Certification[] = [
  {
    title: "Civil Service Eligibility — Career Service Professional",
    organization: "Civil Service Commission, Republic of the Philippines",
    year: "2023",
    image: "/certificates/civil-service-exam.jpg",
    documentHref: "/certificates/civil-service-exam.jpg",
  },
  {
    title: "National Certificate III in Bookkeeping",
    organization: "TESDA, Republic of the Philippines",
    year: "2022",
    image: "/certificates/tesda-nc3-bookkeeping.jpg",
    documentHref: "/certificates/tesda-nc3-bookkeeping.jpg",
  },
];

export type TimelineEntry = {
  status: "Completed" | "In Progress";
  title: string;
  period: string;
  detail: string;
};

// Listed in order of start date. Update `status` and add the certificate to
// `certifications` once the Aug–Nov 2026 program certificate is received.
export const internshipTimeline: TimelineEntry[] = [
  {
    status: "Completed",
    title: "Formal U.S. Tax Preparation Training",
    period: "July 2025 – December 2025 · Remote",
    detail:
      "Instructor-led live sessions paired with hands-on practice. Worked through mock individual and business returns (Forms 1040, 1065, 1120, and 1120-S) built on fictional taxpayer data, reviewing source documents, organizing tax information, and building supporting schedules and workpapers. Gained working familiarity with Intuit ProConnect Tax and Drake Tax.",
  },
  {
    status: "Completed",
    title: "U.S. Tax Preparation Internship",
    period: "January 2026 – July 2026 · Remote",
    detail:
      "Prepared individual and business returns (Forms 1040, 1065, 1120, and 1120-S) with supervision and review from senior tax preparers, 27 federal returns in all (12 Form 1040, 9 Form 1120-S, 6 Form 1065). Worked from client source documents to organize tax information and produce supporting schedules and workpapers, using CCH Axcess Tax for client returns. Earned the U.S. Tax Preparation – Internship Program Certificate.",
  },
  {
    status: "Completed",
    title: "7-Week U.S. Bookkeeping & QuickBooks Online Training",
    period: "June 2026 – July 2026 · Remote",
    detail:
      "Case-study-based QuickBooks Online training covering the whole bookkeeping cycle: company setup, Chart of Accounts, customer and vendor records, invoicing and billing, A/R and A/P monitoring, bank reconciliation, and financial reporting. Earned the U.S. Bookkeeping & QBO Training Program Certificate.",
  },
  {
    status: "In Progress",
    title: "Advanced U.S. Tax Preparation Training",
    period: "August 2026 – November 2026 · Remote",
    detail:
      "Intensive practical training across individual and business taxation (Forms 1040, 1065, 1120, and 1120-S), using simulated taxpayer cases to build supporting schedules and tax workpapers. Deepening knowledge of basis, depreciation, and federal and state tax concepts, with a focus on accuracy and documentation. Certificate to follow on completion.",
  },
];

// Professional tax preparation software — featured on its own on the About page.
export const taxSoftware = [
  {
    name: "CCH Tax",
    detail:
      "Assisting with individual and business return preparation under professional guidance.",
  },
  {
    name: "Drake Tax",
    detail:
      "Preparing Forms 1040, 1065, and 1120-S through training and internship work.",
  },
  {
    name: "Intuit ProConnect Tax",
    detail:
      "Preparing Forms 1040, 1065, and 1120-S through training and internship work.",
  },
];

export const technicalSkills = [
  {
    category: "Accounting Software",
    items: [
      "QuickBooks Online",
      "Xero",
      "Microsoft Dynamics 365 Business Central",
      "Rent Manager",
    ],
  },
  {
    category: "Productivity",
    items: ["Microsoft Excel", "Google Workspace"],
  },
  {
    category: "Communication",
    items: ["Slack", "Zoom", "Google Meet", "Loom"],
  },
  {
    category: "Project Management",
    items: ["Asana", "Monday.com"],
  },
];

export const faqs = [
  {
    question: "What services do you provide?",
    answer:
      "I provide bookkeeping support, QuickBooks Online setup and maintenance, accounts receivable and accounts payable support, financial reporting support, and US tax preparation support for Forms 1040, 1065, and 1120-S — all performed as support work under appropriate professional guidance.",
  },
  {
    question: "What accounting software do you use?",
    answer:
      "QuickBooks Online and Xero for day-to-day bookkeeping, and Microsoft Dynamics 365 Business Central from prior corporate accounting experience.",
  },
  {
    question: "What tax software do you use?",
    answer:
      "Intuit ProConnect Tax, Drake Tax, and CCH Tax, developed through structured US tax preparation training and hands-on internship experience.",
  },
  {
    question: "Do you work US business hours?",
    answer:
      "Yes. I'm available full-time and flexible across US Eastern and Central time zones.",
  },
  {
    question: "How do I schedule a consultation?",
    answer:
      "Use the Book a Call button anywhere on the site to find a time that works, or send a message through the contact form.",
  },
  {
    question: "Can you assist CPA firms remotely?",
    answer:
      "Yes. I work fully remote with reliable fiber internet, a backup mobile hotspot, dual monitors, and a dedicated home office set up for consistent, US-hours availability.",
  },
];

// Sections that exist in the codebase but are intentionally not linked from
// navigation yet. Flip `active` to true once content is ready — no layout
// changes required.
export const futureSections = {
  introVideo: { active: false },
  taxPrepDemos: { active: false }, // US tax preparation video demos — coming soon
  testimonials: { active: false },
  additionalCertifications: { active: false },
};
