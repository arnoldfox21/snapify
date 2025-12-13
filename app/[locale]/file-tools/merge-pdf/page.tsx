import type { Metadata } from "next";
import MergePdfClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Merge PDF | Combine Multiple PDFs Online",
  description: "Free online PDF merger. Combine multiple PDF documents into a single file. Drag and drop to reorder pages. Secure and fast.",
  keywords: ["merge pdf", "combine pdf", "join pdf files", "pdf binder", "merge pdf online free", "pdf joiner"],
  alternates: {
    canonical: "/file-tools/merge-pdf",
  },
  openGraph: {
    title: `Merge PDF | ${APP_NAME}`,
    description: "Combine multiple PDF documents into a single file with our easy-to-use Merger tool.",
    url: "/file-tools/merge-pdf",
  },
};

export default function MergePdfPage() {
  return <MergePdfClient />;
}
