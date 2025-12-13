import type { Metadata } from "next";
import ScriptGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Script Generator | Video Scripts for YouTube & TikTok",
  description: "Generate compelling scripts for YouTube videos, TikToks, Reels, and Shorts. Structure your content with hooks, body, and CTAs using AI.",
  keywords: ["script generator", "video script", "youtube script writer", "tiktok script", "ai script writer", "content creator tools"],
  alternates: {
    canonical: "/social-media/script-generator",
  },
  openGraph: {
    title: `AI Script Generator | ${APP_NAME}`,
    description: "Turn your ideas into production-ready video scripts in seconds.",
    url: "/social-media/script-generator",
  },
};

export default function ScriptGeneratorPage() {
  return <ScriptGeneratorClient />;
}
