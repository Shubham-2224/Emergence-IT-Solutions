import type { FAQ, TitledText } from "./types";
import type { IconName } from "@/lib/icons";

export interface AutomationNavigationItem {
  title: string;
  href: string;
  icon: IconName;
}

export const automationNavigation: AutomationNavigationItem[] = [
  { title: "Automation Overview", href: "/automation/", icon: "Workflow" },
  { title: "AI Agents & Chatbots", href: "/automation/ai-agents-chatbots/", icon: "Bot" },
  { title: "Business Process Automation", href: "/automation/business-process-automation/", icon: "Settings2" },
  { title: "Python Automation", href: "/automation/python-automation/", icon: "Terminal" },
  { title: "Workflow Automation", href: "/automation/workflow-automation/", icon: "GitBranch" },
  { title: "WhatsApp & Email Automation", href: "/automation/whatsapp-email-automation/", icon: "MessagesSquare" },
  { title: "Document & OCR Automation", href: "/automation/document-ocr-automation/", icon: "ScanText" },
  { title: "CRM & ERP Automation", href: "/automation/crm-erp-automation/", icon: "Database" },
  { title: "Robotic Process Automation", href: "/automation/robotic-process-automation/", icon: "Cpu" },
  { title: "Custom Automation Solutions", href: "/automation/custom-automation-solutions/", icon: "Puzzle" },
];

export interface AutomationService {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  capabilities: [string, string];
}

