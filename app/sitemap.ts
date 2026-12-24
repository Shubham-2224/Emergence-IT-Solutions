import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { solutions } from "@/data/solutions";
import { projects } from "@/data/portfolio";
import { automationServicePages } from "@/data/automation";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/services/", 0.9),
    page("/solutions/", 0.9),
    page("/automation/", 0.9),
    page("/about/", 0.7),
    page("/industries/", 0.7),
    page("/technologies/", 0.6),
    page("/portfolio/", 0.6),
    page("/contact/", 0.8),
    ...services.map((s) => page(`/services/${s.slug}/`, 0.8)),
    ...solutions.map((s) => page(`/solutions/${s.slug}/`, 0.8)),
    ...automationServicePages.map((s) => page(`/automation/${s.slug}/`, 0.8)),
    ...projects.map((p) => page(`/portfolio/${p.slug}/`, 0.5)),
    page("/privacy-policy/", 0.2, "yearly"),
    page("/terms/", 0.2, "yearly"),
  ];
}
