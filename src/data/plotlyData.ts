export interface ScrollWorldChapter {
  id: string;
  step: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  accent: string;
  tags: string[];
  metricLabel: string;
  metricValue: string;
  statusChip: {
    label: "Paid" | "Awaiting" | "Returned" | "Booked";
    detail: string;
  };
  /** Optional scrub-engine video clip path when generated via Monid/Higgsfield */
  clip?: string;
}

export const SCROLL_WORLD_CHAPTERS: ScrollWorldChapter[] = [
  {
    id: "setup",
    step: "01",
    label: "Projects & Plots",
    eyebrow: "DEFINITION · PLOT MANAGEMENT",
    title: "Define projects, blocks, and plots in one master list.",
    body: "Set up Homes or City schemes, add blocks, and record every plot with its plot number and size. A plot is either booked or available—preventing duplicate bookings across your office.",
    image: "/images/scene-hero.jpg",
    accent: "#1B7C63",
    tags: ["Multi-project setup", "Unique plot numbers", "Booked vs Available"],
    metricLabel: "MASTER INVENTORY",
    metricValue: "Projects · Blocks · Plots",
    statusChip: {
      label: "Booked",
      detail: "Plot 14, Block C · 10 Marla",
    },
  },
  {
    id: "booking",
    step: "02",
    label: "Bookings & Installments",
    eyebrow: "CUSTOMERS · BOOKINGS · VOUCHERS",
    title: "Register buyers, book plots, and manage installments.",
    body: "Enter total price, discount, advance, and payment method. Add monthly installments and extra charges as agreed with the customer—each entry generates a printable voucher with a unique consumer number.",
    image: "/images/scene-booking.jpg",
    accent: "#F2A93B",
    tags: ["Month-by-month installments", "Extra charges", "Auto vouchers"],
    metricLabel: "CUSTOMER LEDGER",
    metricValue: "Advance · Installments · Charges",
    statusChip: {
      label: "Awaiting",
      detail: "Voucher issued · Payment tracking",
    },
  },
  {
    id: "operations",
    step: "03",
    label: "Operations & Treasury",
    eyebrow: "REFUNDS · STAFF · EXPENSES · LOANS",
    title: "Run refunds, commissions, salaries, and expenses together.",
    body: "Handle booking cancellations with one-step plot release, track CNIC-unique dealer commissions, pay employee salaries, attach receipt photos to petty cash, and manage society loans and land investments.",
    image: "/images/scene-bank.jpg",
    accent: "#1B7C63",
    tags: ["Refunds & plot release", "Commissions & payroll", "Petty cash, loans & land"],
    metricLabel: "SOCIETY OPERATIONS",
    metricValue: "All Modules Connected",
    statusChip: {
      label: "Paid",
      detail: "Cash flow & operations synced",
    },
  },
  {
    id: "portal",
    step: "04",
    label: "Reports & Portal",
    eyebrow: "MANAGEMENT REPORTS · CUSTOMER PORTAL",
    title: "Ready reports for management. Self-service for buyers.",
    body: "Generate customer statements, booking, inventory, collection, refund, commission, and cash flow reports. Customers log in with their registered phone number to view their own plots, installments, charges, and statements.",
    image: "/images/scene-portal.jpg",
    accent: "#F2A93B",
    tags: ["14 management reports", "Printable PDFs", "Customer phone login"],
    metricLabel: "REPORTING & PORTAL",
    metricValue: "14 Management Reports",
    statusChip: {
      label: "Paid",
      detail: "Statements & portal active",
    },
  },
];

