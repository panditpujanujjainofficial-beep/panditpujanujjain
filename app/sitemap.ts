import type { MetadataRoute } from "next";
import { pujas } from "@/app/data/pujan";

const baseUrl = "https://www.panditpujanujjain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/services", "/guide", "/gallery", "/blog", "/contact"];
  const pujaRoutes = pujas.map((puja) => `/pujan/${puja.id}`);

  return [...staticRoutes, ...pujaRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/pujan/") ? 0.7 : 0.8,
  }));
}
