import initTranslations from '@/app/i18n';
import PdfProtectorClient from './client';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['pdf-protector']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: '/file-tools/pdf-protector'
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      type: 'website',
    }
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function PdfProtectorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['pdf-protector', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['pdf-protector', 'common']} resources={resources}>
      <PdfProtectorClient />
    </TranslationsProvider>
  );
}
