import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/menu",
    "/hakkimizda",
    "/konseptimiz",
    "/franchise",
    "/iletisim",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: p === "/menu" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
