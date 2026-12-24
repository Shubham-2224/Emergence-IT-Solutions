import type { Technology, TechnologyCategory } from "./types";

export const technologyCategories: TechnologyCategory[] = [
  {
    slug: "frontend",
    title: "Frontend",
    icon: "MonitorSmartphone",
    description: "Fast, accessible and responsive interfaces for websites, dashboards and web applications.",
    items: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
      { name: "Tailwind CSS", logo: "tailwind" },
    ],
  },
  {
    slug: "backend",
    title: "Backend",
    icon: "Server",
    description: "Secure APIs, business logic and integrations built with proven, well-supported frameworks.",
    items: [
      { name: "Python", logo: "python" },
      { name: "FastAPI", logo: "fastapi" },
      { name: "Flask", logo: "flask" },
      { name: "Django", logo: "django" },
      { name: "Node.js", logo: "nodejs" },
      { name: "Frappe", logo: "frappe" },
    ],
  },
  {
    slug: "database",
    title: "Database",
    icon: "Database",
    description: "Relational, document and in-memory data stores selected to match each application's needs.",
    items: [
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MongoDB", logo: "mongodb" },
      { name: "MySQL", logo: "mysql" },
      { name: "Redis", logo: "redis" },
    ],
  },
  {
    slug: "ai",
    title: "Artificial Intelligence",
    icon: "BrainCircuit",
    description: "Language models, computer vision, OCR and data science tooling for intelligent applications.",
    items: [
      { name: "OpenAI", monogram: "AI", color: "#0F172A" },
      { name: "LangChain", logo: "langchain" },
      { name: "Hugging Face", logo: "huggingface" },
      { name: "OpenCV", logo: "opencv" },
      { name: "PaddleOCR", logo: "paddleocr" },
      { name: "Pandas", logo: "pandas" },
      { name: "NumPy", logo: "numpy" },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    icon: "Cloud",
    description: "Reliable deployment, containerization and automated delivery pipelines.",
    items: [
      { name: "AWS", monogram: "AWS", color: "#232F3E" },
      { name: "Docker", logo: "docker" },
      { name: "Linux", logo: "linux" },
      { name: "GitHub", logo: "github" },
      { name: "GitHub Actions", logo: "githubactions" },
      { name: "Nginx", logo: "nginx" },
      { name: "Vercel", logo: "vercel" },
    ],
  },
  {
    slug: "business-platforms",
    title: "Business Platforms",
    icon: "Layers",
    description: "Platforms and services we integrate for ERP, payments, messaging and real-time apps.",
    items: [
      { name: "ERPNext", logo: "erpnext" },
      { name: "Firebase", logo: "firebase" },
      { name: "Razorpay", logo: "razorpay" },
      { name: "WhatsApp Business API", logo: "whatsapp" },
    ],
  },
];

const allTechnologies = technologyCategories.flatMap((c) => c.items);

/** Find a technology by name; unknown names get a neutral monogram tile. */
export function getTechnology(name: string): Technology {
  return (
    allTechnologies.find((t) => t.name.toLowerCase() === name.toLowerCase()) ?? {
      name,
      monogram: name.replace(/[^A-Za-z0-9 ]/g, "").split(" ").map((w) => w[0]).join("").slice(0, 3).toUpperCase(),
    }
  );
}
