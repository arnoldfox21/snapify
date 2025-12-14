import initTranslations from "@/app/i18n";
import QrScannerClient from './client';
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Using minimal namespace for now or 'common' if they have it.
  const { t } = await initTranslations(locale, ['common', 'qr-scanner']);

  return {
    title: t('meta_title', { ns: 'qr-scanner' }),
    description: t('meta_desc', { ns: 'qr-scanner' }),
    keywords: t('meta_keywords', { ns: 'qr-scanner' })
  };
}

import TranslationsProvider from '@/components/TranslationsProvider';

export default async function QrScannerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common', 'qr-scanner']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common', 'qr-scanner']} resources={resources}>
      <QrScannerClient />
    </TranslationsProvider>
  );
}
