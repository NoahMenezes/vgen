import type { MetadataRoute } from "next";
import { CASE_STUDIES, SERVICES } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://vgen.studio";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/about",
    "/work",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services") ? 0.9 : 0.7,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = Object.values(SERVICES).map(
    (s) => ({
      url: `${base}${s.href}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const workRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((c) => ({
    url: `${base}/work/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes, ...workRoutes];
}
