import type { Metadata } from "next";
import CaptionGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "AI Caption Generator | Instagram & TikTok Captions",
  description: "Generate engaging captions for Instagram, TikTok, Facebook, and LinkedIn using AI. Boost your engagement with creative, tailored captions.",
  keywords: ["caption generator", "instagram caption", "tiktok caption", "ai writer", "social media captions", "auto caption"],
  alternates: {
    canonical: "/social-media/caption-generator",
  },
  openGraph: {
    title: `AI Caption Generator | ${APP_NAME}`,
    description: "Create viral captions for your social media posts instantly with AI.",
    url: "/social-media/caption-generator",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function CaptionGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'caption-generator']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'caption-generator']} resources={resources}>
      <CaptionGeneratorClient />
    </TranslationsProvider>
  );
}
