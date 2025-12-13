import type { Metadata } from "next";
import CompressImageClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Compress Image | Reduce JPG, PNG, WebP Size Online",
  description: "Free online image compressor. Optimize your images for web without losing quality. Supports JPG, PNG, and WebP formats. Secure local processing.",
  keywords: ["image compressor", "compress jpeg", "compress png", "reduce image size", "optimize images", "online photo compressor"],
  alternates: {
    canonical: "/file-tools/compress-image",
  },
  openGraph: {
    title: `Compress Image | ${APP_NAME}`,
    description: "Compress your images efficiently while maintaining quality. Fast, free, and secure.",
    url: "/file-tools/compress-image",
  },
};

export default function CompressImagePage() {
  return <CompressImageClient />;
}
