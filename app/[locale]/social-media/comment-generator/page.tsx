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

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function CommentGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'comment-generator']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'comment-generator']} resources={resources}>
      <CommentGeneratorClient />
    </TranslationsProvider>
  );
}
