import type { Metadata } from "next";
import UrlExtractorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "URL Extractor | Extract Links from Text",
  description: "Extract URLs, links, and emails from any text block. Copy valid URLs instantly. Useful for SEO audits and data cleaning.",
  keywords: ["url extractor", "link extractor", "extract urls", "find links", "email extractor", "seo tools"],
  alternates: {
    canonical: "/text-seo/url-extractor",
  },
  openGraph: {
    title: `URL Extractor | ${APP_NAME}`,
    description: "Extract all URLs and links from your text automatically.",
    url: "/text-seo/url-extractor",
  },
};

export default function UrlExtractorPage() {
  return <UrlExtractorClient />;
}
