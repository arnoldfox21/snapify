import initTranslations from '@/app/i18n';
import CompressImageClient from "./client";
import { Metadata } from 'next';

import TranslationsProvider from '@/components/TranslationsProvider';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['compress-image']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/compress-image",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/compress-image",
    },
  };
}

export default async function CompressImagePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['compress-image', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['compress-image', 'common']} resources={resources}>
      <CompressImageClient />
    </TranslationsProvider>
  );
}
