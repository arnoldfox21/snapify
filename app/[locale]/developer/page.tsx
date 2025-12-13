import initTranslations from "@/app/i18n";
import DeveloperClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: `${t('pages.developer.badge')} - Snapify`,
    description: t('pages.developer.hero_desc'),
  };
}

export default async function DeveloperPage() {
  return <DeveloperClient />;
}