import type { Industry } from "./types";

export const industries: Industry[] = [
  {
    slug: "retail-ecommerce",
    title: "Retail & E-commerce",
    icon: "ShoppingCart",
    summary: "Online stores, billing, stock control and customer engagement tools that connect physical counters with digital sales channels.",
    needs: ["Accurate stock across stores and online channels", "Fast billing and GST-ready invoices", "Customer loyalty and repeat purchases", "Order, return and delivery tracking"],
    howWeHelp:
      "We build e-commerce websites, POS and billing systems, and inventory platforms that share one source of truth, so stock, orders and customer data stay consistent whether a sale happens at the counter or online.",
    relatedSolutions: ["billing-pos-software", "retail-management-software", "inventory-management-software"],
  },
  {
    slug: "education",
    title: "Education",
    icon: "GraduationCap",
    summary: "Digital administration for schools, colleges, libraries and coaching institutes, from admissions and fees to attendance and results.",
    needs: ["Admissions, fee collection and receipts", "Student attendance and timetables", "Parent and student communication", "Examinations, results and reports"],
    howWeHelp:
      "We develop school, coaching and library management systems with role-based portals for administrators, teachers, students and parents, plus WhatsApp and SMS notifications that keep everyone informed.",
    relatedSolutions: ["school-management-software", "coaching-management-software", "library-management-software"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: "Stethoscope",
    summary: "Appointment, patient record and clinic workflow tools that help healthcare providers reduce paperwork and improve patient experience.",
    needs: ["Online appointment booking and reminders", "Secure patient records and history", "Billing and payment tracking", "Staff schedules and clinic operations"],
    howWeHelp:
      "We create appointment systems, clinic management dashboards and document-processing tools with access controls designed around the sensitivity of health information.",
    relatedSolutions: ["appointment-management-software", "billing-pos-software", "hrms-software"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    icon: "Building2",
    summary: "Lead, property inventory and site-visit management for developers, brokers and channel partners handling high-volume enquiries.",
    needs: ["Capturing leads from portals and ads", "Timely follow-ups and site-visit scheduling", "Unit availability and booking status", "Broker and channel partner tracking"],
    howWeHelp:
      "We build real estate CRMs that pull enquiries into one pipeline, automate follow-up reminders and show live unit availability, helping sales teams respond faster and lose fewer leads.",
    relatedSolutions: ["real-estate-crm", "crm-software"],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: "Factory",
    summary: "Production planning, raw-material tracking and quality workflows that bring visibility to the shop floor and the back office.",
    needs: ["Bill of materials and production planning", "Raw material and finished goods inventory", "Quality checks and job-work tracking", "Costing and dispatch reports"],
    howWeHelp:
      "We implement custom and ERPNext-based manufacturing ERP systems that connect purchase, production, inventory and accounts, giving owners clear, real-time reports on what is being made and what it costs.",
    relatedSolutions: ["manufacturing-erp", "erp-software", "inventory-management-software"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    icon: "Truck",
    summary: "Shipment tracking, fleet coordination and warehouse workflows that keep goods, drivers and customers in sync.",
    needs: ["Shipment and delivery status tracking", "Warehouse inward and outward movement", "Driver and vehicle scheduling", "Proof of delivery and customer updates"],
    howWeHelp:
      "We develop warehouse and dispatch management tools, mobile apps for field staff and API integrations with carriers, so status updates reach customers automatically instead of by phone call.",
    relatedSolutions: ["inventory-management-software", "service-management-software", "erp-software"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    icon: "Hotel",
    summary: "Booking, guest communication and billing tools for hotels, restaurants, cafés and event venues.",
    needs: ["Reservations and table or room availability", "Guest communication and feedback", "Fast billing and order management", "Housekeeping and staff coordination"],
    howWeHelp:
      "We build booking websites, POS and billing systems, and guest messaging automation that help hospitality teams handle busy periods smoothly and deliver a consistent guest experience.",
    relatedSolutions: ["appointment-management-software", "billing-pos-software", "hrms-software"],
  },
  {
    slug: "fitness-wellness",
    title: "Fitness & Wellness",
    icon: "Dumbbell",
    summary: "Membership, attendance, trainer scheduling and renewal reminders for gyms, studios, spas and wellness centres.",
    needs: ["Membership plans and renewals", "Check-ins and attendance", "Trainer and class scheduling", "Payment reminders and collections"],
    howWeHelp:
      "We create gym and studio management systems with automated renewal reminders, member apps and payment integrations, reducing missed renewals and manual follow-ups.",
    relatedSolutions: ["gym-management-software", "appointment-management-software", "billing-pos-software"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    icon: "Briefcase",
    summary: "Client, project and document workflows for consultants, agencies, CA firms, legal practices and service providers.",
    needs: ["Client onboarding and document collection", "Task, deadline and compliance tracking", "Time tracking and invoicing", "Secure document sharing"],
    howWeHelp:
      "We build client portals, task and compliance trackers and document automation tools that remove repetitive admin work and give partners a clear view of every engagement.",
    relatedSolutions: ["crm-software", "service-management-software", "appointment-management-software"],
  },
  {
    slug: "startups",
    title: "Startups",
    icon: "Rocket",
    summary: "MVPs, SaaS products and scalable architecture for founders who need to validate ideas quickly without accumulating technical debt.",
    needs: ["Fast, focused MVP development", "Scalable SaaS architecture", "Subscriptions and payment integration", "Product analytics and iteration"],
    howWeHelp:
      "We help founders turn ideas into working products, starting with a focused MVP built on a modern stack, then iterating based on real user feedback as the product grows.",
    relatedSolutions: ["crm-software", "service-management-software"],
  },
  {
    slug: "small-medium-businesses",
    title: "Small & Medium Businesses",
    icon: "Store",
    summary: "Affordable websites, billing, CRM and automation that replace spreadsheets and paper registers with dependable digital systems.",
    needs: ["Replacing spreadsheets and paper registers", "Affordable, phased digital adoption", "Simple tools staff can learn quickly", "Reliable support after launch"],
    howWeHelp:
      "We start with the process that costs you the most time, digitize it with a practical, budget-friendly solution and extend the system step by step as your business grows.",
    relatedSolutions: ["billing-pos-software", "crm-software", "inventory-management-software", "hrms-software"],
  },
  {
    slug: "finance-business-services",
    title: "Finance & Business Services",
    icon: "Landmark",
    summary: "Document processing, reporting automation and secure client portals for finance teams, NBFCs, accountants and advisory firms.",
    needs: ["Extracting data from invoices and statements", "Automated reconciliation and reporting", "Client and loan application tracking", "Strong access control and audit trails"],
    howWeHelp:
      "We build OCR and intelligent document processing pipelines, automated reports and secure dashboards that cut manual data entry and make financial information easier to review.",
    relatedSolutions: ["crm-software", "erp-software", "service-management-software"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
