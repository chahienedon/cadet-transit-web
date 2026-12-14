import type { MetadataRoute } from "next";
import { postSlugs } from "@/content/blog";
import { serviceSlugs } from "@/content/services";
import { localeMeta, locales } from "@/i18n/config";
import { site } from "@/lib/site";

const routes = [
  "",
  "/about",
  "/offer",
  "/services",
  ...serviceSlugs.map((s) => `/services/${s}`),
  "/trade-tools",
  "/trade-tools/cost-calculator",
  "/trade-tools/shipment-tracking",
  "/trade-tools/incoterms",
  "/trade-tools/customs-checklist",
  "/trade-tools/glossary",
  "/trade-tools/consultation-request",
  "/blog",
  ...postSlugs.map((s) => `/blog/${s}`),
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((path) =>
    locales.map((l) => ({
      url: `${site.url}/${l}${path}`,
      changeFrequency: path.startsWith("/blog") ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.split("/").length > 2 ? 0.6 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((x) => [localeMeta[x].htmlLang, `${site.url}/${x}${path}`])) },
    })),
  );
}
