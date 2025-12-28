import type { Metadata } from "next";
import InstagramDownloaderClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Instagram Downloader | Download Video, Reels, Stories",
  description: "Download Instagram videos, Reels, Photos, Stories, and IGTV. High quality MP4/JPG downloads. No login required, free and fast.",
  keywords: ["instagram downloader", "download instagram reels", "ig saver", "instagram story download", "save instagram photos", "online ig downloader"],
  alternates: {
    canonical: "/social-media/instagram-downloader",
  },
  openGraph: {
    title: `Instagram Downloader | ${APP_NAME}`,
    description: "Download Instagram content in HD quality. Reels, Stories, Photos & Videos.",
    url: "/social-media/instagram-downloader",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function InstagramDownloaderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'instagram-downloader']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'instagram-downloader']} resources={resources}>
      <InstagramDownloaderClient />
    </TranslationsProvider>
  );
}
