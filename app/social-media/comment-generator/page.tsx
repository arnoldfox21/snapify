import type { Metadata } from "next";
import CommentGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Comment Generator | Smart Social Media Replies",
  description: "Generate thoughtful and engaging comments for social media posts. Perfect for engagement pods, community management, and quick replies.",
  keywords: ["comment generator", "ai comments", "auto reply", "instagram comments", "linkedin comments", "engagement tool"],
  alternates: {
    canonical: "/social-media/comment-generator",
  },
  openGraph: {
    title: `AI Comment Generator | ${APP_NAME}`,
    description: "Generate authentic, engaging comments for any social media post in seconds.",
    url: "/social-media/comment-generator",
  },
};

export default function CommentGeneratorPage() {
  return <CommentGeneratorClient />;
}
