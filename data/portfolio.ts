import type { Project, ProjectCategory } from "./types";

/**
 * Demonstration projects. These are original concept demos created to show
 * capabilities — they are NOT client projects. Every card and page labels them
 * as demos. Replace or extend this list with real work as it is delivered.
 */
export const projectCategories: ProjectCategory[] = ["Websites", "Business Software", "AI & Automation", "Analytics"];

export const projects: Project[] = [
  {
    slug: "business-website",
    name: "Corporate Business Website",
    category: "Websites",
    description: "A fast, SEO-ready corporate website concept with service pages, enquiry flows and a modern responsive layout.",
    overview: [
      "This concept demonstrates how a growing business can present its services professionally online with a fast, statically generated website that is inexpensive to host.",
      "The structure focuses on clear service pages, strong calls to action and search-friendly content, so the website supports lead generation rather than acting as a digital brochure.",
    ],
    features: ["Responsive, mobile-first layout", "Dedicated SEO-friendly service pages", "WhatsApp and email enquiry flows", "Structured data and XML sitemap", "Static hosting with minimal running cost"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "Concept Demo",
    visual: "website",
    relatedService: "website-development",
  },
  {
    slug: "crm-dashboard",
    name: "Sales CRM Dashboard",
    category: "Business Software",
    description: "A lead and sales pipeline dashboard concept with follow-up reminders, stage tracking and team performance views.",
    overview: [
      "This demo explores how a small sales team can manage enquiries from multiple sources in one pipeline, with clear ownership and reminders for every follow-up.",
      "It illustrates drag-and-drop pipeline stages, activity history and WhatsApp-ready follow-up templates that a custom CRM could include.",
    ],
    features: ["Lead capture from forms and campaigns", "Kanban-style sales pipeline", "Follow-up reminders and task lists", "WhatsApp message templates", "Sales performance reports"],
    technologies: ["React", "FastAPI", "PostgreSQL", "WhatsApp Business API"],
    status: "Concept Demo",
    visual: "crm",
    relatedService: "crm-development",
  },
  {
    slug: "erp-management-system",
    name: "ERP Management System",
    category: "Business Software",
    description: "An ERP concept that connects purchasing, inventory, sales and accounting reports for a small manufacturing or trading business.",
    overview: [
      "This concept shows how purchase orders, stock movements, sales invoices and reports can live in one connected system instead of separate spreadsheets.",
      "It is designed around ERPNext and the Frappe framework, demonstrating how custom doctypes, workflows and print formats can be tailored to a business.",
    ],
    features: ["Purchase and sales order workflows", "Multi-warehouse inventory", "Role-based approvals", "GST-ready invoice formats", "Management reporting dashboard"],
    technologies: ["ERPNext", "Frappe", "Python", "MySQL"],
    status: "Concept Demo",
    visual: "erp",
    relatedService: "erp-development",
  },
  {
    slug: "employee-attendance-system",
    name: "Employee Attendance System",
    category: "Business Software",
    description: "An attendance and leave management concept with mobile check-ins, shift rules and payroll-ready monthly reports.",
    overview: [
      "This demo illustrates a simple attendance workflow for offices and field teams: employees check in from a mobile device, managers approve leave and HR exports monthly summaries.",
      "It shows how shift rules, late marks and holidays can be configured to match company policy instead of forcing a generic process.",
    ],
    features: ["Mobile and web check-in", "Shift and holiday configuration", "Leave requests and approvals", "Late mark and overtime rules", "Payroll-ready monthly export"],
    technologies: ["React", "Node.js", "MongoDB", "Firebase"],
    status: "Prototype",
    visual: "attendance",
    relatedService: "business-management-software",
  },
  {
    slug: "library-management-system",
    name: "Library Management System",
    category: "Business Software",
    description: "A library management concept with catalogue search, issue and return tracking, member records and automated due-date reminders.",
    overview: [
      "This concept demonstrates how a school, college or study library can replace paper registers with a searchable catalogue and clear issue history.",
      "Automated reminders for due and overdue books reduce manual follow-up, while reports help librarians understand collection usage.",
    ],
    features: ["Book catalogue with search", "Issue, return and renewal tracking", "Member and fine management", "Due-date reminders", "Collection usage reports"],
    technologies: ["Django", "PostgreSQL", "Tailwind CSS"],
    status: "Prototype",
    visual: "library",
    relatedService: "business-management-software",
  },
  {
    slug: "ai-chatbot",
    name: "AI Knowledge Chatbot",
    category: "AI & Automation",
    description: "A retrieval-augmented AI assistant concept that answers questions from a company's own documents with source references.",
    overview: [
      "This demo explores how an AI assistant can answer customer or employee questions using a business's own policies, manuals and FAQs rather than generic internet knowledge.",
      "Retrieval-augmented generation keeps answers grounded in approved documents and shows the sources used, making responses easier to verify.",
    ],
    features: ["Document upload and indexing", "Answers grounded in your content", "Source citations for each answer", "Website and WhatsApp channels", "Escalation to a human team member"],
    technologies: ["Python", "LangChain", "OpenAI", "FastAPI"],
    status: "Prototype",
    visual: "chatbot",
    relatedService: "generative-ai-development",
  },
  {
    slug: "business-analytics-dashboard",
    name: "Business Analytics Dashboard",
    category: "Analytics",
    description: "An analytics dashboard concept that consolidates sales, expense and operations data into automated, decision-ready reports.",
    overview: [
      "This concept shows how data from spreadsheets, accounting exports and business applications can be cleaned, combined and visualized in one dashboard.",
      "Scheduled data pipelines refresh the reports automatically, so owners and managers spend time reviewing numbers instead of compiling them.",
    ],
    features: ["Automated data ingestion", "KPI and trend visualizations", "Filters by period, branch and product", "Scheduled email reports", "Export to Excel and PDF"],
    technologies: ["Python", "Pandas", "PostgreSQL", "React"],
    status: "Concept Demo",
    visual: "analytics",
    relatedService: "data-engineering-analytics",
  },
  {
    slug: "ecommerce-website",
    name: "E-commerce Store",
    category: "Websites",
    description: "An online store concept with product catalogue, cart, Razorpay checkout and order management for a direct-to-consumer brand.",
    overview: [
      "This demo illustrates a lean e-commerce experience for small brands: a fast product catalogue, a simple cart and secure online payments.",
      "An admin view for orders and stock shows how a store can be managed without relying on expensive marketplace commissions.",
    ],
    features: ["Product catalogue and search", "Cart and Razorpay checkout", "Order and shipment tracking", "Discount codes", "Inventory alerts"],
    technologies: ["Next.js", "Node.js", "MongoDB", "Razorpay"],
    status: "Concept Demo",
    visual: "ecommerce",
    relatedService: "website-development",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
