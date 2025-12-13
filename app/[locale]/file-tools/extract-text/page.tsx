import type { Metadata } from "next";
import ExtractTextClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Extract Text from PDF | Copy/Paste PDF Content",
  description: "Free online PDF text extractor. Pull text from PDF documents easily. No installation required. Perfect for grabbing content from unselectable PDFs.",
  keywords: ["extract text pdf", "pdf to text", "copy pdf text", "read pdf text", "ocr pdf online", "pdf scraper"],
  alternates: {
    canonical: "/file-tools/extract-text",
  },
  openGraph: {
    title: `PDF Text Extractor | ${APP_NAME}`,
    description: "Pull selectable text content from any PDF document. Fast and secure processing.",
    url: "/file-tools/extract-text",
  },
};

export default function ExtractTextPage() {
  return <ExtractTextClient />;
}
