import initTranslations from '@/app/i18n';
import QrCodeGeneratorClient from './client';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['common', 'qr-generator']);

  return {
    title: t('meta_title', { ns: 'qr-generator' }),
    description: t('meta_desc', { ns: 'qr-generator' }),
    keywords: t('meta_keywords', { ns: 'qr-generator' }),
    alternates: {
      canonical: '/file-tools/qr-generator'
    },
    openGraph: {
      title: t('meta_og_title', { ns: 'qr-generator' }),
      description: t('meta_og_desc', { ns: 'qr-generator' }),
      type: 'website',
    }
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function QrCodeGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'qr-generator']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'qr-generator']} resources={resources}>
      <QrCodeGeneratorClient />
    </TranslationsProvider>
  );
}
