import type { Metadata } from "next";
import KeywordGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Keyword Generator | SEO Keyword Research Tool",
  description: "Generate high-ranking SEO keywords for your content using AI. Find long-tail keywords, LSI keywords, and content ideas instantly.",
  keywords: ["keyword generator", "seo tool", "keyword research", "long tail keywords", "content ideas", "ai seo"],
  alternates: {
    canonical: "/text-seo/keyword-generator",
  },
  openGraph: {
    title: `AI Keyword Generator | ${APP_NAME}`,
    description: "Discover profitable SEO keywords with our AI-powered research tool.",
    url: "/text-seo/keyword-generator",
  },
};

export default function KeywordGeneratorPage() {
  return <KeywordGeneratorClient />;
}
