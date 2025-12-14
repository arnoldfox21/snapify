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

export default function ImageBase64Page() {
  return <ImageBase64Client />;
}
