import type { Metadata } from "next";
import RegexGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Regex Generator | Generate Regular Expressions",
  description: "Generate regular expressions using plain English with AI. Explain and test your regex patterns instantly.",
  keywords: ["regex generator", "ai regex", "regular expression builder", "regex explainer", "regex tester", "developer tools"],
  alternates: {
    canonical: "/developer/regex-generator",
  },
  openGraph: {
    title: `AI Regex Generator | ${APP_NAME}`,
    description: "Create and understand regular expressions using natural language.",
    url: "/developer/regex-generator",
  },
};

export default function RegexGeneratorPage() {
  return <RegexGeneratorClient />;
}
