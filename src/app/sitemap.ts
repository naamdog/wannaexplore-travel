import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { tours } from "@/data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [
    "",
    "/tours",
    "/itinerary-builder",
    "/hotel-verification",
    "/about",
    "/contact",
  ].map((p) => ({
    url: `${site.url}${p}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.8,
  }));

  const tourPages = tours.map((t) => ({
    url: `${site.url}/tours/${t.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...pages, ...tourPages];
}
