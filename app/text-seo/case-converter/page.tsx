import type { Metadata } from "next";
import CaseConverterClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Case Converter | Uppercase, Lowercase, Title Case, CamelCase",
  description: "Convert text between Uppercase, Lowercase, Title Case, Sentence Case, CamelCase, and more. Simple and free online text converter.",
  keywords: ["case converter", "text converter", "uppercase generator", "lowercase generator", "title case", "camel case", "free text tools"],
  alternates: {
    canonical: "/text-seo/case-converter",
  },
  openGraph: {
    title: `Case Converter | ${APP_NAME}`,
    description: "Easily convert text case: uppercase, lowercase, title case, and more.",
    url: "/text-seo/case-converter",
  },
};

export default function CaseConverterPage() {
  return <CaseConverterClient />;
}