export const CORE_MODULES = [
  {
    code: "01",
    name: "Plot & Project Management",
    category: "Setup & Inventory",
    summary: "Define multiple projects (Homes, City), blocks, plot sizes, charge types, and payment methods in one master plot list.",
    rule: "Project, block, and plot numbers stay unique.",
  },
  {
    code: "02",
    name: "Customer Management",
    category: "Buyers",
    summary: "Register customers with CNIC and contact details, edit records, and automatically create their phone-login portal account.",
    rule: "One central buyer record across all plots.",
  },
  {
    code: "03",
    name: "Booking & Installment Management",
    category: "Sales & Collection",
    summary: "Record price, discount, advance, monthly installments, and extra charges with printable vouchers and optional bank payment collection.",
    rule: "Auto-completes when remaining balance hits zero.",
  },
  {
    code: "04",
    name: "Refund & Cancellation Management",
    category: "Cancellations",
    summary: "Calculate confirmed payments, record deductions, mark entries Returned, release the plot to stock, and pay refunds in parts.",
    rule: "A booking can be refunded only once.",
  },
  {
    code: "05",
    name: "Dealer Commission Management",
    category: "Dealers",
    summary: "Track commissions by dealer, project, block, and plot. Dealers are matched or created automatically by CNIC.",
    rule: "CNIC uniqueness prevents duplicate dealers.",
  },
  {
    code: "06",
    name: "Employee & Salary Management",
    category: "Staff & Payroll",
    summary: "Maintain employee records, log dated salary revisions, and record monthly salary payments with payment methods.",
    rule: "Filter salary statements by employee and date.",
  },
  {
    code: "07",
    name: "Expenses & Petty Cash",
    category: "Expenses",
    summary: "Record everyday office and project expenses by type and date, with receipt photos attached directly to entries.",
    rule: "Printable petty cash PDF includes receipt images.",
  },
  {
    code: "08",
    name: "Loan Management",
    category: "Treasury",
    summary: "Track loans taken by the society by borrower phone number, record repayments, and update loan status automatically.",
    rule: "Borrowers are identified by unique phone number.",
  },
  {
    code: "09",
    name: "Investment Management",
    category: "Land Purchases",
    summary: "Record land or plot purchases from sellers with token amount, seller details, two witnesses, and seller installments.",
    rule: "Same plot number cannot repeat in one project.",
  },
  {
    code: "10",
    name: "Reports & Analytics",
    category: "Management",
    summary: "Produce screen reports and printable PDFs across customer statements, bookings, inventory, collections, refunds, and cash flow.",
    rule: "14 management reports across all modules.",
  },
  {
    code: "11",
    name: "Customer Portal",
    category: "Buyer Self-Service",
    summary: "Separate buyer login using registered phone number to view plots, installments, charges, receipts, and plot statements.",
    rule: "Buyers see only their own records.",
  },
  {
    code: "12",
    name: "User Roles & Permissions",
    category: "Access Control",
    summary: "Create custom staff roles with screen- and action-level permissions, activate or deactivate users, and isolate society data.",
    rule: "Every staff member sees only what their role allows.",
  },
];

export const REPORT_CATALOG = [
  { name: "Customer / Plot Statement", output: "PDF + Screen", scope: "Full booking, advance, installments, charges, and remaining balance." },
  { name: "Monthly Installments", output: "PDF + Screen", scope: "Installments due versus confirmed collections for each month." },
  { name: "Booking Register", output: "PDF + Screen", scope: "Bookings in a period with plot price, advance, and remaining balance." },
  { name: "Sales & Collections: Collection", output: "Screen", scope: "Money collected in a date range by project, block, and plot-wise detail." },
  { name: "Plot Payment Status", output: "PDF + Screen", scope: "Payment progress across every sold plot file in a scheme." },
  { name: "Plot Inventory (Size-Wise)", output: "PDF + Screen", scope: "Sold and available plots grouped by Marla or Kanal size." },
  { name: "Transaction Report", output: "PDF + Screen", scope: "Bank transactions matched with vouchers: received vs awaiting." },
  { name: "Society Cash Flow", output: "PDF + Screen", scope: "Business-wide incoming collections against outgoing money." },
  { name: "Refund Report", output: "PDF + Screen", scope: "Confirmed payments, deductions, net refund, and payout installments." },
  { name: "Commission Report", output: "PDF + Screen", scope: "Commissions grouped by dealer CNIC, project, block, and month." },
  { name: "Employee Report", output: "PDF + Screen", scope: "Salary statement for selected employees by status and date range." },
  { name: "Petty Cash Report", output: "PDF + Photos", scope: "Project expenses grouped by category with attached receipt images." },
  { name: "Loan Reports", output: "PDF + Screen", scope: "Borrower lookup statement and overview of all society loans." },
  { name: "Investment Report", output: "PDF + Screen", scope: "Land and plot purchases from sellers and their installments." },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Set up projects, blocks & plots",
    description: "Create your housing projects, blocks, and plots with plot numbers and sizes, and set up staff roles and permissions.",
    meta: "Setup · Access Control",
  },
  {
    step: "02",
    title: "Register customers & book plots",
    description: "Register buyers, book plots with price, discount, and advance, and automatically mark the plot as booked with a printable voucher.",
    meta: "Booking · Customer Records",
  },
  {
    step: "03",
    title: "Manage installments, charges & operations",
    description: "Add monthly installments and extra charges (with optional bank confirmation), plus dealer commissions, staff salaries, petty cash, loans, and investments.",
    meta: "Installments · Operations",
  },
  {
    step: "04",
    title: "Generate reports, portal access & refunds",
    description: "Run 14 screen and PDF reports, give buyers self-service Customer Portal access, and handle cancellations or refunds cleanly in one step.",
    meta: "Reports · Customer Portal",
  },
];

