import initTranslations from '@/app/i18n';
import QrCodeGeneratorClient from './client';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['common']);

  return {
    title: t('qr.generator.meta_title'),
    description: t('qr.generator.meta_desc'),
    keywords: t('qr.generator.meta_keywords'),
    alternates: {
      canonical: '/file-tools/qr-generator'
    },
    openGraph: {
      title: t('qr.generator.meta_og_title'),
      description: t('qr.generator.meta_og_desc'),
      type: 'website',
    }
  };
}

export default function QrCodeGeneratorPage() {
  return <QrCodeGeneratorClient />;
}
