import type { Metadata } from "next";
import RemoveDuplicatesClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Remove Duplicate Lines | Clean Text Lists Online",
  description: "Remove duplicate lines from text instantly. dedup your lists, emails, or data sets. Fast, free, and secure client-side processing.",
  keywords: ["remove duplicates", "deduplicate list", "remove duplicate lines", "unique text", "clean list", "text cleaner"],
  alternates: {
    canonical: "/text-seo/remove-duplicates",
  },
  openGraph: {
    title: `Remove Duplicates | ${APP_NAME}`,
    description: "Clean your text and lists by removing duplicate lines instantly.",
    url: "/text-seo/remove-duplicates",
  },
};

export default function RemoveDuplicatesPage() {
  return <RemoveDuplicatesClient />;
}