export const FAQS = [
  {
    question: "How does Plotly prevent double-booking and fake payment claims?",
    answer:
      "Every plot number is locked as unique inside its block and marks as Booked immediately upon sale. Payments are counted as Paid only after bank confirmation via the voucher consumer number; unconfirmed vouchers stay clearly labeled Awaiting so collection totals are never overstated.",
  },
  {
    question: "Can one Plotly installation manage multiple housing schemes?",
    answer:
      "Yes. Projects, blocks, plot sizes, charge types (Development Charges, Transfer Fee, Possession Charges), and expense types are all configurable. One housing developer can run a Homes scheme, a City scheme, and commercial blocks in one isolated workspace.",
  },
  {
    question: "How do plot buyers check their installments without calling the office?",
    answer:
      "When you register a buyer, Plotly creates their Customer Portal login tied to their registered phone number. Buyers sign in to view their own plots, due installments, extra charges, and print official vouchers or full plot statements as PDFs.",
  },
  {
    question: "What happens when a customer cancels a booking and requests a refund?",
    answer:
      "From the booking screen, the admin records any deduction and reason in one step. Plotly calculates confirmed money paid, marks the booking and its installments as Returned without erasing historical collection reports, releases the plot back to available inventory, and tracks refund payouts in parts.",
  },
  {
    question: "Does Plotly track dealer commissions, staff salaries, and petty cash too?",
    answer:
      "Yes. Dealers are deduplicated by CNIC, staff salaries support dated pay revisions, and petty cash entries attach receipt photos that appear directly in printable PDFs—alongside society loans and land purchase investments in one Cash Flow report.",
  },
  {
    question: "Is bank integration mandatory for smaller societies?",
    answer:
      "No. Bank collection can be switched on or off per housing society. Societies that start with manual bank deposits or cash counters can issue Plotly receipts and turn on direct bank voucher lookup whenever ready.",
  },
];

export const TARGET_AUDIENCES = [
  {
    title: "Housing Society Owners",
    summary: "See bookings, collections, pending balances, commissions, payroll, petty cash, loans, and cash flow in one centralized platform.",
    scope: "Full society visibility & cash flow",
  },
  {
    title: "Housing Society Administrators",
    summary: "Set up projects, blocks, and plots, manage customer bookings and installments, control staff permissions, and generate all 14 reports.",
    scope: "Daily operations & role control",
  },
  {
    title: "Plot Developers",
    summary: "Manage multiple housing schemes under one installation, track land purchase investments, and keep plot availability accurate at all times.",
    scope: "Multi-project & land investment tracking",
  },
  {
    title: "Real Estate Management Companies",
    summary: "Run isolated workspaces per society with configurable modules, optional bank payment collection, and a dedicated Customer Portal for buyers.",
    scope: "Isolated society workspaces & buyer portal",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Before this, our recovery desk spent three days every month matching bank deposit slips against Excel sheets. Now Paid means bank confirmed, and Awaiting shows us exactly whom to call.",
    author: "Tariq Mahmood",
    role: "Operational Officer",
    society: "Al-Noor Homes Scheme · 620 Plots",
    metric: "3 days → 10 mins monthly reconciliation",
  },
  {
    quote:
      "Dealers used to call the office to check if a corner plot was free, and buyers called for balances. With unique plot locking and the phone-login portal, those calls dropped almost to zero.",
    author: "Kamran Siddiqui",
    role: "Accounts & Recovery Lead",
    society: "Margalla Enclave City · 1,150 Plots",
    metric: "0 double-bookings across 4 blocks",
  },
];

export const PRICING_PLANS = [
  {
    name: "Core Ledger",
    price: "Module-Based",
    period: "activate what you need",
    capacity: "Core Modules",
    summary: "For societies starting with central plot inventory, bookings, vouchers, and buyer portal.",
    highlights: [
      "Definition, Plot Management & Customer Ledger",
      "Auto-generated consumer numbers & vouchers",
      "Role-based access control + Customer Portal",
    ],
    featured: false,
  },
  {
    name: "Banking & Operations",
    price: "Module-Based",
    period: "activate what you need",
    capacity: "Core + Banking & Ops",
    summary: "Adds automated bank voucher clearing, one-step refunds, dealer commissions, and payroll.",
    highlights: [
      "Direct bank payment collection & reconciliation",
      "Booking cancellations, deductions & refund payouts",
      "CNIC-unique dealer commissions & employee salaries",
    ],
    featured: true,
  },
  {
    name: "Full Society Suite",
    price: "Module-Based",
    period: "activate what you need",
    capacity: "All 14 Modules",
    summary: "Complete treasury and multi-scheme control across Homes and City projects under one roof.",
    highlights: [
      "Petty cash with receipt photos, loans & land investments",
      "All 14 management & audit reports (PDF + Screen)",
      "Isolated society workspace, branding & onboarding",
    ],
    featured: false,
  },
];
