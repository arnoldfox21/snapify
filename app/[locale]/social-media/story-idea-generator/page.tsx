import type { Metadata } from "next";
import StoryIdeaGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Story Idea Generator | Creative Instagram & Snapchat Stories",
  description: "Get creative ideas for your Instagram and Snapchat stories. Never run out of content with daily prompts and engagement boosters.",
  keywords: ["story ideas", "instagram story generator", "content ideas", "social media prompts", "creative stories", "engagement ideas"],
  alternates: {
    canonical: "/social-media/story-idea-generator",
  },
  openGraph: {
    title: `Story Idea Generator | ${APP_NAME}`,
    description: "Never run out of content ideas. Generate engaging story concepts instantly.",
    url: "/social-media/story-idea-generator",
  },
};

export default function StoryIdeaGeneratorPage() {
  return <StoryIdeaGeneratorClient />;
}
