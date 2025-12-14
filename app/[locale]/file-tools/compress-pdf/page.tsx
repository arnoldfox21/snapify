import initTranslations from '@/app/i18n';
import CompressPdfClient from "./client";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['compress-pdf']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/compress-pdf",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/compress-pdf",
    },
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function CompressPdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['compress-pdf', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['compress-pdf', 'common']} resources={resources}>
      <CompressPdfClient />
    </TranslationsProvider>
  );
}
