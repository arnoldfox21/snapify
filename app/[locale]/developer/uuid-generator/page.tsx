import type { Metadata } from "next";
import UuidGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "UUID Generator | Generate V4 UUIDs Online",
  description: "Generate random Version 4 UUIDs (Universally Unique Identifiers) instantly. Bulk generation supported. Copy to clipboard with one click.",
  keywords: ["uuid generator", "guid generator", "v4 uuid", "random uuid", "unique identifier", "developer tools"],
  alternates: {
    canonical: "/developer/uuid-generator",
  },
  openGraph: {
    title: `UUID Generator | ${APP_NAME}`,
    description: "Generate random V4 UUIDs instantly. Bulk generation supported.",
    url: "/developer/uuid-generator",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function UuidGeneratorPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common']} resources={resources}>
      <UuidGeneratorClient />
    </TranslationsProvider>
  );
}
