import type { MetadataRoute } from "next";
import { config, services } from "@/data/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({ url: `${config.siteUrl}${path}`, changeFrequency: "monthly" as const, priority });
  return [page("/", 1), page("/services", 0.8), ...services.map((s) => page(`/services/${s.slug}`, 0.7))];
}
