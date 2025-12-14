import type { Metadata } from "next";
import Base64EncoderClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Base64 Encoder/Decoder | Text to Base64 Online",
  description: "Encode and decode text to Base64 format instantly. Simple, fast, and secure client-side processing for developers.",
  keywords: ["base64 encoder", "base64 decoder", "text to base64", "base64 to text", "online encoder", "developer tools"],
  alternates: {
    canonical: "/developer/base64",
  },
  openGraph: {
    title: `Base64 Encoder/Decoder | ${APP_NAME}`,
    description: "Encode and decode text to Base64 format instantly.",
    url: "/developer/base64",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function Base64EncoderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common']} resources={resources}>
      <Base64EncoderClient />
    </TranslationsProvider>
  );
}
