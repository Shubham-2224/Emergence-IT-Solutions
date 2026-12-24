import type { IconName } from "@/lib/icons";

export interface TitledText {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  /** Short name used in navigation and cards, e.g. "Website Development". */
  title: string;
  icon: IconName;
  /** Navigation grouping used by the Services dropdown. */
  group: "Build" | "Intelligence" | "Platform" | "Experience";
  /** Unique H1 headline for the service page. */
  headline: string;
  /** Card description (20–30 words). */
  summary: string;
  /** SEO meta description (140–160 characters). */
  metaDescription: string;
  keywords: string[];
  /** Two or three overview paragraphs. */
  overview: string[];
  capabilities: TitledText[];
  benefits: TitledText[];
  /** Five service-specific delivery steps. */
  process: TitledText[];
  /** Technology names, matching `name` values in data/technologies.ts. */
  technologies: string[];
  faqs: FAQ[];
  /** Related business-solution slugs from data/solutions.ts. */
  relatedSolutions: string[];
}

export type PreviewTone = "blue" | "green" | "amber" | "slate";

export interface DashboardPreview {
  title: string;
  metrics: { label: string; value: string; trend: string }[];
  chartLabel: string;
  /** 7–12 values between 10 and 100, drawn as bars. */
  chart: number[];
  listTitle: string;
  rows: { primary: string; secondary: string; status: string; tone: PreviewTone }[];
}

export interface Solution {
  slug: string;
  title: string;
  icon: IconName;
  /** Unique H1 headline for the solution page. */
  headline: string;
  /** Card description (20–30 words). */
  summary: string;
  metaDescription: string;
  keywords: string[];
  challenges: TitledText[];
  /** Two paragraphs describing the proposed software solution. */
  solution: string[];
  features: TitledText[];
  customization: string[];
  benefits: TitledText[];
  preview: DashboardPreview;
  /** Related service slugs from data/services.ts. */
  relatedServices: string[];
  /** Related industry slugs from data/industries.ts. */
  industries: string[];
}

export interface Industry {
  slug: string;
  title: string;
  icon: IconName;
  summary: string;
  needs: string[];
  howWeHelp: string;
  relatedSolutions: string[];
}

export interface Technology {
  name: string;
  /** Key in data/brand-logos.ts; when absent a monogram tile is shown. */
  logo?: string;
  monogram?: string;
  color?: string;
}

export interface TechnologyCategory {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  items: Technology[];
}

export type ProjectCategory = "Websites" | "Business Software" | "AI & Automation" | "Analytics";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  description: string;
  overview: string[];
  features: string[];
  technologies: string[];
  status: "Concept Demo" | "Prototype" | "In Development";
  /** Visual style key used by the original SVG illustration. */
  visual: "website" | "crm" | "erp" | "attendance" | "library" | "chatbot" | "analytics" | "ecommerce";
  relatedService: string;
}
