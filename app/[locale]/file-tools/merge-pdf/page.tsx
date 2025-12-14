import initTranslations from '@/app/i18n';
import MergePdfClient from "./client";
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const { t } = await initTranslations(locale, ['merge-pdf']);

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    keywords: t('meta.keywords'),
    alternates: {
      canonical: "/file-tools/merge-pdf",
    },
    openGraph: {
      title: t('meta.og_title'),
      description: t('meta.og_description'),
      url: "/file-tools/merge-pdf",
    },
  };
}

export default function MergePdfPage() {
  return <MergePdfClient />;
}
