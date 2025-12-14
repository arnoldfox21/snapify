import initTranslations from '@/app/i18n';
import ImageBase64Client from './client';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['image-base64']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/image-base64",
    },
    openGraph: {
      title: t('meta.title'),
      description: t('meta.description'),
      url: "/file-tools/image-base64",
    },
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function ImageBase64Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['image-base64', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['image-base64', 'common']} resources={resources}>
      <ImageBase64Client />
    </TranslationsProvider>
  );
}
