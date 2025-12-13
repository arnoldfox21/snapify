import initTranslations from "@/app/i18n";
import FileToolsClient from "./client";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: `${t('pages.file_tools.badge')} - Snapify`,
    description: t('pages.file_tools.hero_desc'),
  };
}

export default async function FileToolsPage() {
  return <FileToolsClient />;
}

