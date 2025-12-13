import initTranslations from "@/app/i18n";
import SocialMediaClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: `${t('pages.social_media.badge')} - Snapify`,
    description: t('pages.social_media.hero_desc'),
  };
}

export default async function SocialMediaPage() {
  return <SocialMediaClient />;
}

