// Central content file. Add new certifications or case studies here —
// the site's layout and components will pick them up automatically.

export const site = {
  name: "Gianni Pascual",
  title: "Remote Bookkeeper | QuickBooks Online ProAdvisor | US Tax Preparation Support",
  headline:
    "I help CPA and accounting firms keep the books clean and get returns prepared for review. Every skill on this site is backed by a full demo video you can watch, with the workpaper and masked returns to download.",
  email: "giannilycapascual@gmail.com",
  linkedin:
    "https://www.linkedin.com/in/giannilycapascual-bookkeeper-quickbooks-qbo-xero/",
  calendly: "https://calendly.com/giannilpascual",
  phone: "+63 956 973 0018",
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
      "Preparing returns for CPA review in ProConnect and Drake, and organizing the data behind them. Shown on video, not just listed.",
    items: [
      "Entering Form 1040, 1065, and 1120-S data for preparer review",
      "Excel workpapers, adjusting entries, and book-to-tax reconciliation",
      "K-1 flow-through to partner and shareholder 1040s",
      "Two-program tie-out and review notes for the client",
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
  // Optional "case file" flashcard shown on the card in place of the plain
  // placeholder. Fill these fields in for every new demo and the card builds itself.
  flash?: FlashCard;
};

export type FlashCard = {
  formNo: string; // big watermark, e.g. "1120-S"
  taxYear: string; // e.g. "2025"
  yearLabel?: string; // optional text beside the big number, replaces "Tax Year 2025"
  status: "live" | "soon";
  badge?: string; // optional text for the corner tag, replaces "Live" / "Coming soon"
  steps: { label: string; done: boolean }[]; // workflow strip
  proof?: { label: string; value: string; note?: string }; // headline figure; note defaults to "✓ ties in both"
  stats: string; // footer line, e.g. "7 videos · 7 downloads"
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
    flash: {
      formNo: "QBO",
      taxYear: "2025",
      yearLabel: "Bright Path Consulting LLC",
      status: "live",
      steps: [
        { label: "Setup", done: true },
        { label: "Reconcile", done: true },
        { label: "Reports", done: true },
      ],
      proof: { label: "Reconciliation difference", value: "$0.00", note: "✓ balanced" },
      stats: "3 videos · PDF case study",
    },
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
      "Two mock shareholder Form 1040s built from the Seabreeze K-1s in ProConnect and Drake, with Schedule E, Form 7203 basis, and the QBI deduction. Video walkthroughs and masked PDFs.",
    href: "/portfolio/form-1040",
    hasVideo: true,
    flash: {
      formNo: "1040",
      taxYear: "2025",
      status: "live",
      steps: [
        { label: "Workpaper", done: true },
        { label: "ProConnect", done: true },
        { label: "Drake", done: true },
      ],
      proof: { label: "AGI", value: "$60,181 · $94,122" },
      stats: "3 videos · 4 masked PDFs",
    },
  },
  {
    slug: "form-1040-itemized",
    title: "Form 1040: Itemized Deductions and Credits",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "A mock joint return in Drake Tax with Schedule A, a federal disaster casualty loss, noncash gifts on Form 8283, the child tax credit, and the adoption, education and energy credits. Masked PDF of the federal return.",
    href: "/portfolio/form-1040-itemized",
    flash: {
      formNo: "1040",
      taxYear: "2025",
      yearLabel: "Itemized deductions and credits",
      status: "live",
      badge: "Drake",
      steps: [
        { label: "Organizer", done: true },
        { label: "Schedule A", done: true },
        { label: "Credits", done: true },
        { label: "Drake", done: true },
      ],
      proof: { label: "Refund", value: "$23,360", note: "✓ reviewed" },
      stats: "1 masked return · 27 pages",
    },
  },
  {
    slug: "form-1040-roll-forward",
    title: "Form 1040 Roll-Forward Case",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "A mock repeat-client case: the 2024 return rolled forward into 2025 in ProConnect, with a capital loss carryover, head of household and the child tax credit. Masked PDFs and a one-page review sheet. Drake version coming.",
    href: "/portfolio/form-1040-roll-forward",
    flash: {
      formNo: "1040",
      taxYear: "2025",
      yearLabel: "Roll-forward 2024 to 2025",
      status: "live",
      badge: "ProConnect",
      steps: [
        { label: "2024 return", done: true },
        { label: "Roll forward", done: true },
        { label: "ProConnect", done: true },
        { label: "Drake", done: false },
      ],
      proof: { label: "Loss carryover to 2026", value: "$1,050", note: "✓ ties" },
      stats: "2 masked returns · review sheet",
    },
  },
  {
    slug: "form-1065",
    title: "Form 1065 Case Study",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "A mock partnership case: Excel workpaper and adjusting entries, a Form 1065 in ProConnect and Drake, tied out to two partner 1040s. 7 video walkthroughs plus downloads.",
    href: "/portfolio/form-1065",
    hasVideo: true,
    flash: {
      formNo: "1065",
      taxYear: "2025",
      status: "live",
      steps: [
        { label: "Workpaper", done: true },
        { label: "ProConnect", done: true },
        { label: "Drake", done: true },
      ],
      proof: { label: "Ordinary income", value: "$35,774" },
      stats: "7 videos · 7 downloads",
    },
  },
  {
    slug: "form-1120s",
    title: "Form 1120-S Case Study",
    group: "Tax Preparation",
    category: "US Tax Preparation Training",
    description:
      "A full mock S-corporation case: Excel workpaper, adjusting entries, and a Form 1120-S in both ProConnect and Drake, tied out to two shareholder returns. 7 video walkthroughs plus downloads.",
    href: "/portfolio/form-1120s",
    hasVideo: true,
    flash: {
      formNo: "1120-S",
      taxYear: "2025",
      status: "live",
      steps: [
        { label: "Workpaper", done: true },
        { label: "ProConnect", done: true },
        { label: "Drake", done: true },
      ],
      proof: { label: "Ordinary income", value: "$100,239" },
      stats: "7 videos · 7 downloads",
    },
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
// `certifications` once the Aug–Nov 2026 program certificate is issued.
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
      "Prepared mock individual and business returns (Forms 1040, 1065, 1120, and 1120-S) in CCH Axcess Tax, with supervision and review from senior tax preparers. Worked from mock source documents to organize tax information and produce supporting schedules and workpapers. All returns were for training, not for live clients. Earned the U.S. Tax Preparation – Internship Program Certificate.",
  },
  {
    status: "Completed",
    title: "7-Week U.S. Bookkeeping & QuickBooks Online Training",
    period: "June 2026 – July 2026 · Remote",
    detail:
      "Case-study-based QuickBooks Online training covering the whole bookkeeping cycle: company setup, Chart of Accounts, customer and vendor records, invoicing and billing, A/R and A/P monitoring, bank reconciliation, and financial reporting. Earned the U.S. Bookkeeping & QBO Training Program Certificate.",
  },
  {
    status: "Completed",
    title: "Advanced U.S. Tax Preparation Training",
    period: "August 2026 – November 2026 · Remote",
    detail:
      "Intensive practical training across individual and business taxation (Forms 1040, 1065, 1120, and 1120-S), using simulated taxpayer cases to build supporting schedules and tax workpapers. Strengthened knowledge of basis, depreciation, and federal and state tax concepts, with a focus on accuracy and documentation. Completed in November 2026; the certificate of completion has not been issued yet.",
  },
];

