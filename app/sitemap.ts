import { MetadataRoute } from "next";
import { ALL_TOOLS } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://snapify.cloud";
  const locales = ['en', 'id'];
  const defaultLocale = 'en';

  // Base routes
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
    "/social-media",
  ];

  let sitemapEntries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const localePrefix = locale === defaultLocale ? '' : `/${locale}`;

    // Add base routes for this locale
    const baseEntries = baseRoutes.map((route) => ({
      url: `${baseUrl}${localePrefix}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "daily" as const : "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    }));

    // Add tool routes for this locale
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
