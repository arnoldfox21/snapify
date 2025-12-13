import type { Metadata } from "next";
import CompressPdfClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Compress PDF | Reduce PDF File Size Online",
  description: "Free online PDF compressor. Reduce PDF file size significantly while maintaining quality. No upload limits, secure local processing.",
  keywords: ["compress pdf", "reduce pdf size", "shrink pdf", "optimize pdf", "online pdf compressor", "pdf size reducer"],
  alternates: {
    canonical: "/file-tools/compress-pdf",
  },
  openGraph: {
    title: `Compress PDF | ${APP_NAME}`,
    description: "Minimize PDF file size for easier sharing and storage. Fast, free, and secure.",
    url: "/file-tools/compress-pdf",
  },
};

export default function CompressPdfPage() {
  return <CompressPdfClient />;
}
