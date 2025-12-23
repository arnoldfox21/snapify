import type { Metadata } from "next";
import HashtagGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hashtag Generator | Trending Tags for Instagram & TikTok",
  description: "Find the best hashtags for your niche. Generate trending and relevant hashtags to maximize your reach on Instagram, TikTok, and Twitter.",
  keywords: ["hashtag generator", "instagram tags", "trending hashtags", "tiktok hashtags", "viral tags", "social media growth"],
  alternates: {
    canonical: "/social-media/hashtag-generator",
  },
  openGraph: {
    title: `Hashtag Generator | ${APP_NAME}`,
    description: "Boost your reach with AI-generated trending hashtags for your content.",
    url: "/social-media/hashtag-generator",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function HashtagGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'hashtag-generator']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'hashtag-generator']} resources={resources}>
      <HashtagGeneratorClient />
    </TranslationsProvider>
  );
}