export const automationServices: AutomationService[] = [
  {
    slug: "artificial-intelligence-automation",
    title: "Artificial Intelligence Automation",
    icon: "BrainCircuit",
    description: "Apply AI to language, classification and document tasks where it can improve an existing business workflow.",
    capabilities: ["AI-assisted data classification", "Human review for uncertain results"],
  },
  {
    slug: "generative-ai-solutions",
    title: "Generative AI Solutions",
    icon: "Sparkles",
    description: "Build practical generative AI features around company knowledge, approved content and clear user needs.",
    capabilities: ["Knowledge-grounded responses", "Content and information extraction"],
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    icon: "Bot",
    description: "Create bounded AI assistants that can use approved tools and hand off decisions that need a person.",
    capabilities: ["Tool access with defined permissions", "Human escalation and activity logs"],
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    icon: "MessagesSquare",
    description: "Answer common questions across a website or internal portal using your approved knowledge sources.",
    capabilities: ["Searchable knowledge sources", "Conversation handoff options"],
  },
  {
    slug: "python-automation",
    title: "Python Automation",
    icon: "Terminal",
    description: "Automate repeatable data, spreadsheet, file and integration work with maintainable Python scripts.",
    capabilities: ["Scheduled data and file processing", "Validation, logging and exception handling"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    icon: "Settings2",
    description: "Map repeatable business procedures into dependable workflows with clear approvals and ownership.",
    capabilities: ["Process mapping and exception paths", "Approval and status notifications"],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    icon: "Workflow",
    description: "Connect business events and applications so information moves through agreed steps automatically.",
    capabilities: ["Event-based workflow design", "Retries, alerts and audit-friendly logs"],
  },
  {
    slug: "n8n-automation",
    title: "n8n Automation",
    icon: "Network",
    description: "Build visual n8n workflows that connect services, APIs and databases with documented handoffs.",
    capabilities: ["Self-hosted or cloud workflow planning", "API and webhook connections"],
  },
  {
    slug: "make-zapier-integration",
    title: "Make and Zapier Integration",
    icon: "Plug",
    description: "Assess available connectors and connect suitable business apps, subject to each platform's access and plan.",
    capabilities: ["Connector and API feasibility review", "Workflow testing and handover"],
  },
  {
    slug: "whatsapp-business-automation",
    title: "WhatsApp Business Automation",
    icon: "MessageCircle",
    description: "Plan approved WhatsApp Business workflows for customer updates, support and enquiry routing.",
    capabilities: ["Opt-in-aware notifications", "Template and escalation workflows"],
  },
  {
    slug: "email-automation",
    title: "Email Automation",
    icon: "MessagesSquare",
    description: "Automate routine email notifications and follow-ups while keeping consent and message controls in view.",
    capabilities: ["Event-triggered emails", "Delivery status and follow-up rules"],
  },
  {
    slug: "crm-automation",
    title: "CRM Automation",
    icon: "Handshake",
    description: "Reduce repetitive CRM updates and keep lead assignment, reminders and follow-ups consistent.",
    capabilities: ["Lead capture and assignment", "Tasks, reminders and status sync"],
  },
  {
    slug: "erp-automation",
    title: "ERP Automation",
    icon: "Layers",
    description: "Connect ERP processes with inventory, finance and customer workflows through supported interfaces.",
    capabilities: ["ERPNext and Frappe workflow support", "Cross-system data synchronization"],
  },
  {
    slug: "excel-automation",
    title: "Excel Automation",
    icon: "ChartColumn",
    description: "Automate repetitive spreadsheet cleanup, consolidation, calculations and report preparation.",
    capabilities: ["Workbook transformation and validation", "Repeatable exports and summaries"],
  },
  {
    slug: "pdf-document-automation",
    title: "PDF and Document Automation",
    icon: "FileText",
    description: "Process incoming documents into structured, reviewable information and route them to the right system.",
    capabilities: ["Document classification and extraction", "Review queues for exceptions"],
  },
  {
    slug: "ocr-data-extraction",
    title: "OCR and Data Extraction",
    icon: "ScanText",
    description: "Extract text from suitable scanned files and images, then validate it before business use.",
    capabilities: ["OCR pipelines with field validation", "Structured output for reports or databases"],
  },
  {
    slug: "web-browser-automation",
    title: "Web and Browser Automation",
    icon: "Globe",
    description: "Automate appropriate browser-based tasks when authorized access and a stable interface are available.",
    capabilities: ["Repeatable browser task flows", "Failure alerts and manual review paths"],
  },
  {
    slug: "hr-attendance-automation",
    title: "HR and Attendance Automation",
    icon: "Users",
    description: "Streamline attendance consolidation, employee notifications and recurring HR reports.",
    capabilities: ["Attendance checks and summaries", "HR system and payroll handoff planning"],
  },
  {
    slug: "ecommerce-automation",
    title: "E-commerce Automation",
    icon: "ShoppingCart",
    description: "Coordinate order, inventory, customer and shipping updates across supported store systems.",
    capabilities: ["Order and stock status synchronization", "Customer and operations notifications"],
  },
  {
    slug: "api-development-integration",
    title: "API Development and Integration",
    icon: "Plug",
    description: "Connect business software through documented APIs and webhooks with validation and clear error handling.",
    capabilities: ["REST API and webhook integration", "Authentication and data validation"],
  },
  {
    slug: "robotic-process-automation",
    title: "Robotic Process Automation",
    icon: "Cpu",
    description: "Automate suitable rule-based tasks, preferring stable APIs and using interface automation only where appropriate.",
    capabilities: ["Task suitability and risk assessment", "Exception handling and human checkpoints"],
  },
  {
    slug: "invoice-billing-automation",
    title: "Invoice and Billing Automation",
    icon: "ReceiptText",
    description: "Route invoice data through extraction, validation and accounting handoffs with review for exceptions.",
    capabilities: ["Invoice field capture and checks", "Billing status and reminder workflows"],
  },
  {
    slug: "social-media-automation",
    title: "Social Media Automation",
    icon: "ChartLine",
    description: "Coordinate approved content tasks and reporting without bypassing platform rules or review controls.",
    capabilities: ["Content approval and scheduling flows", "Engagement and campaign summaries"],
  },
  {
    slug: "automated-reporting-analytics",
    title: "Automated Reporting and Analytics",
    icon: "ChartLine",
    description: "Bring recurring data together into consistent reports that help teams review business activity.",
    capabilities: ["Scheduled data preparation", "Power BI and dashboard integration"],
  },
  {
    slug: "custom-enterprise-automation",
    title: "Custom Enterprise Automation",
    icon: "Building2",
    description: "Design a scoped automation solution around existing enterprise systems, controls and user roles.",
    capabilities: ["Multi-system workflow architecture", "Access controls and operational documentation"],
  },
];

export interface AutomationWorkflow {
  title: string;
  icon: IconName;
  steps: { title: string; detail: string; icon: IconName }[];
}

export const automationWorkflows: AutomationWorkflow[] = [
  {
    title: "Automated Lead Management",
    icon: "Users",
    steps: [
      { title: "Website enquiry", detail: "Capture a submitted enquiry.", icon: "Globe" },
      { title: "CRM entry", detail: "Create or update the lead record.", icon: "Database" },
      { title: "Customer notification", detail: "Acknowledge receipt through an approved channel.", icon: "MessageCircle" },
      { title: "Sales follow-up", detail: "Assign an owner and a next step.", icon: "UserCheck" },
      { title: "Management report", detail: "Show lead status and activity.", icon: "ChartLine" },
    ],
  },
  {
    title: "Intelligent Document Processing",
    icon: "FileText",
    steps: [
      { title: "PDF upload", detail: "Receive a document in an approved folder.", icon: "CloudUpload" },
      { title: "OCR extraction", detail: "Read suitable text and fields.", icon: "ScanText" },
      { title: "AI validation", detail: "Check values against agreed rules.", icon: "BrainCircuit" },
      { title: "Structured data", detail: "Prepare fields for review or processing.", icon: "ClipboardCheck" },
      { title: "Excel or database", detail: "Send verified values to the selected destination.", icon: "Database" },
    ],
  },
  {
    title: "WhatsApp Customer Support",
    icon: "MessageCircle",
    steps: [
      { title: "Customer message", detail: "Receive a message through an approved setup.", icon: "MessagesSquare" },
      { title: "AI assistant", detail: "Identify the topic and intent.", icon: "Bot" },
      { title: "Knowledge base", detail: "Retrieve relevant approved information.", icon: "BookOpen" },
      { title: "Automated response", detail: "Reply within configured rules.", icon: "MessageCircle" },
      { title: "Human escalation", detail: "Route uncertain or sensitive cases to a person.", icon: "Headset" },
    ],
  },
  {
    title: "Invoice Automation",
    icon: "ReceiptText",
    steps: [
      { title: "Invoice received", detail: "Capture an incoming invoice.", icon: "FileText" },
      { title: "Data extraction", detail: "Read supplier and invoice fields.", icon: "ScanText" },
      { title: "Validation", detail: "Check required fields and approval rules.", icon: "ClipboardCheck" },
      { title: "Accounting system", detail: "Prepare an entry for the configured system.", icon: "Calculator" },
      { title: "Payment reminder", detail: "Notify an owner about a due date.", icon: "Clock" },
    ],
  },
  {
    title: "Employee Management Automation",
    icon: "Users",
    steps: [
      { title: "Attendance data", detail: "Collect data from an approved source.", icon: "CalendarCheck" },
      { title: "Validation", detail: "Flag incomplete or unusual records.", icon: "ClipboardCheck" },
      { title: "Monthly report", detail: "Prepare attendance summaries for review.", icon: "ChartColumn" },
      { title: "Payroll integration", detail: "Hand verified data to the payroll process.", icon: "Wallet" },
    ],
  },
  {
    title: "E-commerce Automation",
    icon: "ShoppingCart",
    steps: [
      { title: "New order", detail: "Receive a confirmed store order.", icon: "ShoppingBag" },
      { title: "Inventory update", detail: "Synchronize stock where supported.", icon: "Warehouse" },
      { title: "Customer notification", detail: "Send an order status update.", icon: "MessageCircle" },
      { title: "Shipping integration", detail: "Pass delivery details to the carrier flow.", icon: "Truck" },
      { title: "Sales report", detail: "Include the order in reporting.", icon: "ChartLine" },
    ],
  },
  {
    title: "AI Knowledge Assistant",
    icon: "BrainCircuit",
    steps: [
      { title: "Business documents", detail: "Use approved source material.", icon: "FileText" },
      { title: "Knowledge base", detail: "Index content with access boundaries.", icon: "Database" },
      { title: "User query", detail: "Receive a customer or employee question.", icon: "MessageCircle" },
      { title: "AI retrieval", detail: "Find relevant passages for context.", icon: "Search" },
      { title: "Relevant response", detail: "Return an answer with a human handoff option.", icon: "Bot" },
    ],
  },
];

export const automationBenefits: (TitledText & { icon: IconName })[] = [
  { icon: "RefreshCw", title: "Reduce repetitive work", description: "Move recurring, rule-based tasks out of manual queues." },
  { icon: "Gauge", title: "Improve operational efficiency", description: "Make handoffs and process status easier to follow." },
  { icon: "ShieldCheck", title: "Reduce avoidable errors", description: "Add validation and review before data moves forward." },
  { icon: "Clock", title: "Give teams time back", description: "Let employees focus on work that needs context and judgment." },
  { icon: "MessagesSquare", title: "Respond to customers sooner", description: "Acknowledge requests and route them to the right team." },
  { icon: "Workflow", title: "Streamline operations", description: "Connect process steps with clear owners and outcomes." },
  { icon: "Network", title: "Connect applications", description: "Move approved information between disconnected systems." },
  { icon: "TrendingUp", title: "Scale repeatable processes", description: "Handle more routine activity without adding unnecessary steps." },
  { icon: "ChartColumn", title: "Improve reporting", description: "Prepare consistent data for operational review and decisions." },
  { icon: "Wallet", title: "Control operating effort", description: "Identify and reduce avoidable work after reviewing the process." },
];

export const automationIndustries: (TitledText & { icon: IconName })[] = [
  { icon: "Building2", title: "Small and Medium Businesses", description: "Connect everyday tools and simplify recurring administration." },
  { icon: "ShoppingCart", title: "Retail and E-commerce", description: "Coordinate orders, stock, customer updates and reporting." },
  { icon: "Factory", title: "Manufacturing", description: "Support production handoffs, quality records and inventory workflows." },
  { icon: "HeartPulse", title: "Healthcare", description: "Route administrative information with appropriate review and access controls." },
  { icon: "GraduationCap", title: "Education", description: "Organize admissions, attendance and routine communication workflows." },
  { icon: "House", title: "Real Estate", description: "Connect lead capture, follow-up, documents and property updates." },
  { icon: "Truck", title: "Logistics", description: "Coordinate status updates, delivery data and exception handling." },
  { icon: "Calculator", title: "Finance and Accounting", description: "Assist document capture, reconciliation preparation and reporting." },
  { icon: "Users", title: "Recruitment and HR", description: "Streamline candidate updates, attendance summaries and employee tasks." },
  { icon: "ChartLine", title: "Digital Marketing Agencies", description: "Organize campaign reporting, approvals and client updates." },
  { icon: "Briefcase", title: "Professional Services", description: "Connect enquiry intake, scheduling, documents and follow-ups." },
  { icon: "Rocket", title: "Startups", description: "Build practical workflows that can evolve as teams and products grow." },
];

export const automationProcess: (TitledText & { icon: IconName })[] = [
  { icon: "Search", title: "Business Process Discovery", description: "Understand the current workflow, people, systems and pain points." },
  { icon: "ClipboardList", title: "Workflow and Requirement Analysis", description: "Map inputs, rules, approvals, exceptions and desired outcomes." },
  { icon: "PenTool", title: "Automation Strategy and Design", description: "Choose an appropriate approach and define a maintainable solution." },
  { icon: "CodeXml", title: "Development and Integration", description: "Build the workflow and connect approved systems and data." },
  { icon: "TestTubes", title: "Testing and Deployment", description: "Test normal and exception cases, then deploy with a clear handover." },
  { icon: "RefreshCw", title: "Monitoring and Continuous Improvement", description: "Review results, handle changes and improve the process over time." },
];

export const automationReasons: (TitledText & { icon: IconName })[] = [
  { icon: "Puzzle", title: "Customized to your process", description: "Start with how your team works, rather than forcing a generic template." },
  { icon: "BrainCircuit", title: "AI where it is useful", description: "Use AI for appropriate language or classification tasks with review controls." },
  { icon: "Terminal", title: "Python engineering", description: "Build data and file automations with maintainable scripts and clear logs." },
  { icon: "Target", title: "Flexible technology choices", description: "Select tools around your requirements, access and operating constraints." },
  { icon: "Plug", title: "Work with existing software", description: "Connect applications through supported APIs, webhooks or exports." },
  { icon: "Layers", title: "Scalable foundations", description: "Design workflows that can be adjusted as processes change." },
  { icon: "Wallet", title: "Budget-conscious delivery", description: "Scope practical phases around priorities and available budget." },
  { icon: "ShieldCheck", title: "Security-conscious implementation", description: "Consider access, data minimization and review requirements in the design." },
  { icon: "LifeBuoy", title: "Ongoing technical support", description: "Plan handover and maintenance options around the delivered solution." },
];

export const automationTechnologyGroups = [
  { title: "Programming", icon: "CodeXml", tools: ["Python", "JavaScript", "TypeScript"] },
  { title: "Workflow and Integration", icon: "Workflow", tools: ["n8n", "REST APIs", "Webhooks"] },
  { title: "Artificial Intelligence", icon: "BrainCircuit", tools: ["OpenAI", "LangChain", "Hugging Face"] },
  { title: "Document Processing", icon: "ScanText", tools: ["PaddleOCR", "OpenCV", "Python"] },
  { title: "Data and Reporting", icon: "ChartColumn", tools: ["Pandas", "NumPy", "Power BI"] },
  { title: "Enterprise Integration", icon: "Building2", tools: ["ERPNext", "Frappe", "WhatsApp Business API"] },
  { title: "Infrastructure", icon: "Cloud", tools: ["Docker", "AWS", "Linux"] },
] satisfies { title: string; icon: IconName; tools: string[] }[];

export const automationFaqs: FAQ[] = [
  {
    question: "What is business automation?",
    answer:
      "Business automation uses software to carry out repeatable tasks and move information between process steps. Good automation includes validation, exception handling and clear human ownership where judgment is needed.",
  },
  {
    question: "Which business processes can be automated?",
    answer:
      "Common candidates include enquiry routing, CRM updates, document and invoice data capture, recurring reports, notifications and system synchronization. We first review how often the task occurs, its rules, risks and available integrations.",
  },
  {
    question: "Can AI be integrated into existing software?",
    answer:
      "Often, when the existing application provides a supported API, webhook or another reliable integration path. We assess permissions, data handling and the expected quality of AI output before recommending an approach.",
  },
  {
    question: "What is the difference between AI and traditional automation?",
    answer:
      "Traditional automation follows explicit rules and is suited to predictable steps. AI can interpret less structured inputs such as text or documents, but its output may be uncertain, so validation and human review are important.",
  },
  {
    question: "How much does automation development cost?",
    answer:
      "Cost depends on the number of workflows, systems, data quality, approvals and exception cases. After understanding your process, we can propose a scoped estimate and phased options rather than promise a fixed price before discovery.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Timing depends on process complexity, system access, testing needs and stakeholder approvals. We agree milestones after discovery and share a realistic delivery plan for the specific scope.",
  },
  {
    question: "Can you automate WhatsApp and email communication?",
    answer:
      "We can design supported notification and routing workflows. WhatsApp automation must use an appropriate Business Platform setup and follow consent, template and provider requirements; email integrations also depend on account access and sending policies.",
  },
  {
    question: "Can you integrate existing CRM and ERP software?",
    answer:
      "We first check for documented APIs, webhooks, supported connectors or reliable data exports. The available integration options and permissions vary by product and subscription.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Support and maintenance can be scoped with the project, including monitoring, issue handling, documentation updates and adjustments when connected systems change.",
  },
  {
    question: "Is my business data secure?",
    answer:
      "Security depends on the systems and data involved. We plan access controls, secure transfer, data minimization and appropriate human review with you, and explain any third-party processing or retention considerations before implementation.",
  },
];

export interface AutomationServicePage {
  slug: string;
  title: string;
  icon: IconName;
  headline: string;
  summary: string;
  metaDescription: string;
  keywords: string[];
  overview: [string, string];
  capabilities: TitledText[];
  useCases: string[];
}

export const automationServicePages: AutomationServicePage[] = [
  {
    slug: "ai-agents-chatbots",
    title: "AI Agents and Chatbots",
    icon: "Bot",
    headline: "Useful AI Assistants With Clear Boundaries and Human Handoffs",
    summary: "Plan chatbots and task-focused AI agents around approved knowledge, limited tool access and appropriate escalation.",
    metaDescription: "AI agent and chatbot development for business support, knowledge retrieval and task assistance, with access controls and human review.",
    keywords: ["AI chatbot development", "AI agent development", "business knowledge assistant", "custom AI assistant"],
    overview: [
      "A business chatbot can answer common questions from approved information, while an AI agent can perform a limited set of tasks using explicitly permitted tools. We start by defining the audience, source content, allowed actions and situations that must be handed to a person.",
      "The implementation can connect to a company website or internal application when the required interfaces are available. We test responses against realistic questions, show uncertainty where appropriate and design a clear route to human support instead of presenting generated answers as guaranteed facts.",
    ],
    capabilities: [
      { title: "Knowledge-grounded answers", description: "Retrieve relevant content from selected documents or knowledge sources." },
      { title: "Task-focused agents", description: "Use approved tools for narrow, clearly defined actions." },
      { title: "Human escalation", description: "Route uncertain, sensitive or unsupported requests to staff." },
      { title: "Evaluation and controls", description: "Test common cases and configure permissions before launch." },
    ],
    useCases: ["Website service and product questions", "Internal policy and process lookup", "Enquiry classification and routing"],
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    icon: "Settings2",
    headline: "Turn Repeatable Business Processes Into Clear, Trackable Workflows",
    summary: "Analyze recurring work, remove unnecessary handoffs and automate suitable steps across your business systems.",
    metaDescription: "Business process automation services to map approvals, data handoffs and recurring tasks across Pune and India-based businesses.",
    keywords: ["business process automation", "business workflow automation", "process automation services", "automation company Pune"],
    overview: [
      "Business process automation works best when the existing process is understood before software is introduced. We map who does each step, what information is needed, which decisions require approval and what should happen when data is missing or a task fails.",
      "From there, we can automate practical steps using Python, n8n, supported APIs and existing business software. The result is documented with ownership, alerts and review paths so teams can understand what happens without relying on a hidden, unmanaged process.",
    ],
    capabilities: [
      { title: "Process discovery", description: "Document the current workflow, pain points and desired outcomes." },
      { title: "Approvals and routing", description: "Assign work to the right role and capture decisions." },
      { title: "System connections", description: "Exchange data using supported APIs, webhooks or exports." },
      { title: "Exception paths", description: "Surface missing data and failures for staff review." },
    ],
    useCases: ["Lead intake and follow-up", "Internal request and approval flows", "Recurring operations reporting"],
  },
  {
    slug: "python-automation",
    title: "Python Automation",
    icon: "Terminal",
    headline: "Reliable Python Automation for Data, Files and Everyday Operations",
    summary: "Use maintainable Python scripts to process structured data, spreadsheets, documents and supported integrations.",
    metaDescription: "Python automation for spreadsheets, documents, reports and business integrations, built with validation and clear error handling.",
    keywords: ["Python automation services", "Python business automation", "Excel automation with Python", "Python data processing"],
    overview: [
      "Python is useful for repeatable work involving files, spreadsheets, data cleanup, scheduled reports and system integrations. We first identify the input formats, business rules and expected outputs, then design the script or service around real examples and failure cases.",
      "Automations include logging, validation and instructions for operation. Where a task depends on a third-party application, we prefer a supported API or export and confirm account access and provider limits before development.",
    ],
    capabilities: [
      { title: "Spreadsheet and data tasks", description: "Clean, merge, validate and prepare recurring datasets." },
      { title: "Document processing", description: "Route supported PDF and image files through extraction workflows." },
      { title: "Scheduled processing", description: "Run routine jobs with visible status and failure alerts." },
      { title: "API integration", description: "Exchange data with authorized applications and services." },
    ],
    useCases: ["Monthly report preparation", "Spreadsheet consolidation", "File and data import validation"],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation",
    icon: "Workflow",
    headline: "Connect Your Apps and Keep Work Moving Between Teams",
    summary: "Design event-driven workflows that pass information between supported applications with monitoring and exception handling.",
    metaDescription: "Workflow automation with Python, n8n, APIs and webhooks to connect supported business applications and recurring processes.",
    keywords: ["workflow automation services", "n8n workflow development", "API workflow integration", "automate business applications"],
    overview: [
      "A workflow connects an event in one application to one or more actions elsewhere, such as creating a CRM record after a website enquiry or notifying a team when a document needs review. We define triggers, data mapping, permissions and what happens when an action cannot complete.",
      "The implementation may use n8n, Python or an existing platform, depending on supported connectors, hosting preferences and operating requirements. Workflows are tested with representative data and include clear ownership and failure notifications.",
    ],
    capabilities: [
      { title: "Event and schedule triggers", description: "Start workflows from supported events or agreed schedules." },
      { title: "Data mapping", description: "Validate and transform fields between connected systems." },
      { title: "Retries and notifications", description: "Make failures visible and define safe recovery steps." },
      { title: "Workflow documentation", description: "Provide clear handover notes for operators and maintainers." },
    ],
    useCases: ["New enquiry-to-CRM workflows", "Inventory and order updates", "Recurring report distribution"],
  },
  {
    slug: "whatsapp-email-automation",
    title: "WhatsApp and Email Automation",
    icon: "MessagesSquare",
    headline: "Send Timely, Relevant Updates Through Approved Communication Channels",
    summary: "Connect customer communication to business events while respecting account permissions, consent and provider rules.",
    metaDescription: "WhatsApp Business and email automation for enquiry acknowledgments, status updates and support routing with consent-aware workflows.",
    keywords: ["WhatsApp Business automation", "email automation services", "WhatsApp customer support automation", "automated business notifications"],
    overview: [
      "Communication workflows can acknowledge enquiries, share status changes and route incoming requests to the right person. We plan the message content, triggering event, recipient rules, opt-in and opt-out handling, and any human approval required before a message is sent.",
      "WhatsApp automation depends on an eligible WhatsApp Business Platform setup, approved templates where required and the provider's current policies. Email workflows depend on the chosen account or sending service. We confirm those requirements before committing to a particular integration.",
    ],
    capabilities: [
      { title: "Event-based notifications", description: "Trigger updates from supported enquiry, order or service events." },
      { title: "Routing and escalation", description: "Direct replies and exceptions to an appropriate team member." },
      { title: "Consent-aware design", description: "Account for opt-in, message templates and preference handling." },
      { title: "Delivery visibility", description: "Record status and surface failed or pending messages." },
    ],
    useCases: ["Enquiry acknowledgments", "Order and appointment updates", "Support triage and human escalation"],
  },
  {
    slug: "document-ocr-automation",
    title: "Document and OCR Automation",
    icon: "ScanText",
    headline: "Move Document Data Into Business Systems With Reviewable Checks",
    summary: "Build OCR and document workflows that extract suitable fields, validate them and route uncertain results for review.",
    metaDescription: "Document and OCR automation for invoices, forms and PDFs with field validation, human review and structured system handoff.",
    keywords: ["OCR automation services", "document processing automation", "invoice data extraction", "PDF automation"],
    overview: [
      "Document automation can classify supported files, extract text and prepare structured fields for a downstream workflow. Results depend on document quality, layout and language, so we assess representative samples and define confidence checks before proposing automation.",
      "Critical or uncertain fields can be sent to a review queue rather than accepted silently. Verified values can then be exported to a spreadsheet or connected application through an approved integration.",
    ],
    capabilities: [
      { title: "OCR assessment", description: "Review sample documents for legibility and extraction suitability." },
      { title: "Field validation", description: "Check formats, required values and business rules." },
      { title: "Human review queues", description: "Flag low-confidence or exceptional results for confirmation." },
      { title: "Structured handoff", description: "Prepare verified data for a spreadsheet or connected system." },
    ],
    useCases: ["Invoice and receipt capture", "Application and form processing", "Document indexing and search"],
  },
  {
    slug: "crm-erp-automation",
    title: "CRM and ERP Automation",
    icon: "Database",
    headline: "Connect CRM and ERP Workflows Without Losing Data Ownership",
    summary: "Automate suitable CRM and ERP handoffs using supported interfaces, validation and clear exception handling.",
    metaDescription: "CRM and ERP automation for lead, inventory, billing and reporting handoffs using supported APIs and business rules.",
    keywords: ["CRM automation services", "ERP automation services", "ERPNext workflow automation", "CRM ERP integration"],
    overview: [
      "CRM and ERP automation can reduce duplicate entry and keep teams aligned when the systems expose supported interfaces. We review the software version, roles, data ownership, available APIs and current process before defining what should synchronize and which system remains authoritative.",
      "Typical work includes lead capture, order and inventory updates, billing handoffs and operational reports. We validate mappings, permissions and failure recovery so duplicate or incomplete records can be identified instead of silently propagated.",
    ],
    capabilities: [
      { title: "Lead and customer handoffs", description: "Route approved enquiry data into CRM records and tasks." },
      { title: "ERPNext and Frappe workflows", description: "Support suitable workflow customization and integrations." },
      { title: "Data synchronization", description: "Map fields and define which system owns each value." },
      { title: "Operational reporting", description: "Prepare consistent views from connected business data." },
    ],
    useCases: ["Website enquiries into a CRM", "Order and inventory synchronization", "Invoice status and management reports"],
  },
  {
    slug: "robotic-process-automation",
    title: "Robotic Process Automation",
    icon: "Cpu",
    headline: "Automate Suitable Repetitive Tasks With Checks and Human Oversight",
    summary: "Assess rule-based tasks and choose API-first or interface-based automation where it is stable and authorized.",
    metaDescription: "Robotic process automation assessment and implementation for suitable repetitive tasks with approvals and exception handling.",
    keywords: ["robotic process automation services", "RPA business process automation", "automate repetitive computer tasks", "RPA implementation"],
    overview: [
      "RPA can imitate repeatable steps in an application interface, but it may be fragile when screens or access rules change. We first check whether an API, webhook or structured export provides a more reliable alternative and assess whether the task is stable enough to automate.",
      "Where interface-based automation is appropriate and permitted, the design includes monitored runs, safe stopping conditions and a human route for exceptions. We do not recommend unattended automation for decisions that require judgment or authorization.",
    ],
    capabilities: [
      { title: "Suitability assessment", description: "Review task stability, frequency, risk and system access." },
      { title: "API-first alternatives", description: "Compare interface automation with supported integrations." },
      { title: "Run monitoring", description: "Record outcomes and surface failed or unexpected steps." },
      { title: "Human checkpoints", description: "Require review for exceptions and consequential actions." },
    ],
    useCases: ["Routine data transfer between approved systems", "Repeatable back-office checks", "Assisted document and record processing"],
  },
  {
    slug: "custom-automation-solutions",
    title: "Custom Automation Solutions",
    icon: "Puzzle",
    headline: "A Practical Automation Plan Built Around Your Business",
    summary: "Combine software, integrations and AI only where they fit your process, data, budget and operating model.",
    metaDescription: "Custom business automation solutions designed around existing applications, approvals, data controls and operational needs.",
    keywords: ["custom automation solutions", "enterprise automation development", "business automation company Pune", "automation consulting"],
    overview: [
      "Some operational challenges span several tools and do not fit a single off-the-shelf workflow. We work with your team to understand the process, identify suitable automation opportunities and separate deterministic rules from work that needs human judgment.",
      "The resulting plan can combine application development, Python, n8n, AI services and existing business systems where those tools are a good fit. Scope, access, data handling, support and any third-party requirements are agreed before implementation begins.",
    ],
    capabilities: [
      { title: "Opportunity assessment", description: "Prioritize workflows by effort, risk and business relevance." },
      { title: "Solution architecture", description: "Choose components that match your current systems and team." },
      { title: "Phased delivery", description: "Start with a clear scope and expand after reviewing outcomes." },
      { title: "Handover and support", description: "Document operation, ownership and maintenance expectations." },
    ],
    useCases: ["Cross-department workflow coordination", "Legacy and modern system integration", "A phased automation roadmap"],
  },
];

export function getAutomationServicePage(slug: string): AutomationServicePage | undefined {
  return automationServicePages.find((service) => service.slug === slug);
}
