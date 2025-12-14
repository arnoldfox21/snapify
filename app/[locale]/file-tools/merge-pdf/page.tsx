import initTranslations from '@/app/i18n';
import MergePdfClient from "./client";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['merge-pdf']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/merge-pdf",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/merge-pdf",
    },
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function MergePdfPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['merge-pdf', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['merge-pdf', 'common']} resources={resources}>
      <MergePdfClient />
    </TranslationsProvider>
  );
}
