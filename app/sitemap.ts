import { MetadataRoute } from "next";
import { ALL_TOOLS } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://snapify.cloud";
  const locales = ['en', 'id'];
  const defaultLocale = 'en';

  const baseRoutes = [
    "",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/cookies",
    "/news",
    "/file-tools",
    "/text-seo",
    "/developer",
    "/developer",
    "/creator-studio",
  ];

  let sitemapEntries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const localePrefix = locale === defaultLocale ? '' : `/${locale}`;

    const baseEntries = baseRoutes.map((route) => ({
      url: `${baseUrl}${localePrefix}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "daily" as const : "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    }));

    const toolEntries = ALL_TOOLS.map((tool) => ({
      url: `${baseUrl}${localePrefix}${tool.href}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    }));

    sitemapEntries = [...sitemapEntries, ...baseEntries, ...toolEntries];
  }

  return sitemapEntries;
}
