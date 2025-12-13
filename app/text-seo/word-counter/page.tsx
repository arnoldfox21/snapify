import type { Metadata } from "next";
import WordCounterClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Word Counter | Character Count & Reading Time",
  description: "Free online word counter. Count words, characters, sentences, and paragraphs. Estimate reading and speaking time. Real-time analysis.",
  keywords: ["word counter", "character count", "reading time", "text analyzer", "essay checker", "word count tool"],
  alternates: {
    canonical: "/text-seo/word-counter",
  },
  openGraph: {
    title: `Word Counter | ${APP_NAME}`,
    description: "Analyze your text: Word count, character count, reading time, and more.",
    url: "/text-seo/word-counter",
  },
};

export default function WordCounterPage() {
  return <WordCounterClient />;
}
