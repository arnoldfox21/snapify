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

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function ExtractTextPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['extract-text', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['extract-text', 'common']} resources={resources}>
      <ExtractTextClient />
    </TranslationsProvider>
  );
}
