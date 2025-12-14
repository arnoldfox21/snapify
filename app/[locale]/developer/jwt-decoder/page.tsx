import type { Metadata } from "next";
import JwtDecoderClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "JWT Decoder | Decode JSON Web Tokens Online",
  description: "Decode and inspect JSON Web Tokens (JWT) without verification. View header, payload, and signature. Secure client-side decoding.",
  keywords: ["jwt decoder", "decode jwt", "inspect jwt", "jwt debugger", "json web token", "token viewer"],
  alternates: {
    canonical: "/developer/jwt-decoder",
  },
  openGraph: {
    title: `JWT Decoder | ${APP_NAME}`,
    description: "Decode and inspect your JSON Web Tokens (JWT) securely.",
    url: "/developer/jwt-decoder",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function JwtDecoderPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common']} resources={resources}>
      <JwtDecoderClient />
    </TranslationsProvider>
  );
}
