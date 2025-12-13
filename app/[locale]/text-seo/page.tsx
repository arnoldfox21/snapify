import initTranslations from "@/app/i18n";
import TextSeoClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }): Promise<Metadata> {
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: `${t('pages.text_seo.badge')} - Snapify`,
    description: t('pages.text_seo.hero_desc'),
  };
}

export default async function TextSeoPage() {
  return <TextSeoClient />;
}