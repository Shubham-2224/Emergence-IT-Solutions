import type { FAQ, TitledText } from "./types";
import type { IconName } from "@/lib/icons";

export const whyChooseUs: (TitledText & { icon: IconName })[] = [
  { icon: "Puzzle", title: "Customized Software Solutions", description: "Every system is designed around your workflows, not a one-size-fits-all template." },
  { icon: "Wallet", title: "Affordable Development Options", description: "Phased delivery and right-sized scope keep projects practical for growing businesses." },
  { icon: "Layers", title: "Modern Technology Stack", description: "Proven frameworks like Next.js, Python and ERPNext that are well supported and easy to maintain." },
  { icon: "MessagesSquare", title: "Transparent Communication", description: "Clear estimates, regular progress updates and direct access to the person building your software." },
  { icon: "Network", title: "Scalable Software Architecture", description: "Clean, modular foundations that grow with your users, data and business requirements." },
  { icon: "ShieldCheck", title: "Security-Focused Development", description: "Role-based access, input validation and secure coding practices built in from day one." },
  { icon: "HeartHandshake", title: "Customer-Centric Approach", description: "We focus on the business outcome you need, and explain technical decisions in plain language." },
  { icon: "LifeBuoy", title: "Reliable Technical Support", description: "Post-launch support, bug fixes and enhancements so your software keeps working as you grow." },
  { icon: "Handshake", title: "Flexible Engagement Models", description: "Fixed-scope projects, phased milestones or ongoing support, whichever suits your needs." },
  { icon: "Globe", title: "Remote Collaboration", description: "Based in Pune and working with clients across India and internationally through online collaboration." },
];

export const developmentProcess: (TitledText & { icon: IconName })[] = [
  { icon: "MessagesSquare", title: "Consultation", description: "We discuss your business, goals and challenges to understand what success looks like." },
  { icon: "ClipboardList", title: "Requirement Analysis", description: "We document features, users, workflows and integrations to define a clear project scope." },
  { icon: "PenTool", title: "Design & Planning", description: "We create wireframes, interface designs and a technical plan with milestones and estimates." },
  { icon: "CodeXml", title: "Development", description: "We build in iterative milestones and share regular demos so you can give feedback early." },
  { icon: "TestTubes", title: "Testing", description: "We test functionality, responsiveness, performance and security before anything goes live." },
  { icon: "Rocket", title: "Deployment & Support", description: "We launch, train your team and provide ongoing maintenance and enhancements." },
];

export const homeFaqs: FAQ[] = [
  {
    question: "What services does Emergence IT Solutions provide?",
    answer:
      "We provide website development, custom software, SaaS applications, ERP and CRM development, business management software, mobile apps, AI and generative AI solutions, business automation, API integrations, cloud deployment, data analytics, UI/UX design and ongoing maintenance.",
  },
  {
    question: "How much does a website or software project cost?",
    answer:
      "Cost depends on scope, features, integrations and timelines. After a short requirement discussion we share a transparent estimate. We offer options for different budgets, including phased delivery where you start with the most important features first.",
  },
  {
    question: "How long does it take to build a project?",
    answer:
      "A business website typically takes a few weeks, while custom software, ERP or SaaS projects depend on complexity and are planned in milestones. We confirm a realistic timeline after understanding your requirements, and share progress regularly.",
  },
  {
    question: "Can the software be customized for my business processes?",
    answer:
      "Yes. Customization is at the core of what we do. Workflows, user roles, forms, reports, branding and integrations are designed around how your business actually operates.",
  },
  {
    question: "Do you provide maintenance and support after launch?",
    answer:
      "Yes. We offer post-launch support including bug fixes, security updates, performance improvements and new features. Support can be arranged per request or as an ongoing maintenance arrangement.",
  },
  {
    question: "Do you work with clients outside Pune and outside India?",
    answer:
      "Yes. We are based in Pune and work remotely with clients across India and internationally using video calls, shared project boards and regular progress demos.",
  },
  {
    question: "How do I start a project enquiry?",
    answer:
      "Fill in the enquiry form on our Contact page. It prepares a formatted project message that you can send to us on WhatsApp or by email. We will then reply to discuss your requirements.",
  },
];
