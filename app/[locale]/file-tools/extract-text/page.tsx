import initTranslations from '@/app/i18n';
import ExtractTextClient from "./client";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['extract-text']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/extract-text",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/extract-text",
    },
  };
}

export default function ExtractTextPage() {
  return <ExtractTextClient />;
}
