import initTranslations from "@/app/i18n";
import QrScannerClient from './client';
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Using minimal namespace for now or 'common' if they have it.
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: t('qr.scanner.meta_title'),
    description: t('qr.scanner.meta_desc'),
    keywords: t('qr.scanner.meta_keywords')
  };
}

export default function QrScannerPage() {
  return <QrScannerClient />;
}
