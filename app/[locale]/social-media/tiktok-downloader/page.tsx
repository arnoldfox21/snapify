import type { Metadata } from "next";
import TiktokDownloaderClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "TikTok Downloader | Download Video without Watermark",
  description: "Download TikTok videos without watermark in HD. Fast, free, and unlimited TikTok video downloader. Supports MP4 format.",
  keywords: ["tiktok downloader", "tiktok no watermark", "download tiktok video", "save tiktok", "tiktok connect", "tiktok saver"],
  alternates: {
    canonical: "/social-media/tiktok-downloader",
  },
  openGraph: {
    title: `TikTok Downloader | ${APP_NAME}`,
    description: "Download TikTok videos without watermark. High quality and unlimited downloads.",
    url: "/social-media/tiktok-downloader",
  },
};

export default function TiktokDownloaderPage() {
  return <TiktokDownloaderClient />;
}
