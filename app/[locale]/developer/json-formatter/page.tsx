import type { Metadata } from "next";
import JsonFormatterClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "JSON Formatter & Validator | Beautify JSON Online",
  description: "Format, validate, and beautify your JSON data. Detect errors and minify JSON instantly. Free online developer tool.",
  keywords: ["json formatter", "json validator", "beautify json", "minify json", "json parser", "json tools"],
  alternates: {
    canonical: "/developer/json-formatter",
  },
  openGraph: {
    title: `JSON Formatter | ${APP_NAME}`,
    description: "Format, validate, and beautify your JSON data instantly.",
    url: "/developer/json-formatter",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function JsonFormatterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['json-formatter', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['json-formatter', 'common']} resources={resources}>
      <JsonFormatterClient />
    </TranslationsProvider>
  );
}