// Professional tax preparation software — featured on its own on the About page.
export const taxSoftware = [
  {
    name: "CCH Tax",
    detail:
      "Preparing mock individual and business returns during the internship, reviewed by senior tax preparers.",
  },
  {
    name: "Drake Tax",
    detail:
      "Preparing mock Forms 1040, 1065, and 1120-S through training and internship work.",
  },
  {
    name: "Intuit ProConnect Tax",
    detail:
      "Preparing mock Forms 1040, 1065, and 1120-S through training and internship work.",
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
      "Intuit ProConnect Tax, Drake Tax, and CCH Tax, developed through structured US tax preparation training and a hands-on internship, all on mock returns.",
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
  taxPrepDemos: { active: true }, // US tax preparation video demos — live (Seabreeze case)
  testimonials: { active: false },
  additionalCertifications: { active: false },
};


// ---------------------------------------------------------------------------
// Seabreeze Creative Studio LLC — connected mock tax case (fictional clients)
// One workpaper -> Form 1120-S -> two shareholder 1040s, in ProConnect and Drake.
// ---------------------------------------------------------------------------
export type SeabreezeVideo = {
  n: number;
  title: string;
  short: string;
  software: string;
  youtubeId: string;
  description: string;
  group: "workpaper" | "1120-S" | "1040" | "1065" | "overview";
};

export const seabreezeVideos: SeabreezeVideo[] = [
  {
    n: 1,
    title: "Workpaper and Adjusting Entries",
    short: "Workpaper",
    software: "Excel",
    youtubeId: "djDMqemop1g",
    group: "workpaper",
    description:
      "The Excel workpaper that feeds every return: trial balance, adjusting entries, 100% special depreciation, nondeductible meals, W-2 officer wages, and shareholder basis.",
  },
  {
    n: 2,
    title: "Form 1120-S in ProConnect",
    short: "1120-S · ProConnect",
    software: "Intuit ProConnect Tax",
    youtubeId: "AbCaqycOf7A",
    group: "1120-S",
    description:
      "Keying the workpaper amounts into ProConnect: income and deductions, Form 4562, Schedules K, L, M-1 and M-2, and the Schedule K-1s.",
  },
  {
    n: 3,
    title: "Ethan Mitchell 1040 in ProConnect",
    short: "1040 · Ethan · ProConnect",
    software: "Intuit ProConnect Tax",
    youtubeId: "YwAD7RR3O4k",
    group: "1040",
    description:
      "Ethan Mitchell (40% shareholder): K-1 to Schedule E, W-2 wages, Form 7203 basis, and the QBI deduction.",
  },
  {
    n: 4,
    title: "Madison Parker 1040 in ProConnect",
    short: "1040 · Madison · ProConnect",
    software: "Intuit ProConnect Tax",
    youtubeId: "UjghOcsQ7T4",
    group: "1040",
    description:
      "Madison Parker (60% shareholder): K-1 to Schedule E, Form 7203 basis including her capital contributions, and the QBI deduction.",
  },
  {
    n: 5,
    title: "Form 1120-S in Drake Tax",
    short: "1120-S · Drake",
    software: "Drake Tax",
    youtubeId: "tkRdC6Zw0HM",
    group: "1120-S",
    description:
      "The same Form 1120-S prepared in Drake from the same workpaper, so the results can be compared with ProConnect.",
  },
  {
    n: 6,
    title: "Shareholder 1040s in Drake Tax",
    short: "1040s · Drake",
    software: "Drake Tax",
    youtubeId: "QECzfIchvg4",
    group: "1040",
    description:
      "Ethan Mitchell's and Madison Parker's Form 1040s in Drake, flowing from the Form 1120-S Schedule K-1s.",
  },
  {
    n: 7,
    title: "Overview and Tie-Out",
    short: "Overview",
    software: "Workpaper, ProConnect and Drake",
    youtubeId: "KUMZt_e5Sak",
    group: "overview",
    description:
      "The big picture: how the workpaper, the Form 1120-S, the K-1s, and both shareholder returns tie out across ProConnect and Drake.",
  },
];

export type SeabreezeDoc = {
  label: string;
  detail: string;
  href: string;
  group: "workpaper" | "1120-S" | "1040" | "1065";
};

export const seabreezeDocs: SeabreezeDoc[] = [
  { label: "Excel Workpaper (PDF)", detail: "Trial balance, AJEs, book-to-tax, basis", href: "/documents/tax/Seabreeze_Workpaper.pdf", group: "workpaper" },
  { label: "Form 1120-S, ProConnect", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1120S_ProConnect_masked.pdf", group: "1120-S" },
  { label: "Form 1120-S, Drake", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1120S_Drake_masked.pdf", group: "1120-S" },
  { label: "Ethan Mitchell 1040, ProConnect", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1040_Mitchell_ProConnect_masked.pdf", group: "1040" },
  { label: "Madison Parker 1040, ProConnect", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1040_Parker_ProConnect_masked.pdf", group: "1040" },
  { label: "Ethan Mitchell 1040, Drake", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1040_Mitchell_Drake_masked.pdf", group: "1040" },
  { label: "Madison Parker 1040, Drake", detail: "Masked PDF", href: "/documents/tax/Seabreeze_1040_Parker_Drake_masked.pdf", group: "1040" },
];

// Tie-out: every figure below appears identically in ProConnect and Drake.
export const seabreezeTieOut = [
  { item: "Net income per books (QuickBooks P&L)", ref: "Workpaper, PL tab", value: "$104,763", match: "Workpaper" },
  { item: "Adjusted book income after AJEs", ref: "Workpaper, Book To Tax", value: "$98,023", match: "Workpaper" },
  { item: "Ordinary business income", ref: "1120-S line 22 / Sch K line 1", value: "$100,239", match: "ProConnect = Drake" },
  { item: "Income (loss) reconciliation", ref: "Sch K line 18 / M-1 line 8", value: "$99,553", match: "ProConnect = Drake" },
  { item: "Total assets, end of year", ref: "Schedule L", value: "$97,003", match: "ProConnect = Drake" },
  { item: "Retained earnings, end of year", ref: "Sch L line 24 / M-2", value: "$62,023", match: "ProConnect = Drake" },
  { item: "K-1 ordinary income, Madison Parker (60%)", ref: "K-1 box 1 to 1040 Sch E", value: "$60,143", match: "ProConnect = Drake" },
  { item: "K-1 ordinary income, Ethan Mitchell (40%)", ref: "K-1 box 1 to 1040 Sch E", value: "$40,096", match: "ProConnect = Drake" },
];

export const seabreezeReturns = [
  { name: "Madison Parker", role: "60% shareholder", agi: "$60,181", qbi: "$8,886", taxable: "$35,545", tax: "$4,025" },
  { name: "Ethan Mitchell", role: "40% shareholder, CEO", agi: "$94,122", qbi: "$8,019", taxable: "$70,353", tax: "$10,397" },
];


// ---------------------------------------------------------------------------
// Pacific Ridge Landscaping LLC — connected mock partnership case (fictional)
// One workpaper -> Form 1065 -> two partner 1040s, in ProConnect and Drake.
// ---------------------------------------------------------------------------
export const pacificRidgeVideos: SeabreezeVideo[] = [
  {
    n: 1,
    title: "From QuickBooks to the Form 1065 Workpaper",
    short: "Workpaper",
    software: "Excel",
    youtubeId: "Bxtiq3GNYco",
    group: "workpaper",
    description:
      "The Excel workpaper that feeds every return: engagement facts, open points, seven adjusting entries (payroll split, guaranteed payments, health insurance, member draws, a nondeductible penalty, a capitalized mower, and depreciation), and the K-1 allocation.",
  },
  {
    n: 2,
    title: "Form 1065 in ProConnect",
    short: "1065 · ProConnect",
    software: "Intuit ProConnect Tax",
    youtubeId: "NWtHi_Y1o7Q",
    group: "1065",
    description:
      "Entering the workpaper into ProConnect from page 1 to the K-1s: general information, Schedule B answers, Form 1125-A, deductions, Form 4562, Schedule K, Schedules L, M-1 and M-2.",
  },
  {
    n: 3,
    title: "Form 1065 in Drake and the Tie-Out",
    short: "1065 · Drake",
    software: "Drake Tax",
    youtubeId: "NjgA9b8M4z8",
    group: "1065",
    description:
      "The same Form 1065 prepared in Drake and compared line by line with ProConnect, including the three errors the comparison caught in my first print and how I corrected them.",
  },
  {
    n: 4,
    title: "Mateo Alvarez 1040 in ProConnect",
    short: "1040 · Mateo · ProConnect",
    software: "Intuit ProConnect Tax",
    youtubeId: "i9R9SIwM8lc",
    group: "1040",
    description:
      "Mateo Alvarez (60% partner): K-1 to Schedule E, self-employment tax, self-employed health insurance on Form 7206, and the QBI deduction on Form 8995.",
  },
  {
    n: 5,
    title: "Mateo Alvarez 1040 in Drake and the QBI Fix",
    short: "1040 · Mateo · Drake",
    software: "Drake Tax",
    youtubeId: "6_fb3azC37g",
    group: "1040",
    description:
      "The same 1040 in Drake. Every number matched ProConnect except the QBI deduction; I show the mismatch, the cause (half of the SE tax and the health insurance must be allocated to QBI pro rata), and the fix.",
  },
  {
    n: 6,
    title: "Hannah Brooks 1040 in ProConnect and Drake",
    short: "1040 · Hannah",
    software: "ProConnect and Drake",
    youtubeId: "M29I0vkbZ_I",
    group: "1040",
    description:
      "Hannah Brooks (40% partner) in both programs: K-1 to Schedule E, guaranteed payments and SE tax, the QBI deduction, and why she has no health insurance deduction.",
  },
  {
    n: 7,
    title: "Final Review and Tie-Out",
    short: "Overview",
    software: "Workpaper, ProConnect and Drake",
    youtubeId: "n_-hs0dtRCk",
    group: "overview",
    description:
      "The final review: the workpaper, the Form 1065, both K-1s, and both partner returns agree across ProConnect and Drake, plus the list of points I would send the client with the returns.",
  },
];

export const pacificRidgeDocs: SeabreezeDoc[] = [
  { label: "Excel Workpaper (PDF)", detail: "Engagement facts, AJEs, book-to-tax, K-1 allocation, basis", href: "/documents/tax/PacificRidge_Workpaper.pdf", group: "workpaper" },
  { label: "Form 1065, ProConnect", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1065_ProConnect_masked.pdf", group: "1065" },
  { label: "Form 1065, Drake", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1065_Drake_masked.pdf", group: "1065" },
  { label: "Mateo Alvarez 1040, ProConnect", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1040_Alvarez_ProConnect_masked.pdf", group: "1040" },
  { label: "Mateo Alvarez 1040, Drake", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1040_Alvarez_Drake_masked.pdf", group: "1040" },
  { label: "Hannah Brooks 1040, ProConnect", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1040_Brooks_ProConnect_masked.pdf", group: "1040" },
  { label: "Hannah Brooks 1040, Drake", detail: "Masked PDF", href: "/documents/tax/PacificRidge_1040_Brooks_Drake_masked.pdf", group: "1040" },
];

// Tie-out: every figure below agrees across the workpaper, ProConnect and Drake.
export const pacificRidgeTieOut = [
  { item: "Gross receipts / cost of goods sold", ref: "1065 line 1c / Form 1125-A", value: "$310,950 / $76,000", match: "Workpaper = ProConnect = Drake" },
  { item: "Guaranteed payments to partners", ref: "1065 line 10 / K-1 box 4", value: "$81,600", match: "Workpaper = ProConnect = Drake" },
  { item: "Ordinary business income", ref: "1065 line 23 / Sch K line 1", value: "$35,774", match: "Workpaper = ProConnect = Drake" },
  { item: "K-1 ordinary income, Mateo Alvarez (60%)", ref: "K-1 box 1 to 1040 Sch E", value: "$21,464", match: "Workpaper = ProConnect = Drake" },
  { item: "K-1 ordinary income, Hannah Brooks (40%)", ref: "K-1 box 1 to 1040 Sch E", value: "$14,310", match: "Workpaper = ProConnect = Drake" },
  { item: "Net earnings from self-employment (Mateo / Hannah)", ref: "K-1 box 14 A", value: "$79,064 / $38,310", match: "Workpaper = ProConnect = Drake" },
  { item: "Book income per Schedule M-1", ref: "Sch M-1 line 1", value: "$33,589", match: "Workpaper = ProConnect = Drake" },
  { item: "Total assets, end of year", ref: "Schedule L", value: "$61,479", match: "Workpaper = ProConnect = Drake" },
  { item: "Ending capital, tax basis (Mateo / Hannah)", ref: "K-1 item L", value: "$36,887 / $24,592", match: "Workpaper = ProConnect = Drake" },
];

export const pacificRidgeReturns = [
  { name: "Mateo Alvarez", role: "60% partner, full time", agi: "$63,929", qbi: "$3,468", taxable: "$44,711", tax: "$16,300" },
  { name: "Hannah Brooks", role: "40% partner, part time", agi: "$35,637", qbi: "$2,660", taxable: "$17,227", tax: "$7,242" },
];


// ---------------------------------------------------------------------------
// Home-page positioning: what firms can see, what I can take on, how I work.
// ---------------------------------------------------------------------------
export type StackItem = { name: string; note: string; status: "demo" | "experience" | "next" };

export const softwareStack: StackItem[] = [
  { name: "QuickBooks Online", note: "ProAdvisor · 3 demo videos", status: "demo" },
  { name: "Intuit ProConnect Tax", note: "1120-S, 1065, 1040 returns · video and masked PDFs", status: "demo" },
  { name: "Drake Tax", note: "1120-S, 1065, 1040 returns · video and masked PDFs", status: "demo" },
  { name: "Excel workpapers", note: "AJEs, book-to-tax, basis, tie-outs", status: "demo" },
  { name: "CCH Axcess Tax", note: "Internship training on mock returns · not on video", status: "experience" },
  { name: "Dynamics 365 Business Central", note: "Prior corporate role", status: "experience" },
  { name: "Xero", note: "Advisor certified · demos coming", status: "next" },
];

export type Showcase = {
  title: string;
  kicker: string;
  summary: string;
  proves: string[];
  href: string;
  cta: string;
  stat: string;
};

export const showcases: Showcase[] = [
  {
    kicker: "S corporation",
    title: "Form 1120-S to two shareholder 1040s",
    summary:
      "Seabreeze Creative Studio LLC, a mock case: workpaper, adjusting entries, the 1120-S in ProConnect and Drake, then both shareholders' returns.",
    proves: [
      "Depreciation, nondeductible meals, W-2 officer wages",
      "Shareholder basis and Form 7203",
      "Same numbers in two programs",
    ],
    href: "/portfolio/form-1120s",
    cta: "Watch the 7 videos",
    stat: "7 videos · 7 downloads",
  },
  {
    kicker: "Partnership",
    title: "Form 1065 to two partner 1040s",
    summary:
      "Pacific Ridge Landscaping LLC, a mock case: fixing the books first, then the 1065 in both programs and each partner's 1040, tied out line by line.",
    proves: [
      "Guaranteed payments and partner vs. employee payroll",
      "Self-employed health insurance, SE tax, and QBI at the partner level",
      "Errors found by comparing two programs, then corrected",
    ],
    href: "/portfolio/form-1065",
    cta: "Watch the 7 videos",
    stat: "7 videos · 7 downloads",
  },
  {
    kicker: "Individual returns",
    title: "Two Form 1040 cases beyond the K-1s",
    summary:
      "A mock repeat client rolled forward from 2024 to 2025 in ProConnect, and a mock joint return in Drake with itemized deductions and a stack of credits.",
    proves: [
      "Roll-forward checks and a capital loss carryover that ties across years",
      "Schedule A, Form 8283, the SALT cap, and a casualty loss that floors to zero",
      "Child, adoption, education and energy credits",
    ],
    href: "/portfolio/form-1040-itemized",
    cta: "See the itemized return",
    stat: "2 cases · 3 masked returns · review sheet",
  },
  {
    kicker: "Bookkeeping",
    title: "QuickBooks Online, start to finish",
    summary:
      "Company setup, invoicing and bills, A/R and A/P, bank reconciliation, month-end close, and financial statements.",
    proves: [
      "Clean Chart of Accounts and workflow",
      "Reconciliation and month-end close",
      "Reports a firm can review",
    ],
    href: "/portfolio#bookkeeping",
    cta: "See the bookkeeping cases",
    stat: "3 videos · A/R and A/P cases",
  },
];

export const offerings = [
  {
    title: "For bookkeeping clients",
    items: [
      "Catch-up and clean-up of QuickBooks Online files",
      "Monthly bank and credit card reconciliation",
      "A/R and A/P: invoicing, bills, aging follow-up",
      "Month-end close and report packages for review",
    ],
  },
  {
    title: "For tax season",
    items: [
      "Organizing client documents and building the workpaper",
      "Entering 1040, 1065, and 1120-S returns in ProConnect or Drake",
      "K-1 and basis schedules, depreciation, M-1 and Schedule L",
      "Tie-out and a short list of open points for the preparer",
    ],
  },
];

export const howIWork = [
  { n: "01", title: "Intake", text: "Collect source documents and the prior-year return, and list the open questions before touching a number." },
  { n: "02", title: "Workpaper", text: "Book the adjusting entries and reconcile books to tax in Excel, so every figure has a trail." },
  { n: "03", title: "Prepare", text: "Enter the return in your software and carry K-1 data through to each owner's 1040." },
  { n: "04", title: "Tie out", text: "Compare the return to the workpaper, fix differences, and hand over review notes for the CPA." },
];

// Form 1040 roll-forward case (fictional taxpayer, ProConnect; Drake to follow).
export const rollForwardDocs: SeabreezeDoc[] = [
  { label: "2025 Form 1040, ProConnect", detail: "Masked PDF", href: "/documents/tax/Farrow_2025_Tax_Return_ProConnect_masked.pdf", group: "1040" },
  { label: "2024 Form 1040, ProConnect", detail: "Masked PDF (corrected)", href: "/documents/tax/Farrow_2024_Tax_Return_ProConnect_masked.pdf", group: "1040" },
  { label: "Roll-Forward Review Sheet", detail: "One page, PDF", href: "/documents/tax/Farrow_Roll_Forward_Review_Sheet.pdf", group: "1040" },
  { label: "Roll-Forward Review Sheet", detail: "Excel workbook", href: "/documents/tax/Farrow_Roll_Forward_Review_Sheet.xlsx", group: "1040" },
];

export const rollForwardResults = [
  { item: "Wages (W-2 box 1)", y24: "$62,750", y25: "$66,200" },
  { item: "Adjusted gross income", y24: "$59,990", y25: "$63,510" },
  { item: "Standard deduction (head of household)", y24: "$21,900", y25: "$23,625" },
  { item: "Taxable income", y24: "$38,090", y25: "$39,885" },
  { item: "Child tax credit", y24: "$2,000", y25: "$2,200" },
  { item: "Total tax", y24: "$2,238", y25: "$2,245" },
  { item: "Refund", y24: "$3,062", y25: "$3,355" },
];

// Form 1040 with itemized deductions and credits (fictional taxpayers, Drake).
export const itemizedDocs: SeabreezeDoc[] = [
  { label: "2025 Form 1040, Drake (federal)", detail: "Masked PDF, 27 pages", href: "/documents/tax/Hollingsworth_1040_Drake_masked.pdf", group: "1040" },
];

export const itemizedScheduleA = [
  { item: "Medical and dental, after the 7.5% of AGI floor", amount: "$2,443" },
  { item: "State and local taxes (under the $40,000 cap)", amount: "$21,550" },
  { item: "Home mortgage interest", amount: "$10,900" },
  { item: "Investment interest", amount: "$1,480" },
  { item: "Gifts to charity ($5,200 cash, $2,040 noncash)", amount: "$7,240" },
  { item: "Flood casualty loss (after the $100 and 10% of AGI floors)", amount: "$0" },
  { item: "Gambling losses (limited to winnings)", amount: "$2,400" },
  { item: "Total itemized deductions", amount: "$46,013" },
];

export const itemizedResults = [
  { item: "Adjusted gross income", amount: "$156,760" },
  { item: "Itemized deductions (Schedule A)", amount: "$46,013" },
  { item: "Car loan interest deduction (Schedule 1-A)", amount: "$1,310" },
  { item: "Taxable income", amount: "$109,437" },
  { item: "Tax before credits", amount: "$13,719" },
  { item: "Total tax after nonrefundable credits", amount: "$0" },
  { item: "Refundable credits (child, education, adoption)", amount: "$9,400" },
  { item: "Federal income tax withheld", amount: "$13,960" },
  { item: "Refund", amount: "$23,360" },
  { item: "Credit carryforwards to 2026 (adoption and energy)", amount: "$13,485" },
];
