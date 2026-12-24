import type { Solution } from "./types";

/**
 * Customizable business software solutions. Each entry describes a system that
 * Emergence IT Solutions develops and tailors to a client's own processes.
 * Dashboard previews use illustrative sample data only.
 */
export const solutions: Solution[] = [
  {
    slug: "crm-software",
    title: "CRM Software",
    icon: "Handshake",
    headline: "Turn Every Enquiry Into a Managed, Trackable Customer Relationship",
    summary:
      "A custom CRM built around your sales process, capturing leads from every channel, organizing follow-ups and giving your team a clear view of each customer relationship.",
    metaDescription:
      "Custom CRM software development tailored to your sales process: lead capture, pipelines, follow-ups, WhatsApp alerts and reports for growing businesses.",
    keywords: [
      "custom CRM software development",
      "CRM development company in Pune",
      "sales pipeline management software",
      "lead management system",
      "CRM for small businesses",
    ],
    challenges: [
      {
        title: "Leads Scattered Everywhere",
        description:
          "Enquiries arrive through calls, website forms, WhatsApp and email, and many are never recorded in one place or followed up.",
      },
      {
        title: "Missed Follow-ups",
        description:
          "Without reminders and ownership, promising prospects go cold because nobody knows who should call next or when it is due.",
      },
      {
        title: "No Pipeline Visibility",
        description:
          "Managers rely on spreadsheets and verbal updates, making it difficult to forecast revenue or see where deals are getting stuck.",
      },
      {
        title: "Lost Customer History",
        description:
          "Conversations, quotes and past purchases live in personal inboxes, so context disappears when a team member is unavailable or leaves.",
      },
    ],
    solution: [
      "We develop a CRM that mirrors the way your team actually sells. Leads from your website, landing pages, WhatsApp and manual entry flow into a single, organized database. Each lead moves through pipeline stages you define, with owners, next actions and reminders attached, so every enquiry has a clear path from first contact to closed deal and nobody has to guess what happens next.",
      "Your CRM can include quotations, activity timelines, customer notes, document storage and role-based dashboards for sales staff and managers. We tailor fields, stages and reports to your industry, connect the tools you already use and deploy it on the web so your team can work from the office, on the road or from home with the same reliable information.",
    ],
    features: [
      {
        title: "Multi-channel Lead Capture",
        description:
          "Collect enquiries from website forms, landing pages, WhatsApp and manual entry into one organized lead database.",
      },
      {
        title: "Visual Sales Pipeline",
        description:
          "Drag deals across custom stages on a board view and see the value sitting at every step.",
      },
      {
        title: "Follow-up Reminders",
        description:
          "Schedule calls, meetings and tasks with automatic reminders so no promising prospect is forgotten.",
      },
      {
        title: "Customer Timeline",
        description:
          "View every call, note, email, quote and purchase for a customer in a single chronological history.",
      },
      {
        title: "Quotation Builder",
        description:
          "Create branded quotations from product or service lists and track whether each one was accepted.",
      },
      {
        title: "Lead Assignment Rules",
        description:
          "Route new leads to the right salesperson automatically by region, product, source or workload.",
      },
      {
        title: "Sales Reports",
        description:
          "Track conversions, sources, team activity and pipeline value with clear charts and exportable reports.",
      },
      {
        title: "Role-based Access",
        description:
          "Control what executives, team leads and managers can view, edit or export across the system.",
      },
    ],
    customization: [
      "Custom pipeline stages, lead fields and status labels for your business",
      "WhatsApp and email notifications for new leads and due follow-ups",
      "Integration with website forms, landing pages and advertising lead sources",
      "Branded quotation and proposal templates with your logo and terms",
      "Accounting exports in Tally-friendly formats or integration with ERPNext",
      "Cloud deployment or installation on your own server infrastructure",
    ],
    benefits: [
      {
        title: "Faster Response Times",
        description:
          "Every enquiry is captured and assigned immediately, helping your team respond while the prospect is still interested.",
      },
      {
        title: "Predictable Pipeline",
        description:
          "Managers see deal stages and values in real time, making planning and sales forecasting far more dependable.",
      },
      {
        title: "Retained Knowledge",
        description:
          "Customer history stays in the business rather than in personal phones and inboxes when roles change.",
      },
      {
        title: "Accountable Teams",
        description:
          "Clear ownership and activity tracking show who is working on what and where support is needed.",
      },
    ],
    preview: {
      title: "Sales Pipeline Overview",
      metrics: [
        { label: "Open Leads", value: "128", trend: "+12 this week" },
        { label: "Pipeline Value", value: "₹18.4L", trend: "+6% this month" },
        { label: "Follow-ups Due", value: "17", trend: "5 due today" },
        { label: "Won Deals", value: "9", trend: "This month" },
      ],
      chartLabel: "New leads by week",
      chart: [34, 42, 38, 55, 48, 62, 58, 71, 66, 78],
      listTitle: "Recent leads",
      rows: [
        { primary: "Sample Lead A", secondary: "Website form · Product demo", status: "New", tone: "blue" },
        { primary: "Sample Lead B", secondary: "WhatsApp · Quotation sent", status: "Proposal", tone: "amber" },
        { primary: "Sample Lead C", secondary: "Referral · Meeting booked", status: "Qualified", tone: "green" },
        { primary: "Sample Lead D", secondary: "Email · No response", status: "On hold", tone: "slate" },
      ],
    },
    relatedServices: ["crm-development", "custom-software-development", "business-automation", "api-development-integration"],
    industries: ["professional-services", "small-medium-businesses", "startups", "finance-business-services"],
  },
  {
    slug: "erp-software",
    title: "ERP Software",
    icon: "Layers",
    headline: "Run Finance, Inventory and Operations From One Connected System",
    summary:
      "A tailored ERP that connects purchasing, inventory, sales, accounts and operations, replacing disconnected spreadsheets with one reliable source of business information.",
    metaDescription:
      "ERP software development and ERPNext customization connecting purchase, inventory, sales, accounts and HR in one tailored business management software.",
    keywords: [
      "ERP software development",
      "ERPNext customization and implementation",
      "custom ERP for SMEs",
      "business management software India",
      "ERP development company Pune",
    ],
    challenges: [
      {
        title: "Disconnected Departments",
        description:
          "Sales, stores, purchase and accounts each keep separate records, causing duplicate entry, mismatched figures and constant reconciliation work.",
      },
      {
        title: "Spreadsheet Dependence",
        description:
          "Critical business data sits in many spreadsheets that are easy to overwrite, hard to share and impossible to audit properly.",
      },
      {
        title: "Delayed Financial Insight",
        description:
          "Owners wait until month-end to understand cash flow, margins and outstanding payments because numbers must be compiled manually.",
      },
      {
        title: "Rigid Off-the-shelf Tools",
        description:
          "Generic software forces teams to change proven processes, while heavy customization of large platforms becomes expensive and slow.",
      },
    ],
    solution: [
      "We develop ERP systems that connect your core business functions into one consistent platform. Depending on your needs, we either build a custom ERP from the ground up or implement and customize ERPNext, the open-source ERP, so you benefit from a proven foundation without licence fees. Purchase, inventory, sales, accounting and HR data flow between modules automatically, removing duplicate entry.",
      "Your ERP can include approval workflows, GST-ready invoicing, multi-location stock, financial reports and management dashboards. We map your existing processes first, then configure modules, document formats and user roles to fit them. The system is rolled out in phases, with data migration and team training, so daily operations continue smoothly while the new platform is introduced.",
    ],
    features: [
      {
        title: "Purchase Management",
        description:
          "Raise requisitions, purchase orders and goods receipts with approvals and supplier-wise tracking built in.",
      },
      {
        title: "Sales and Invoicing",
        description:
          "Create quotations, sales orders, delivery notes and GST-ready invoices from one connected workflow.",
      },
      {
        title: "Inventory Control",
        description:
          "Track stock across warehouses with batch, serial and reorder level management updated in real time.",
      },
      {
        title: "Accounting Module",
        description:
          "Maintain ledgers, receivables, payables and bank reconciliation linked directly to operational transactions.",
      },
      {
        title: "Approval Workflows",
        description:
          "Route purchases, discounts and expenses to the right approvers based on rules you define.",
      },
      {
        title: "HR and Payroll",
        description:
          "Manage employee records, attendance, leave and salary processing alongside the rest of operations.",
      },
      {
        title: "Management Dashboards",
        description:
          "See sales, purchases, stock value and cash position at a glance with role-specific dashboards.",
      },
      {
        title: "Audit Trail",
        description:
          "Record who created, edited or approved every document for accountability and easier compliance reviews.",
      },
    ],
    customization: [
      "Custom ERP build or ERPNext implementation, based on your requirements",
      "Module selection so you only deploy the functions you need",
      "Branded invoice, challan and purchase order print formats",
      "Integration with Tally-style accounting exports, banks and payment gateways",
      "Multi-company, multi-branch and multi-warehouse configurations",
      "Cloud hosting or on-premise deployment with scheduled backups",
    ],
    benefits: [
      {
        title: "Single Source of Truth",
        description:
          "Every department works from the same data, reducing errors, duplicate effort and disagreements about which figures are correct.",
      },
      {
        title: "Timely Decisions",
        description:
          "Live dashboards show sales, stock and cash positions whenever you need them instead of only at month-end.",
      },
      {
        title: "Processes That Fit",
        description:
          "Workflows are shaped around how your business already operates, so adoption is smoother for every team.",
      },
      {
        title: "Room to Grow",
        description:
          "New modules, branches and users can be added as the business expands without replacing the system.",
      },
    ],
    preview: {
      title: "Business Operations Overview",
      metrics: [
        { label: "Monthly Sales", value: "₹42.6L", trend: "+8% vs last month" },
        { label: "Open Purchase Orders", value: "23", trend: "4 awaiting approval" },
        { label: "Stock Value", value: "₹67.1L", trend: "3 warehouses" },
        { label: "Receivables", value: "₹9.8L", trend: "6 overdue" },
      ],
      chartLabel: "Sales by month",
      chart: [48, 52, 61, 57, 66, 72, 69, 78, 74, 83, 88, 92],
      listTitle: "Pending approvals",
      rows: [
        { primary: "PO-1187", secondary: "Raw material · Supplier S-04", status: "Awaiting", tone: "amber" },
        { primary: "SO-2041", secondary: "Sales order · Branch 2", status: "Approved", tone: "green" },
        { primary: "INV-0231", secondary: "Tax invoice · Dispatched", status: "Issued", tone: "blue" },
        { primary: "EXP-0098", secondary: "Expense claim · Travel", status: "Draft", tone: "slate" },
      ],
    },
    relatedServices: ["erp-development", "business-management-software", "custom-software-development", "data-engineering-analytics"],
    industries: ["manufacturing", "small-medium-businesses", "retail-ecommerce", "logistics"],
  },
  {
    slug: "hrms-software",
    title: "HRMS Software",
    icon: "Users",
    headline: "Simplify People Management From Hiring Through Payroll",
    summary:
      "A customizable HRMS that brings employee records, leave, attendance, payroll and performance reviews into one secure system with self-service access for your team.",
    metaDescription:
      "Custom HRMS software development for employee records, leave, attendance, payroll and appraisals, tailored to your HR policies with employee self-service.",
    keywords: [
      "HRMS software development",
      "custom HR management system",
      "payroll software development",
      "employee self-service portal",
      "HR software for SMEs India",
    ],
    challenges: [
      {
        title: "Paper-based HR Records",
        description:
          "Employee documents, contracts and personal details are stored in files and folders that are difficult to search and secure.",
      },
      {
        title: "Manual Payroll Effort",
        description:
          "Salary calculations combining attendance, leave, overtime and deductions take days each month and are prone to costly mistakes.",
      },
      {
        title: "Leave Request Confusion",
        description:
          "Requests arrive by message or email, balances are tracked separately and approvals are inconsistent across departments and managers.",
      },
      {
        title: "Unstructured Appraisals",
        description:
          "Performance reviews happen informally without recorded goals, feedback or history, making fair evaluation and growth planning difficult.",
      },
    ],
    solution: [
      "We develop an HRMS that reflects your company policies rather than forcing generic rules. Employee profiles, documents, reporting structures and contract details are kept in one secure database. Leave policies, holiday calendars, shift rules and salary structures are configured to match how your organization works, so calculations and approvals follow your rules automatically instead of relying on manual checks.",
      "Your HRMS can include an employee self-service portal, onboarding checklists, payroll processing with statutory deductions, payslip generation and appraisal cycles. We connect it with attendance devices or mobile check-ins where needed and provide role-based dashboards for HR, managers and leadership. The result is less administrative work for HR and a clearer, more transparent experience for every employee.",
    ],
    features: [
      {
        title: "Employee Profiles",
        description:
          "Store personal details, documents, job history and reporting lines securely in one searchable record.",
      },
      {
        title: "Leave Management",
        description:
          "Apply, approve and track leave with policy-based balances, holiday calendars and manager notifications.",
      },
      {
        title: "Payroll Processing",
        description:
          "Calculate salaries from attendance and leave data with configurable earnings, deductions and statutory components.",
      },
      {
        title: "Payslip Generation",
        description:
          "Produce branded payslips automatically and let employees download them securely from their own portal.",
      },
      {
        title: "Onboarding Workflows",
        description:
          "Guide new joiners through document collection, asset allocation and induction tasks with clear checklists.",
      },
      {
        title: "Performance Reviews",
        description:
          "Run appraisal cycles with goals, self-assessments, manager ratings and recorded feedback for each employee.",
      },
      {
        title: "Employee Self-service",
        description:
          "Let staff update details, view attendance, request leave and raise HR queries without paperwork.",
      },
      {
        title: "HR Analytics",
        description:
          "Review headcount, attrition, leave trends and payroll costs through clear dashboards and exportable reports.",
      },
    ],
    customization: [
      "Leave policies, shift rules and holiday calendars matching your organization",
      "Salary structures with statutory deductions such as PF, ESI and professional tax",
      "Integration with biometric devices or mobile attendance applications",
      "Custom appraisal forms, rating scales and review cycles",
      "Payroll exports for banks and Tally-style accounting software",
      "Branded employee portal accessible on desktop and mobile browsers",
    ],
    benefits: [
      {
        title: "Less Administrative Work",
        description:
          "Automated calculations and self-service requests free HR teams to focus on hiring, engagement and employee development.",
      },
      {
        title: "Accurate Payroll",
        description:
          "Salary processing uses recorded attendance and policy rules, reducing manual errors and repeated corrections each month.",
      },
      {
        title: "Transparent Experience",
        description:
          "Employees can see their balances, payslips and request status anytime, reducing routine queries to HR.",
      },
      {
        title: "Secure Records",
        description:
          "Sensitive employee information is protected with role-based access and kept organized in one controlled location.",
      },
    ],
    preview: {
      title: "People Overview",
      metrics: [
        { label: "Active Employees", value: "86", trend: "+3 this month" },
        { label: "On Leave Today", value: "5", trend: "2 pending requests" },
        { label: "Payroll Status", value: "92%", trend: "Processing" },
        { label: "Open Reviews", value: "14", trend: "Due this week" },
      ],
      chartLabel: "Leave requests by week",
      chart: [22, 28, 25, 34, 30, 41, 37, 29, 33, 26],
      listTitle: "Recent HR requests",
      rows: [
        { primary: "Employee #E-1042", secondary: "Casual leave · 2 days", status: "Pending", tone: "amber" },
        { primary: "Employee #E-1018", secondary: "Address update", status: "Approved", tone: "green" },
        { primary: "Employee #E-1077", secondary: "Onboarding · Documents", status: "In progress", tone: "blue" },
        { primary: "Employee #E-1003", secondary: "Payslip query", status: "Closed", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "custom-software-development", "business-automation"],
    industries: ["small-medium-businesses", "professional-services", "manufacturing", "startups"],
  },
  {
    slug: "employee-attendance-software",
    title: "Employee Attendance Software",
    icon: "Fingerprint",
    headline: "Know Who Is Working, Where and When, Without Registers",
    summary:
      "Attendance software tailored to your shifts and locations, with biometric, mobile or geo-fenced check-ins, overtime rules and payroll-ready reports for every team.",
    metaDescription:
      "Custom employee attendance software development with biometric, mobile and geo-fenced check-ins, shift rules, overtime and payroll-ready attendance reports.",
    keywords: [
      "employee attendance software development",
      "attendance management system",
      "geo-fenced mobile attendance app",
      "shift and overtime tracking software",
    ],
    challenges: [
      {
        title: "Manual Attendance Registers",
        description:
          "Paper registers and spreadsheets are easy to alter, hard to verify and slow to compile when payroll is due.",
      },
      {
        title: "Field Staff Tracking",
        description:
          "Teams working at client sites or on the move cannot be tracked reliably with traditional office-based attendance methods.",
      },
      {
        title: "Complex Shift Rules",
        description:
          "Rotating shifts, night duties, late marks and overtime calculations quickly become confusing when handled manually every month.",
      },
      {
        title: "Payroll Disputes",
        description:
          "Mismatches between attendance records and salary calculations lead to employee complaints and repeated manual corrections by HR.",
      },
    ],
    solution: [
      "We develop attendance systems that fit the way your workforce actually operates. Office staff can check in through biometric devices, while field teams use a mobile app with geo-fencing and optional selfie verification. Every check-in is recorded with time and location, then applied against shift schedules and policies so late marks, half days and overtime are calculated consistently.",
      "Your attendance software can include shift rostering, regularization requests, manager approvals, holiday calendars and daily summaries sent to supervisors. We integrate it with your HRMS or payroll process so verified attendance flows directly into salary calculations. Reports can be filtered by department, location or employee, giving management a dependable record without collecting registers or chasing spreadsheets.",
    ],
    features: [
      {
        title: "Multiple Check-in Methods",
        description:
          "Support biometric devices, mobile check-ins, QR codes or web punches depending on each team's needs.",
      },
      {
        title: "Geo-fenced Attendance",
        description:
          "Allow mobile check-ins only within approved locations such as offices, sites or client premises.",
      },
      {
        title: "Shift Scheduling",
        description:
          "Create fixed, rotating and night shifts with rosters that managers can update and publish easily.",
      },
      {
        title: "Overtime Calculation",
        description:
          "Apply your overtime rules automatically and summarize eligible hours for review before payroll processing.",
      },
      {
        title: "Regularization Requests",
        description:
          "Let employees request corrections for missed punches with reasons and manager approval recorded.",
      },
      {
        title: "Late and Early Alerts",
        description:
          "Flag late arrivals, early exits and absences with notifications to supervisors at the right time.",
      },
      {
        title: "Daily Summaries",
        description:
          "Send managers a clear daily snapshot of present, absent, late and on-leave team members.",
      },
      {
        title: "Payroll-ready Reports",
        description:
          "Export monthly attendance summaries formatted for your payroll system or accounting software.",
      },
    ],
    customization: [
      "Shift patterns, grace periods and late mark rules matching your policy",
      "Integration with existing biometric devices where supported by the hardware",
      "Geo-fence radius and approved locations configured for each team",
      "Optional selfie verification for mobile check-ins by field staff",
      "Direct integration with HRMS, ERPNext or payroll exports",
      "Android app and web dashboard branded with your company identity",
    ],
    benefits: [
      {
        title: "Reliable Records",
        description:
          "Time-stamped, location-aware check-ins create an attendance history that is difficult to alter and easy to verify.",
      },
      {
        title: "Faster Payroll Cycles",
        description:
          "Verified attendance summaries are ready at month-end, removing days of manual register compilation for HR teams.",
      },
      {
        title: "Visibility Across Locations",
        description:
          "Managers see attendance for offices, sites and field teams from one dashboard, wherever they are working.",
      },
      {
        title: "Fewer Disputes",
        description:
          "Employees can view their own records and raise corrections early, reducing salary-related disagreements later.",
      },
    ],
    preview: {
      title: "Today's Attendance",
      metrics: [
        { label: "Present", value: "142", trend: "of 156 scheduled" },
        { label: "Late Arrivals", value: "8", trend: "-3 vs yesterday" },
        { label: "On Field", value: "27", trend: "4 locations" },
        { label: "Regularizations", value: "6", trend: "Awaiting approval" },
      ],
      chartLabel: "Attendance rate by day",
      chart: [88, 91, 86, 93, 90, 72, 89, 92, 87, 94],
      listTitle: "Live check-ins",
      rows: [
        { primary: "Employee #E-2210", secondary: "Site B · 09:02 AM", status: "On time", tone: "green" },
        { primary: "Employee #E-2234", secondary: "Head office · 09:41 AM", status: "Late", tone: "amber" },
        { primary: "Employee #E-2251", secondary: "Field visit · 10:15 AM", status: "Field", tone: "blue" },
        { primary: "Employee #E-2198", secondary: "Approved leave", status: "On leave", tone: "slate" },
      ],
    },
    relatedServices: ["mobile-app-development", "business-management-software", "api-development-integration"],
    industries: ["manufacturing", "logistics", "small-medium-businesses", "professional-services"],
  },
  {
    slug: "library-management-software",
    title: "Library Management Software",
    icon: "Library",
    headline: "Organize Every Book, Member and Loan in One Place",
    summary:
      "Library software designed for schools, colleges and private libraries, covering cataloging, member records, issue and return, fines and searchable online catalogs.",
    metaDescription:
      "Custom library management software development for schools, colleges and study libraries: cataloging, barcode issue and return, fines and member portals.",
    keywords: [
      "library management software development",
      "school library management system",
      "study library seat management software",
      "online library catalog system",
    ],
    challenges: [
      {
        title: "Manual Issue Registers",
        description:
          "Book issues and returns are written in registers, making it slow to check availability or locate overdue books.",
      },
      {
        title: "Untracked Overdue Books",
        description:
          "Without automated reminders, borrowed books remain overdue for weeks and fines are calculated inconsistently or not at all.",
      },
      {
        title: "Hard-to-search Collections",
        description:
          "Members cannot easily find whether a title is available, so librarians spend much of their time answering basic queries.",
      },
      {
        title: "Membership and Fee Tracking",
        description:
          "Study libraries struggle to track memberships, seat allocations, renewals and fee payments across morning and evening batches.",
      },
    ],
    solution: [
      "We develop library management systems suited to academic institutions, public reading rooms and paid study libraries. Books are catalogd with titles, authors, categories, barcodes and shelf locations, and every issue and return is recorded in seconds using a barcode scanner. Members, due dates and fines are tracked automatically, keeping the collection organized without hours of register maintenance.",
      "Your library software can include an online catalog members can search from their phones, reservation requests, overdue reminders by SMS or WhatsApp and membership plans with seat allocation for study libraries. We tailor categories, fine rules, membership types and reports to your institution, and the system can be connected to a school or college management platform when needed.",
    ],
    features: [
      {
        title: "Book Cataloging",
        description:
          "Record titles, authors, publishers, categories and shelf locations with barcode labels for every copy.",
      },
      {
        title: "Barcode Issue and Return",
        description:
          "Issue and return books quickly by scanning the member card and book barcode together.",
      },
      {
        title: "Member Management",
        description:
          "Maintain student, staff or paid member records with borrowing limits and membership validity dates.",
      },
      {
        title: "Automatic Fines",
        description:
          "Calculate late fees using your rules and record payments against each member's account.",
      },
      {
        title: "Online Catalog",
        description:
          "Let members search titles, check availability and place reservations from any web browser.",
      },
      {
        title: "Due Date Reminders",
        description:
          "Notify members before and after due dates through SMS, email or WhatsApp messages.",
      },
      {
        title: "Seat and Shift Allocation",
        description:
          "Assign study library seats by shift and track renewals, vacancies and plan expiry dates.",
      },
      {
        title: "Library Reports",
        description:
          "Review popular titles, overdue lists, stock verification and fee collection through ready reports.",
      },
    ],
    customization: [
      "Book categories, classification codes and shelf structure for your collection",
      "Fine rules, borrowing limits and loan periods by member type",
      "Membership plans with seat and shift options for study libraries",
      "WhatsApp, SMS or email reminders for due dates and renewals",
      "Online fee collection through Razorpay or similar payment gateways",
      "Integration with school or college management software when required",
    ],
    benefits: [
      {
        title: "Quicker Circulation",
        description:
          "Barcode-based issue and return reduces queues at the desk and keeps transaction records accurate for every loan.",
      },
      {
        title: "Better Book Recovery",
        description:
          "Automatic reminders and fine tracking encourage timely returns and make overdue books easy to follow up.",
      },
      {
        title: "Self-service Discovery",
        description:
          "Members can check availability online before visiting, saving time for both readers and library staff.",
      },
      {
        title: "Organized Revenue",
        description:
          "Paid libraries can track memberships, renewals and fee collection clearly without separate notebooks or spreadsheets.",
      },
    ],
    preview: {
      title: "Library Desk Overview",
      metrics: [
        { label: "Books Issued", value: "312", trend: "+24 this week" },
        { label: "Overdue", value: "19", trend: "7 reminders sent" },
        { label: "Active Members", value: "640", trend: "+18 this month" },
        { label: "Seats Occupied", value: "84%", trend: "Morning shift" },
      ],
      chartLabel: "Books issued by day",
      chart: [42, 55, 48, 63, 58, 35, 51, 67, 60, 72],
      listTitle: "Recent circulation",
      rows: [
        { primary: "Book #BK-4471", secondary: "Member #1042 · Due in 5 days", status: "Issued", tone: "blue" },
        { primary: "Book #BK-3308", secondary: "Member #0987 · Returned today", status: "Returned", tone: "green" },
        { primary: "Book #BK-2915", secondary: "Member #1120 · 4 days late", status: "Overdue", tone: "amber" },
        { primary: "Book #BK-5102", secondary: "Member #0754 · Reserved", status: "Reserved", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "custom-software-development", "website-development"],
    industries: ["education", "small-medium-businesses"],
  },
  {
    slug: "gym-management-software",
    title: "Gym Management Software",
    icon: "Dumbbell",
    headline: "Manage Memberships, Renewals and Trainers Without the Paperwork",
    summary:
      "Gym software tailored to fitness centers, handling memberships, renewals, payments, attendance, trainer schedules and member communication from one simple dashboard.",
    metaDescription:
      "Custom gym management software development for memberships, renewals, payments, check-ins, trainers and WhatsApp reminders, built for fitness centers.",
    keywords: [
      "gym management software development",
      "fitness center management system",
      "membership renewal software",
      "gym member app development",
    ],
    challenges: [
      {
        title: "Missed Membership Renewals",
        description:
          "Expiring memberships go unnoticed without timely reminders, and members quietly stop attending before anyone follows up with them.",
      },
      {
        title: "Untracked Payments",
        description:
          "Fees collected in cash, UPI and instalments are recorded in notebooks, making dues and reconciliation difficult to manage.",
      },
      {
        title: "Unknown Member Attendance",
        description:
          "Owners have little insight into peak hours, regular visitors or inactive members who may need re-engagement.",
      },
      {
        title: "Trainer Scheduling Gaps",
        description:
          "Personal training sessions and group classes are coordinated over calls and messages, leading to clashes and missed sessions.",
      },
    ],
    solution: [
      "We develop gym management software that handles the daily running of a fitness center from the front desk to the owner's phone. Members, plans, add-ons and payment schedules are recorded in one place, and renewals are tracked automatically. Check-ins through QR codes, biometric devices or the front desk show who is visiting and when.",
      "Your gym software can include a member app for plan details and class bookings, trainer schedules for personal training, diet and workout plan sharing, and WhatsApp reminders for renewals and dues. We tailor plans, pricing rules, branches and reports to your business, and online payments can be accepted through Razorpay or similar gateways to simplify collections.",
    ],
    features: [
      {
        title: "Membership Plans",
        description:
          "Configure monthly, quarterly, annual and add-on plans with pricing, freezes and transfer rules.",
      },
      {
        title: "Renewal Reminders",
        description:
          "Notify members before plans expire through WhatsApp, SMS or app notifications automatically.",
      },
      {
        title: "Payment Tracking",
        description:
          "Record full payments and instalments, generate receipts and view outstanding dues for every member.",
      },
      {
        title: "Member Check-ins",
        description:
          "Track visits through QR codes, biometric devices or front desk entry for accurate attendance.",
      },
      {
        title: "Trainer Scheduling",
        description:
          "Assign personal trainers, schedule sessions and record completed sessions against member packages.",
      },
      {
        title: "Class Bookings",
        description:
          "Let members reserve spots in group classes with capacity limits and waitlist handling.",
      },
      {
        title: "Workout and Diet Plans",
        description:
          "Share structured workout routines and diet notes with members through their app or portal.",
      },
      {
        title: "Business Reports",
        description:
          "Review collections, active members, renewals, peak hours and trainer activity in clear reports.",
      },
    ],
    customization: [
      "Membership plans, pricing and freeze rules defined by your gym",
      "WhatsApp and SMS reminders for renewals, dues and class updates",
      "Online payments and recurring collections through Razorpay",
      "Branded member mobile app for Android and iOS",
      "Multi-branch support with branch-wise reports and access",
      "Integration with biometric or QR-based entry systems",
    ],
    benefits: [
      {
        title: "Improved Retention",
        description:
          "Timely renewal reminders and inactivity alerts help you reconnect with members before they decide to leave.",
      },
      {
        title: "Clear Collections",
        description:
          "Every payment and pending due is visible, making it easier to follow up and reconcile daily collections.",
      },
      {
        title: "Smoother Front Desk",
        description:
          "Staff spend less time searching records and more time welcoming members and supporting their fitness goals.",
      },
      {
        title: "Informed Planning",
        description:
          "Attendance and peak-hour reports help you plan staffing, classes and equipment around actual member behavior.",
      },
    ],
    preview: {
      title: "Fitness Center Overview",
      metrics: [
        { label: "Active Members", value: "418", trend: "+21 this month" },
        { label: "Renewals Due", value: "32", trend: "9 this week" },
        { label: "Today's Check-ins", value: "176", trend: "Peak at 7 AM" },
        { label: "Collections", value: "₹3.6L", trend: "This month" },
      ],
      chartLabel: "Check-ins by hour",
      chart: [38, 72, 95, 64, 30, 22, 26, 45, 80, 91, 68, 40],
      listTitle: "Membership activity",
      rows: [
        { primary: "Member #1042", secondary: "Annual plan · Expires in 6 days", status: "Renewal due", tone: "amber" },
        { primary: "Member #1187", secondary: "Quarterly plan · Paid online", status: "Renewed", tone: "green" },
        { primary: "Member #1203", secondary: "PT package · 4 sessions left", status: "Active", tone: "blue" },
        { primary: "Member #0968", secondary: "No visit in 14 days", status: "Inactive", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "mobile-app-development", "custom-software-development"],
    industries: ["fitness-wellness", "small-medium-businesses"],
  },
  {
    slug: "school-management-software",
    title: "School Management Software",
    icon: "School",
    headline: "Connect Administration, Teachers and Parents on One Platform",
    summary:
      "School software tailored to your institution, managing admissions, attendance, fees, timetables, examinations and parent communication through connected web and mobile portals.",
    metaDescription:
      "Custom school management software development for admissions, fees, attendance, exams, timetables and parent apps, tailored to your school's processes.",
    keywords: [
      "school management software development",
      "school ERP system",
      "student information system",
      "school fee management software",
      "parent communication app",
    ],
    challenges: [
      {
        title: "Heavy Administrative Load",
        description:
          "Admissions, student records, certificates and fee receipts are handled manually, consuming significant office time every academic year.",
      },
      {
        title: "Fee Collection Follow-ups",
        description:
          "Tracking instalments, concessions and pending fees across classes requires constant manual reconciliation and repeated reminders to parents.",
      },
      {
        title: "Limited Parent Communication",
        description:
          "Circulars, homework and attendance updates rely on diaries and scattered messaging groups, so important information is often missed.",
      },
      {
        title: "Manual Result Preparation",
        description:
          "Teachers compile marks in spreadsheets and prepare report cards by hand, which is slow and prone to calculation errors.",
      },
    ],
    solution: [
      "We develop school management software that brings administration, academics and communication together. Student records, admissions, class sections, timetables and staff details are managed from a central system. Fee structures with instalments and concessions are configured once, then receipts, dues and reminders are handled automatically, giving the office a clear and accurate picture throughout the academic year.",
      "Your school platform can include teacher apps for attendance and homework, examination and report card modules, transport management and a parent app for notices, fees and progress updates. We tailor grading systems, report card layouts, fee heads and user roles to your board and policies, and deploy securely so every stakeholder sees only the information relevant to them.",
    ],
    features: [
      {
        title: "Admissions Management",
        description:
          "Handle enquiries, applications, document collection and admission confirmation through a structured digital process.",
      },
      {
        title: "Student Information",
        description:
          "Maintain complete student profiles, class history, documents and guardian details in one record.",
      },
      {
        title: "Fee Management",
        description:
          "Configure fee heads, instalments and concessions, issue receipts and track outstanding dues by class.",
      },
      {
        title: "Attendance Tracking",
        description:
          "Teachers mark daily attendance from a mobile app with automatic absence alerts to parents.",
      },
      {
        title: "Timetable Planning",
        description:
          "Create class and teacher timetables, manage substitutions and share schedules with staff and students.",
      },
      {
        title: "Exams and Report Cards",
        description:
          "Record marks, apply grading rules and generate printable report cards in your preferred format.",
      },
      {
        title: "Parent Mobile App",
        description:
          "Share notices, homework, attendance, fees and results with parents through a dedicated app.",
      },
      {
        title: "Transport Management",
        description:
          "Manage routes, stops, vehicle assignments and transport fees for students using school buses.",
      },
    ],
    customization: [
      "Grading systems and report card layouts aligned with your board",
      "Fee structures with instalments, concessions and sibling discounts",
      "Online fee payments through Razorpay or similar payment gateways",
      "Parent and teacher apps branded with your school's identity",
      "Communication in English, Marathi, Hindi or other regional languages",
      "Integration with library, transport and accounting systems as needed",
    ],
    benefits: [
      {
        title: "Lighter Office Workload",
        description:
          "Automated receipts, records and certificates free administrative staff from repetitive manual work during busy periods.",
      },
      {
        title: "Engaged Parents",
        description:
          "Parents receive timely updates on attendance, homework and fees, strengthening communication between home and school.",
      },
      {
        title: "Accurate Academic Records",
        description:
          "Marks, grades and report cards are calculated consistently, reducing errors and the time teachers spend compiling results.",
      },
      {
        title: "Clear Financial View",
        description:
          "Management can see collections, pending fees and concessions by class or term whenever decisions are needed.",
      },
    ],
    preview: {
      title: "School Administration Overview",
      metrics: [
        { label: "Students Enrolled", value: "1,240", trend: "42 sections" },
        { label: "Attendance Today", value: "94%", trend: "+2% vs last week" },
        { label: "Fees Collected", value: "₹28.5L", trend: "Term 2" },
        { label: "Pending Dues", value: "73", trend: "Reminders scheduled" },
      ],
      chartLabel: "Fee collection by week",
      chart: [30, 45, 62, 58, 74, 81, 55, 49, 66, 70],
      listTitle: "Recent activity",
      rows: [
        { primary: "Admission #ADM-0318", secondary: "Grade 5 · Documents verified", status: "Confirmed", tone: "green" },
        { primary: "Class 8-B", secondary: "Unit test marks uploaded", status: "Submitted", tone: "blue" },
        { primary: "Receipt #FR-2207", secondary: "Term 2 instalment", status: "Pending", tone: "amber" },
        { primary: "Circular #C-045", secondary: "Annual day schedule", status: "Draft", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "mobile-app-development", "custom-software-development", "ui-ux-design"],
    industries: ["education"],
  },
  {
    slug: "coaching-management-software",
    title: "Coaching Management Software",
    icon: "GraduationCap",
    headline: "Run Batches, Fees and Student Progress With Complete Clarity",
    summary:
      "Coaching institute software for enquiries, admissions, batches, fees, attendance, tests and parent updates, tailored to classroom, online and hybrid teaching models.",
    metaDescription:
      "Custom coaching management software development for enquiries, batches, fee instalments, attendance, online tests and parent updates for coaching institutes.",
    keywords: [
      "coaching management software development",
      "coaching institute ERP",
      "batch and fee management software",
      "online test platform development",
    ],
    challenges: [
      {
        title: "Lost Admission Enquiries",
        description:
          "Prospective students enquire by phone, walk-in or social media, but follow-ups are inconsistent and many never convert.",
      },
      {
        title: "Instalment Tracking Difficulty",
        description:
          "Course fees paid in multiple instalments are hard to track, causing missed dues and uncomfortable conversations with families.",
      },
      {
        title: "Batch Coordination Problems",
        description:
          "Managing faculty schedules, classroom allocation and batch timings across courses becomes chaotic as enrollments grow each session.",
      },
      {
        title: "Limited Progress Visibility",
        description:
          "Test scores and attendance are scattered, so students and parents rarely get a clear picture of academic progress.",
      },
    ],
    solution: [
      "We develop coaching management software that supports the full student journey, from the first enquiry to final results. Enquiries are captured with follow-up reminders and converted into admissions with course, batch and fee plan details. Fee instalments, receipts and dues are tracked automatically, while batch schedules link faculty, classrooms and timings without clashes or double bookings.",
      "Your coaching platform can include a student app for study material, schedules and online tests, along with test analysis and parent progress reports. We tailor courses, batch structures, fee plans and reports to your institute, whether you teach in classrooms, online or both. WhatsApp updates and Razorpay payments can be added to make communication and collections easier for families.",
    ],
    features: [
      {
        title: "Enquiry Management",
        description:
          "Capture enquiries from every source, schedule follow-ups and track conversion into confirmed admissions.",
      },
      {
        title: "Batch Scheduling",
        description:
          "Plan batches with faculty, classrooms and timings while preventing scheduling clashes automatically.",
      },
      {
        title: "Fee Instalments",
        description:
          "Create flexible fee plans, issue receipts and send reminders before each instalment falls due.",
      },
      {
        title: "Student Attendance",
        description:
          "Record batch-wise attendance and notify parents when students miss scheduled classes.",
      },
      {
        title: "Online Tests",
        description:
          "Conduct timed tests with question banks, automatic evaluation and detailed performance analysis.",
      },
      {
        title: "Study Material Sharing",
        description:
          "Distribute notes, assignments and recorded lectures securely to enrolled students by batch.",
      },
      {
        title: "Progress Reports",
        description:
          "Generate student reports combining attendance, test scores and faculty remarks for parents.",
      },
      {
        title: "Faculty Dashboard",
        description:
          "Give teachers a clear view of their batches, schedules, attendance and pending evaluations.",
      },
    ],
    customization: [
      "Course, batch and fee plan structures matching your institute",
      "Online test formats with negative marking and sectional timing",
      "Branded student and parent apps for Android and iOS",
      "WhatsApp updates for fees, attendance and test results",
      "Online fee collection through Razorpay with automatic receipts",
      "Multi-center support with center-wise access and reporting",
    ],
    benefits: [
      {
        title: "More Converted Enquiries",
        description:
          "Structured follow-ups ensure every interested student is contacted on time, supporting steady and healthy admissions.",
      },
      {
        title: "Predictable Collections",
        description:
          "Automated instalment reminders and receipts make fee collection more regular and reduce awkward manual follow-ups.",
      },
      {
        title: "Organized Operations",
        description:
          "Batches, faculty and classrooms are coordinated from one schedule, reducing clashes and last-minute changes.",
      },
      {
        title: "Visible Student Progress",
        description:
          "Students and parents can follow attendance and test performance, encouraging accountability and timely academic support.",
      },
    ],
    preview: {
      title: "Institute Overview",
      metrics: [
        { label: "Active Students", value: "524", trend: "18 batches" },
        { label: "New Enquiries", value: "46", trend: "+9 this week" },
        { label: "Instalments Due", value: "38", trend: "12 due today" },
        { label: "Avg. Test Score", value: "71%", trend: "Last mock test" },
      ],
      chartLabel: "Enquiries by week",
      chart: [26, 31, 40, 37, 52, 48, 60, 57, 64, 59],
      listTitle: "Batch activity",
      rows: [
        { primary: "Batch B-12", secondary: "Mock test 4 · Evaluated", status: "Completed", tone: "green" },
        { primary: "Batch B-07", secondary: "Evening · Room 2", status: "Live", tone: "blue" },
        { primary: "Student #S-3381", secondary: "Instalment 2 pending", status: "Due", tone: "amber" },
        { primary: "Enquiry #EQ-0915", secondary: "Callback scheduled", status: "Follow-up", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "mobile-app-development", "saas-application-development"],
    industries: ["education", "small-medium-businesses"],
  },
  {
    slug: "inventory-management-software",
    title: "Inventory Management Software",
    icon: "Warehouse",
    headline: "Keep the Right Stock, in the Right Place, at All Times",
    summary:
      "Inventory software tailored to your products and warehouses, tracking stock movement, batches, reorder levels and valuation so you avoid shortages and excess stock.",
    metaDescription:
      "Custom inventory management software development for multi-warehouse stock, barcodes, batches, reorder alerts and valuation, with ERPNext integration options.",
    keywords: [
      "inventory management software development",
      "warehouse management system",
      "stock management software India",
      "barcode inventory system",
      "ERPNext inventory customization",
    ],
    challenges: [
      {
        title: "Inaccurate Stock Counts",
        description:
          "System figures rarely match physical stock because movements are recorded late, incompletely or in separate spreadsheets.",
      },
      {
        title: "Stockouts and Overstocking",
        description:
          "Without reorder alerts and demand visibility, popular items run out while slow-moving stock ties up valuable working capital.",
      },
      {
        title: "Multi-location Complexity",
        description:
          "Tracking transfers between warehouses, stores and godowns manually leads to missing items and confusion about availability.",
      },
      {
        title: "Batch and Expiry Risks",
        description:
          "Businesses handling perishable or regulated goods struggle to track batches and expiry dates, resulting in wastage and losses.",
      },
    ],
    solution: [
      "We develop inventory systems that record every stock movement accurately, from purchase receipt to final dispatch. Items can be tracked by barcode, batch, serial number or expiry date across multiple warehouses and stores. Reorder levels trigger alerts before stock runs low, and transfers between locations are documented, so the quantity shown in the system matches what is actually on the shelves.",
      "Your inventory software can include purchase and sales integration, stock audits with handheld scanners, valuation reports and demand trends. We can build a standalone system or extend ERPNext inventory to suit your workflows. Fields, units of measure, approval steps and reports are tailored to your product range, giving purchase, stores and management teams the visibility they need.",
    ],
    features: [
      {
        title: "Multi-warehouse Tracking",
        description:
          "View stock levels across warehouses, stores and godowns with location-wise quantities updated in real time.",
      },
      {
        title: "Barcode Scanning",
        description:
          "Speed up receiving, picking and audits using barcode or QR code scanners and labels.",
      },
      {
        title: "Batch and Expiry Control",
        description:
          "Track batches and expiry dates, apply first-expiry-first-out rules and flag items nearing expiry.",
      },
      {
        title: "Reorder Alerts",
        description:
          "Set minimum levels per item and receive alerts or draft purchase orders when stock runs low.",
      },
      {
        title: "Stock Transfers",
        description:
          "Record transfers between locations with dispatch and receipt confirmation to prevent missing items.",
      },
      {
        title: "Stock Audits",
        description:
          "Conduct cycle counts and physical verification, then reconcile differences with recorded adjustments.",
      },
      {
        title: "Inventory Valuation",
        description:
          "Calculate stock value using FIFO or weighted average methods for accurate financial reporting.",
      },
      {
        title: "Movement Reports",
        description:
          "Analyze fast-moving, slow-moving and dead stock to guide purchasing and clearance decisions.",
      },
    ],
    customization: [
      "Item attributes, units of measure and variants matching your catalog",
      "Barcode, QR code or RFID labelling depending on your operations",
      "Standalone system or ERPNext inventory extension with custom workflows",
      "Integration with e-commerce stores, billing and accounting software",
      "Mobile scanning app for warehouse and store staff",
      "Approval rules for adjustments, transfers and write-offs",
    ],
    benefits: [
      {
        title: "Dependable Stock Data",
        description:
          "Accurate, real-time quantities give sales and purchase teams confidence when promising delivery or placing orders.",
      },
      {
        title: "Healthier Working Capital",
        description:
          "Reorder planning and movement analysis help avoid excess stock while keeping essential items consistently available.",
      },
      {
        title: "Reduced Wastage",
        description:
          "Batch and expiry tracking ensures older stock is used first and items nearing expiry are flagged early.",
      },
      {
        title: "Faster Warehouse Work",
        description:
          "Barcode-driven receiving, picking and audits reduce manual entry and help staff complete tasks more quickly.",
      },
    ],
    preview: {
      title: "Inventory Control Overview",
      metrics: [
        { label: "Total SKUs", value: "2,860", trend: "3 locations" },
        { label: "Low Stock Items", value: "27", trend: "8 critical" },
        { label: "Stock Value", value: "₹54.2L", trend: "+3% this month" },
        { label: "Pending Transfers", value: "11", trend: "4 in transit" },
      ],
      chartLabel: "Stock movements by day",
      chart: [56, 63, 48, 71, 68, 44, 59, 75, 66, 80],
      listTitle: "Stock alerts",
      rows: [
        { primary: "SKU-10482", secondary: "Warehouse A · 12 units left", status: "Reorder", tone: "amber" },
        { primary: "SKU-20931", secondary: "Batch B-12 · Expires in 20 days", status: "Expiring", tone: "amber" },
        { primary: "TRF-0342", secondary: "Warehouse A to Store 2", status: "In transit", tone: "blue" },
        { primary: "GRN-0877", secondary: "Supplier S-07 · Received", status: "Completed", tone: "green" },
      ],
    },
    relatedServices: ["erp-development", "business-management-software", "custom-software-development", "data-engineering-analytics"],
    industries: ["retail-ecommerce", "manufacturing", "logistics", "small-medium-businesses"],
  },
  {
    slug: "billing-pos-software",
    title: "Billing & POS Software",
    icon: "ReceiptText",
    headline: "Bill Customers Faster With GST-ready Billing Built Around You",
    summary:
      "Billing and point-of-sale software tailored to your counter, supporting GST invoices, barcode scanning, multiple payment modes, discounts and connected stock updates.",
    metaDescription:
      "Custom billing and POS software development with GST invoices, barcode billing, UPI and card payments, offline mode and inventory sync for retail businesses.",
    keywords: [
      "billing software development",
      "custom POS software",
      "GST billing software India",
      "retail point of sale system",
    ],
    challenges: [
      {
        title: "Slow Checkout Queues",
        description:
          "Manual or outdated billing slows the counter during busy hours, frustrating customers and increasing the risk of errors.",
      },
      {
        title: "GST Invoice Errors",
        description:
          "Incorrect tax rates, HSN codes or invoice formats create compliance issues and extra correction work for accountants.",
      },
      {
        title: "Disconnected Stock Updates",
        description:
          "Sales made at the counter are not reflected in inventory, so stock figures drift away from reality.",
      },
      {
        title: "Payment Reconciliation Issues",
        description:
          "Cash, UPI, card and credit sales are hard to reconcile at day-end without a clear, consolidated summary.",
      },
    ],
    solution: [
      "We develop billing and POS software designed for speed at the counter and accuracy behind it. Products are billed by barcode scan or quick search, with GST rates, HSN codes and discounts applied automatically. Each sale updates inventory immediately, and invoices are printed on thermal or A4 printers or shared digitally with customers by WhatsApp or email.",
      "Your POS can include multiple payment modes, customer credit accounts, loyalty points, returns and exchanges, shift-wise cash closing and an offline mode for unreliable internet connections. We tailor invoice layouts, tax settings, user permissions and reports to your business, and provide accounting exports in Tally-friendly formats or direct integration with ERPNext for seamless bookkeeping.",
    ],
    features: [
      {
        title: "Barcode Billing",
        description:
          "Add items instantly by scanning barcodes or searching by name, code or category.",
      },
      {
        title: "GST-ready Invoices",
        description:
          "Generate compliant tax invoices with HSN codes, tax breakups and your business details.",
      },
      {
        title: "Multiple Payment Modes",
        description:
          "Accept cash, UPI, cards, wallets and split payments within a single bill.",
      },
      {
        title: "Discounts and Offers",
        description:
          "Apply item, bill-level or scheme-based discounts with controls on who can authorize them.",
      },
      {
        title: "Returns and Exchanges",
        description:
          "Process returns, exchanges and credit notes linked to original invoices for clean records.",
      },
      {
        title: "Offline Billing Mode",
        description:
          "Continue billing during internet outages and synchronize sales automatically once connectivity returns.",
      },
      {
        title: "Shift Cash Closing",
        description:
          "Record opening balances, collections and closing cash for each counter and shift.",
      },
      {
        title: "Sales Reports",
        description:
          "Review daily sales, item-wise performance, tax summaries and payment mode breakdowns.",
      },
    ],
    customization: [
      "Invoice layouts for thermal printers, A4 printers and digital sharing",
      "Tax configuration, HSN codes and pricing rules for your products",
      "UPI, card machine and Razorpay payment integration options",
      "Loyalty points, membership discounts and customer credit accounts",
      "Tally-friendly accounting exports or direct ERPNext integration",
      "Desktop, tablet or web-based POS depending on your counters",
    ],
    benefits: [
      {
        title: "Shorter Queues",
        description:
          "Fast scanning and quick payment handling help the counter serve customers efficiently, even during peak hours.",
      },
      {
        title: "Compliant Invoicing",
        description:
          "Correct tax calculations and invoice formats reduce compliance concerns and simplify work for your accountant.",
      },
      {
        title: "Accurate Stock Levels",
        description:
          "Every sale updates inventory instantly, so stock figures stay aligned with what is actually on the shelves.",
      },
      {
        title: "Simple Day-end Closing",
        description:
          "Consolidated payment summaries make reconciling cash, UPI and card collections quick and transparent each day.",
      },
    ],
    preview: {
      title: "Counter Sales Overview",
      metrics: [
        { label: "Today's Sales", value: "₹1.84L", trend: "+9% vs yesterday" },
        { label: "Bills Generated", value: "236", trend: "2 counters" },
        { label: "Avg. Bill Value", value: "₹780", trend: "+₹45 this week" },
        { label: "UPI Share", value: "62%", trend: "Of collections" },
      ],
      chartLabel: "Sales by hour",
      chart: [18, 26, 41, 55, 48, 39, 44, 62, 85, 97, 74, 46],
      listTitle: "Recent bills",
      rows: [
        { primary: "Invoice INV-0231", secondary: "Counter 1 · UPI", status: "Paid", tone: "green" },
        { primary: "Invoice INV-0232", secondary: "Counter 2 · Split payment", status: "Paid", tone: "green" },
        { primary: "Credit Note CN-0018", secondary: "Return against INV-0207", status: "Return", tone: "amber" },
        { primary: "Invoice INV-0233", secondary: "Counter 1 · Held bill", status: "On hold", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "custom-software-development", "api-development-integration"],
    industries: ["retail-ecommerce", "hospitality", "small-medium-businesses"],
  },
  {
    slug: "real-estate-crm",
    title: "Real Estate CRM",
    icon: "Building2",
    headline: "Convert Property Enquiries Into Site Visits and Bookings",
    summary:
      "A real estate CRM tailored to developers, brokers and channel partners, managing property leads, site visits, unit inventory, bookings and payment schedules together.",
    metaDescription:
      "Real estate CRM software development for builders and brokers: lead capture from portals, site visits, unit inventory, bookings and payment schedule tracking.",
    keywords: [
      "real estate CRM development",
      "property management CRM",
      "builder CRM software",
      "real estate lead management software",
      "custom CRM software development",
    ],
    challenges: [
      {
        title: "High Lead Volumes",
        description:
          "Enquiries from property portals, campaigns and hoardings arrive in large numbers, overwhelming teams that track them manually.",
      },
      {
        title: "Site Visit Coordination",
        description:
          "Scheduling visits, assigning executives and recording feedback through calls and messages leads to missed appointments and lost context.",
      },
      {
        title: "Unit Availability Confusion",
        description:
          "Sales teams work from outdated inventory sheets, risking double bookings and inaccurate information shared with prospective buyers.",
      },
      {
        title: "Payment Milestone Tracking",
        description:
          "Construction-linked payment schedules, demand letters and receipts are difficult to track accurately across many buyers and units.",
      },
    ],
    solution: [
      "We develop real estate CRMs that follow a buyer from first enquiry to final possession. Leads from property portals, websites, campaigns and channel partners are captured automatically and assigned to sales executives. Site visits are scheduled with reminders, and feedback is recorded after every visit, so managers can see which projects, configurations and sources are generating genuine interest.",
      "Your real estate CRM can include a live unit inventory with floor-wise availability, booking forms, cost sheet generation, payment milestone tracking and demand letters. We tailor projects, unit types, pricing rules and approval steps to your organization, and can add a channel partner portal or WhatsApp updates for buyers. Every stakeholder works from the same accurate information.",
    ],
    features: [
      {
        title: "Portal Lead Capture",
        description:
          "Import enquiries automatically from property portals, websites, landing pages and advertising campaigns.",
      },
      {
        title: "Site Visit Scheduling",
        description:
          "Book site visits, assign executives, send reminders and record buyer feedback after each visit.",
      },
      {
        title: "Unit Inventory",
        description:
          "Display tower and floor-wise unit availability with blocking, booking and release controls.",
      },
      {
        title: "Cost Sheet Generator",
        description:
          "Prepare cost sheets with base price, charges, taxes and offers for each selected unit.",
      },
      {
        title: "Booking Management",
        description:
          "Record bookings, applicant details, documents and approvals in a structured digital workflow.",
      },
      {
        title: "Payment Milestones",
        description:
          "Track construction-linked payment schedules, issue demand letters and record receipts against units.",
      },
      {
        title: "Channel Partner Portal",
        description:
          "Allow brokers to register leads, track their status and view commission details securely.",
      },
      {
        title: "Project Reports",
        description:
          "Analyze lead sources, visit conversions, unit sales and collections by project and period.",
      },
    ],
    customization: [
      "Projects, towers, unit types and pricing rules for your developments",
      "Lead integrations with property portals, websites and advertising platforms",
      "Branded cost sheets, booking forms and demand letter templates",
      "WhatsApp updates for site visits, bookings and payment reminders",
      "Channel partner portal with lead registration and commission tracking",
      "Accounting exports or ERPNext integration for collections and receipts",
    ],
    benefits: [
      {
        title: "Organized Lead Handling",
        description:
          "Every enquiry is captured, assigned and followed up, helping teams focus effort on buyers with genuine intent.",
      },
      {
        title: "Accurate Unit Information",
        description:
          "A live inventory prevents double bookings and ensures buyers receive correct availability and pricing details.",
      },
      {
        title: "Better Visit Outcomes",
        description:
          "Scheduled visits with recorded feedback help sales teams follow up meaningfully and move buyers toward booking.",
      },
      {
        title: "Clear Collections View",
        description:
          "Milestone-based tracking shows what is due, received and overdue for every unit across all projects.",
      },
    ],
    preview: {
      title: "Project Sales Overview",
      metrics: [
        { label: "Active Leads", value: "356", trend: "+28 this week" },
        { label: "Site Visits", value: "41", trend: "6 scheduled today" },
        { label: "Units Available", value: "64", trend: "Of 180 units" },
        { label: "Collections Due", value: "₹1.2Cr", trend: "This quarter" },
      ],
      chartLabel: "Site visits by week",
      chart: [24, 30, 28, 39, 45, 41, 52, 48, 57, 63],
      listTitle: "Recent enquiries",
      rows: [
        { primary: "Unit 3B Enquiry", secondary: "Tower A · 2 BHK · Portal lead", status: "Visit booked", tone: "blue" },
        { primary: "Unit 7D Enquiry", secondary: "Tower B · 3 BHK · Referral", status: "Negotiation", tone: "amber" },
        { primary: "Unit 5A Booking", secondary: "Tower A · Agreement pending", status: "Booked", tone: "green" },
        { primary: "Unit 2C Enquiry", secondary: "Tower C · Follow-up next week", status: "Cold", tone: "slate" },
      ],
    },
    relatedServices: ["crm-development", "custom-software-development", "business-automation", "website-development"],
    industries: ["real-estate", "professional-services"],
  },
  {
    slug: "retail-management-software",
    title: "Retail Management Software",
    icon: "Store",
    headline: "Manage Stores, Stock, Sales and Customers From One Dashboard",
    summary:
      "Retail management software that connects billing, inventory, purchasing, customer loyalty and multi-store reporting, tailored to single shops or growing retail chains.",
    metaDescription:
      "Custom retail management software development connecting POS billing, inventory, purchasing, loyalty and multi-store reports for shops and retail chains.",
    keywords: [
      "retail management software development",
      "multi-store retail software",
      "retail ERP system",
      "customer loyalty software",
      "business management software for retail",
    ],
    challenges: [
      {
        title: "Fragmented Store Data",
        description:
          "Each outlet keeps its own records, so owners cannot easily compare performance or see consolidated sales and stock.",
      },
      {
        title: "Inefficient Replenishment",
        description:
          "Purchasing decisions rely on guesswork rather than sales trends, leading to empty shelves for some items and excess others.",
      },
      {
        title: "Weak Customer Engagement",
        description:
          "Retailers lack customer purchase history, making personalized offers, loyalty programs and repeat-visit campaigns difficult to run.",
      },
      {
        title: "Online and Offline Gaps",
        description:
          "Stock and pricing differ between physical stores and online channels, causing overselling and inconsistent customer experiences.",
      },
    ],
    solution: [
      "We develop retail management software that brings store operations together, whether you run a single outlet or several branches. Billing at each counter feeds into central inventory and sales records, while purchases, transfers and pricing are controlled from head office. Owners see consolidated performance across stores and can drill down by location, category or product whenever needed.",
      "Your retail system can include customer profiles with purchase history, loyalty points, promotional schemes, supplier management and integration with your e-commerce store. We tailor pricing rules, category structures, user roles and reports to your retail format, whether apparel, grocery, electronics or speciality goods, and design the interface so counter staff can learn it quickly.",
    ],
    features: [
      {
        title: "Multi-store Dashboard",
        description:
          "Compare sales, stock and performance across outlets with consolidated and store-wise views.",
      },
      {
        title: "Integrated POS Billing",
        description:
          "Bill customers at every counter with sales flowing directly into central inventory records.",
      },
      {
        title: "Centralized Pricing",
        description:
          "Manage prices, schemes and promotions from head office and apply them across selected stores.",
      },
      {
        title: "Purchase Planning",
        description:
          "Generate purchase suggestions based on sales trends, current stock and reorder levels.",
      },
      {
        title: "Customer Loyalty",
        description:
          "Reward repeat customers with points, membership tiers and personalized offers based on purchase history.",
      },
      {
        title: "Inter-store Transfers",
        description:
          "Move stock between outlets with documented requests, dispatch and receipt confirmations.",
      },
      {
        title: "E-commerce Sync",
        description:
          "Keep stock and pricing aligned between physical stores and your online storefront.",
      },
      {
        title: "Category Analytics",
        description:
          "Identify best-selling categories, slow movers and margin trends to guide merchandising decisions.",
      },
    ],
    customization: [
      "Category, size, color and variant structures for your retail format",
      "Loyalty program rules, membership tiers and promotional schemes",
      "Integration with Shopify, WooCommerce or custom online stores",
      "WhatsApp messages for offers, receipts and loyalty updates",
      "Tally-style accounting exports or ERPNext retail integration",
      "Store-level user roles with head office oversight and controls",
    ],
    benefits: [
      {
        title: "Unified Retail View",
        description:
          "Owners see every store's sales and stock together, making it easier to spot opportunities and problems.",
      },
      {
        title: "Smarter Purchasing",
        description:
          "Sales-based replenishment helps stock the right products at each outlet and reduces unnecessary inventory investment.",
      },
      {
        title: "Loyal Customers",
        description:
          "Purchase history and rewards make it possible to recognize regular customers and encourage repeat visits.",
      },
      {
        title: "Consistent Channels",
        description:
          "Aligned pricing and stock across stores and online channels give customers a dependable experience everywhere.",
      },
    ],
    preview: {
      title: "Retail Chain Overview",
      metrics: [
        { label: "Today's Sales", value: "₹6.7L", trend: "4 stores" },
        { label: "Footfall Bills", value: "812", trend: "+7% this week" },
        { label: "Loyalty Members", value: "3,420", trend: "+64 this month" },
        { label: "Transfers Pending", value: "5", trend: "2 awaiting receipt" },
      ],
      chartLabel: "Sales by store",
      chart: [72, 58, 86, 44, 67, 79, 51, 90],
      listTitle: "Store activity",
      rows: [
        { primary: "Store 01", secondary: "Weekend offer live", status: "Active", tone: "green" },
        { primary: "Store 03", secondary: "Low stock · 14 items", status: "Reorder", tone: "amber" },
        { primary: "Transfer TRF-0418", secondary: "Store 02 to Store 04", status: "In transit", tone: "blue" },
        { primary: "Store 04", secondary: "Price update scheduled", status: "Scheduled", tone: "slate" },
      ],
    },
    relatedServices: ["business-management-software", "erp-development", "website-development", "data-engineering-analytics"],
    industries: ["retail-ecommerce", "small-medium-businesses"],
  },
  {
    slug: "manufacturing-erp",
    title: "Manufacturing ERP",
    icon: "Factory",
    headline: "Plan Production, Control Materials and Deliver on Schedule",
    summary:
      "A manufacturing ERP tailored to your shop floor, connecting bills of materials, production planning, work orders, quality checks, inventory and dispatch in one system.",
    metaDescription:
      "Manufacturing ERP software development and ERPNext customization for BOMs, production planning, work orders, quality control, inventory and dispatch.",
    keywords: [
      "manufacturing ERP development",
      "ERPNext manufacturing customization",
      "production planning software",
      "ERP software development for MSMEs",
      "work order management system",
    ],
    challenges: [
      {
        title: "Unclear Production Status",
        description:
          "Managers walk the shop floor or make calls to learn where orders stand, delaying decisions and customer updates.",
      },
      {
        title: "Material Shortages",
        description:
          "Raw material requirements are calculated manually, so shortages are discovered only when production is about to begin.",
      },
      {
        title: "Inconsistent Quality Records",
        description:
          "Inspection results are recorded on paper, making it difficult to trace defects back to batches, machines or suppliers.",
      },
      {
        title: "Unknown Production Costs",
        description:
          "Without tracking materials, labour and machine time per order, true product costs and margins remain unclear.",
      },
    ],
    solution: [
      "We develop manufacturing ERP systems that connect planning with what actually happens on the shop floor. Multi-level bills of materials and routings define how each product is made. Sales orders generate production plans and material requirements automatically, and work orders guide each stage, with progress recorded by supervisors so management always knows where every order stands.",
      "Your manufacturing ERP can include quality inspection checkpoints, batch traceability, subcontracting, machine maintenance schedules and costing reports. We either build a custom system or extend ERPNext's manufacturing module to match your production style, whether make-to-order, make-to-stock or job work. Shop floor screens and mobile entry make updates simple for supervisors and operators alike.",
    ],
    features: [
      {
        title: "Bills of Materials",
        description:
          "Define multi-level BOMs with components, quantities, scrap allowances and alternate materials.",
      },
      {
        title: "Production Planning",
        description:
          "Convert sales orders and forecasts into production plans with capacity and material checks.",
      },
      {
        title: "Material Requirements",
        description:
          "Calculate raw material needs automatically and raise purchase requests for any shortfall.",
      },
      {
        title: "Work Order Tracking",
        description:
          "Follow each work order through operations with real-time progress updates from the shop floor.",
      },
      {
        title: "Quality Inspection",
        description:
          "Record incoming, in-process and final inspections with parameters, results and corrective actions.",
      },
      {
        title: "Batch Traceability",
        description:
          "Trace finished goods back to raw material batches, suppliers, machines and production dates.",
      },
      {
        title: "Job Work Management",
        description:
          "Track materials sent to subcontractors, processed quantities received and associated charges.",
      },
      {
        title: "Production Costing",
        description:
          "Calculate material, labour and overhead costs per order to understand real product margins.",
      },
    ],
    customization: [
      "Custom ERP build or ERPNext manufacturing module customization",
      "BOM structures and routings for make-to-order or make-to-stock production",
      "Shop floor tablets or mobile apps for supervisor updates",
      "Quality checklists and inspection parameters specific to your products",
      "Integration with machines, weighing scales or barcode printers where feasible",
      "Accounting exports in Tally-friendly formats or integrated ERPNext accounts",
    ],
    benefits: [
      {
        title: "Real-time Production Visibility",
        description:
          "Management sees the live status of every work order without relying on calls or shop floor walk-throughs.",
      },
      {
        title: "Fewer Material Delays",
        description:
          "Automatic requirement planning surfaces shortages early, giving purchase teams time to arrange materials before production.",
      },
      {
        title: "Traceable Quality",
        description:
          "Recorded inspections and batch links make it easier to investigate issues and maintain consistent product standards.",
      },
      {
        title: "Informed Pricing",
        description:
          "Accurate production costs help you quote confidently and identify products or processes that need attention.",
      },
    ],
    preview: {
      title: "Production Floor Overview",
      metrics: [
        { label: "Active Work Orders", value: "34", trend: "6 due this week" },
        { label: "Plan Completion", value: "87%", trend: "+4% vs last week" },
        { label: "Material Shortages", value: "3", trend: "Purchase raised" },
        { label: "QC Pass Rate", value: "96%", trend: "Last 30 days" },
      ],
      chartLabel: "Units produced by day",
      chart: [62, 70, 66, 78, 74, 40, 68, 81, 77, 85, 79],
      listTitle: "Work orders",
      rows: [
        { primary: "WO-0562", secondary: "Assembly · Stage 3 of 4", status: "In progress", tone: "blue" },
        { primary: "WO-0558", secondary: "Machining · Completed", status: "QC passed", tone: "green" },
        { primary: "WO-0571", secondary: "Awaiting raw material RM-22", status: "Blocked", tone: "amber" },
        { primary: "WO-0575", secondary: "Scheduled for next shift", status: "Planned", tone: "slate" },
      ],
    },
    relatedServices: ["erp-development", "custom-software-development", "data-engineering-analytics", "business-automation"],
    industries: ["manufacturing", "small-medium-businesses"],
  },
  {
    slug: "appointment-management-software",
    title: "Appointment Management Software",
    icon: "CalendarCheck",
    headline: "Let Customers Book Online While Your Calendar Stays Organized",
    summary:
      "Appointment software tailored to clinics, salons, consultants and service businesses, with online booking, staff calendars, reminders, payments and client history.",
    metaDescription:
      "Custom appointment management software development with online booking, staff calendars, WhatsApp reminders and Razorpay payments for service businesses.",
    keywords: [
      "appointment management software development",
      "online booking system",
      "clinic appointment software",
      "salon booking software",
    ],
    challenges: [
      {
        title: "Phone-only Booking",
        description:
          "Appointments taken only by phone keep staff busy on calls and mean customers cannot book outside working hours.",
      },
      {
        title: "Frequent No-shows",
        description:
          "Without reminders, customers forget appointments, leaving empty slots that could have been offered to someone else.",
      },
      {
        title: "Double Bookings",
        description:
          "Paper diaries and shared spreadsheets make it easy to book two customers into the same staff member's slot.",
      },
      {
        title: "Scattered Client History",
        description:
          "Previous visits, preferences and notes are not readily available, making service feel less personal and consistent.",
      },
    ],
    solution: [
      "We develop appointment management software that lets customers book available slots online while your team manages schedules from a single calendar. Services, durations, staff availability and buffer times are configured once, and the system prevents conflicting bookings automatically. Customers receive confirmations and reminders by WhatsApp, SMS or email, helping reduce missed appointments and idle time.",
      "Your appointment system can include online advance payments, rescheduling and cancellation rules, client profiles with visit history and notes, waitlists and multi-location calendars. We tailor booking pages to your brand and embed them in your website or share them as links. Clinics, salons, consultants and service centers each get workflows suited to how they serve clients.",
    ],
    features: [
      {
        title: "Online Booking Page",
        description:
          "Let customers choose services, staff and time slots from a branded page that works on any device.",
      },
      {
        title: "Staff Calendars",
        description:
          "View and manage every staff member's schedule with working hours, breaks and leave.",
      },
      {
        title: "Automated Reminders",
        description:
          "Send booking confirmations and reminders through WhatsApp, SMS or email before each appointment.",
      },
      {
        title: "Conflict Prevention",
        description:
          "Block overlapping bookings automatically using service durations, buffer times and staff availability.",
      },
      {
        title: "Advance Payments",
        description:
          "Collect deposits or full payments online during booking through Razorpay or similar gateways.",
      },
      {
        title: "Rescheduling Controls",
        description:
          "Allow customers to reschedule or cancel within rules you define, with automatic slot release.",
      },
      {
        title: "Client Profiles",
        description:
          "Keep visit history, preferences and notes so every appointment feels informed and personal.",
      },
      {
        title: "Booking Reports",
        description:
          "Review bookings, no-shows, staff utilization and revenue by service, staff member or location.",
      },
    ],
    customization: [
      "Services, durations, buffer times and staff skills for your business",
      "Branded booking page embedded in your website or shared as a link",
      "WhatsApp, SMS and email reminders with your own message templates",
      "Online payments and deposits through Razorpay or similar gateways",
      "Multi-location calendars with location-specific services and staff",
      "Integration with Google Calendar and your existing CRM system",
    ],
    benefits: [
      {
        title: "Bookings Around the Clock",
        description:
          "Customers can book whenever it suits them, even outside business hours, without needing to call your team.",
      },
      {
        title: "Fewer Missed Appointments",
        description:
          "Timely reminders and simple rescheduling help customers keep appointments or release slots for others in advance.",
      },
      {
        title: "Organized Schedules",
        description:
          "A shared calendar with automatic conflict checks keeps staff schedules clear and prevents double bookings.",
      },
      {
        title: "Personalized Service",
        description:
          "Client history and notes help staff prepare for each visit and deliver a more consistent experience.",
      },
    ],
    preview: {
      title: "Appointments Overview",
      metrics: [
        { label: "Today's Bookings", value: "48", trend: "12 booked online" },
        { label: "Staff Utilization", value: "82%", trend: "+5% this week" },
        { label: "Reminders Sent", value: "61", trend: "Since 8 AM" },
        { label: "No-shows", value: "2", trend: "This week" },
      ],
      chartLabel: "Bookings by day",
      chart: [32, 41, 38, 46, 52, 68, 57, 44, 49, 55],
      listTitle: "Upcoming appointments",
      rows: [
        { primary: "Client #C-2041", secondary: "Consultation · 10:30 AM · Staff 2", status: "Confirmed", tone: "green" },
        { primary: "Client #C-1987", secondary: "Follow-up · 11:15 AM · Staff 1", status: "Reminder sent", tone: "blue" },
        { primary: "Client #C-2103", secondary: "Service session · 12:00 PM", status: "Reschedule", tone: "amber" },
        { primary: "Client #C-1876", secondary: "Walk-in · Waitlist", status: "Waitlist", tone: "slate" },
      ],
    },
    relatedServices: ["custom-software-development", "website-development", "mobile-app-development", "business-automation"],
    industries: ["healthcare", "fitness-wellness", "professional-services", "hospitality"],
  },
  {
    slug: "service-management-software",
    title: "Service Management Software",
    icon: "Wrench",
    headline: "Track Every Service Request From Complaint to Completion",
    summary:
      "Service management software for repair, maintenance and field service businesses, handling tickets, technician assignment, AMC contracts, spare parts and customer updates.",
    metaDescription:
      "Custom service management software development for complaint tickets, field technicians, AMC contracts, spare parts and customer updates via WhatsApp.",
    keywords: [
      "service management software development",
      "field service management system",
      "AMC management software",
      "complaint ticketing system",
      "technician tracking app",
    ],
    challenges: [
      {
        title: "Untracked Complaints",
        description:
          "Service requests arrive by phone and messages, and without ticket numbers it is difficult to know which remain unresolved.",
      },
      {
        title: "Inefficient Technician Dispatch",
        description:
          "Assigning jobs without visibility of technician location, skills or workload leads to delays and wasted travel time.",
      },
      {
        title: "Missed AMC Renewals",
        description:
          "Annual maintenance contracts and scheduled preventive visits are tracked manually, causing missed visits and lost renewal revenue.",
      },
      {
        title: "Spare Parts Confusion",
        description:
          "Parts issued to technicians and used at customer sites are poorly recorded, creating stock gaps and billing errors.",
      },
    ],
    solution: [
      "We develop service management software that gives every customer request a ticket, an owner and a clear resolution path. Complaints logged by phone, website, email or WhatsApp are categorized and assigned to technicians based on skills, location and availability. Technicians receive jobs on a mobile app, update progress on site and capture photos, signatures and parts used.",
      "Your service platform can include AMC and warranty management, preventive maintenance schedules, spare parts inventory, service invoicing and customer feedback collection. We tailor ticket categories, service levels, escalation rules and reports to your business, whether you service appliances, equipment, IT infrastructure or facilities. Customers can receive automatic status updates, reducing follow-up calls to your support desk.",
    ],
    features: [
      {
        title: "Complaint Ticketing",
        description:
          "Log requests from every channel with ticket numbers, categories, priorities and complete status history.",
      },
      {
        title: "Technician Assignment",
        description:
          "Assign jobs based on skills, location and workload, with reassignment and escalation options.",
      },
      {
        title: "Field Service App",
        description:
          "Technicians view jobs, navigate to sites, update status and capture photos and signatures.",
      },
      {
        title: "AMC Management",
        description:
          "Track contracts, coverage, scheduled visits and renewal dates with automatic reminders to customers.",
      },
      {
        title: "Spare Parts Tracking",
        description:
          "Record parts issued to technicians, consumed on jobs and returned, linked to inventory.",
      },
      {
        title: "Service Level Tracking",
        description:
          "Monitor response and resolution times against defined targets and escalate tickets at risk.",
      },
      {
        title: "Service Invoicing",
        description:
          "Generate invoices for chargeable visits, parts and labour directly from completed tickets.",
      },
      {
        title: "Customer Feedback",
        description:
          "Collect ratings and comments after each job to monitor service quality and technician performance.",
      },
    ],
    customization: [
      "Ticket categories, priorities and escalation rules for your services",
      "Technician mobile app with offline support for low-connectivity sites",
      "WhatsApp and SMS updates for ticket creation, visits and closure",
      "AMC plans, warranty rules and preventive maintenance schedules",
      "Customer portal for raising requests and tracking ticket status",
      "Integration with inventory, billing or ERPNext for parts and invoicing",
    ],
    benefits: [
      {
        title: "No Lost Requests",
        description:
          "Every complaint receives a ticket and an owner, so nothing slips through the cracks between calls and messages.",
      },
      {
        title: "Efficient Field Teams",
        description:
          "Smarter job assignment and mobile updates help technicians complete more visits with less unnecessary travel.",
      },
      {
        title: "Recurring Revenue Protection",
        description:
          "Contract tracking and renewal reminders help retain AMC customers and ensure scheduled visits happen on time.",
      },
      {
        title: "Informed Customers",
        description:
          "Automatic status updates keep customers aware of progress, building trust and reducing repetitive follow-up calls.",
      },
    ],
    preview: {
      title: "Service Desk Overview",
      metrics: [
        { label: "Open Tickets", value: "57", trend: "14 high priority" },
        { label: "Technicians on Field", value: "12", trend: "3 available" },
        { label: "Resolved Today", value: "23", trend: "+5 vs yesterday" },
        { label: "AMC Renewals", value: "9", trend: "Due this month" },
      ],
      chartLabel: "Tickets resolved by day",
      chart: [18, 24, 21, 29, 33, 27, 36, 31, 38, 35],
      listTitle: "Active tickets",
      rows: [
        { primary: "Ticket TKT-3108", secondary: "Equipment repair · Technician T-04", status: "On site", tone: "blue" },
        { primary: "Ticket TKT-3095", secondary: "Preventive visit · AMC-0217", status: "Resolved", tone: "green" },
        { primary: "Ticket TKT-3112", secondary: "Awaiting spare part SP-118", status: "On hold", tone: "amber" },
        { primary: "Ticket TKT-3114", secondary: "New request · Unassigned", status: "Open", tone: "slate" },
      ],
    },
    relatedServices: ["custom-software-development", "mobile-app-development", "business-automation", "software-maintenance-support"],
    industries: ["professional-services", "small-medium-businesses", "manufacturing"],
  },
];

export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
