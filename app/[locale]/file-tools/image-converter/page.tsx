import initTranslations from '@/app/i18n';
import ImageConverterClient from "./client";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['image-converter']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/image-converter",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/image-converter",
    },
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function ImageConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['image-converter', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['image-converter', 'common']} resources={resources}>
      <ImageConverterClient />
    </TranslationsProvider>
  );
}
