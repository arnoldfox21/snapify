import initTranslations from '@/app/i18n';
import PdfToWordClient from "./client";

import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['pdf-to-word']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/pdf-to-word",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/pdf-to-word",
    },
  };
}

export default function PdfToWordPage() {
  return <PdfToWordClient />;
}
