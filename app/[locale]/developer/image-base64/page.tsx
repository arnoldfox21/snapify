import type { Metadata } from "next";
import ImageBase64Client from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Image to Base64 Converter | Encode & Decode Images",
  description: "Convert images to Base64 strings or Base64 back to images. Supports PNG, JPG, GIF, WebP. Instant client-side conversion for developers.",
  keywords: ["image to base64", "base64 to image", "base64 encoder", "base64 decoder", "data uri generator", "image string converter"],
  alternates: {
    canonical: "/file-tools/image-base64",
  },
  openGraph: {
    title: `Image to Base64 | ${APP_NAME}`,
    description: "Convert images to Base64 strings and vice-versa instantly on your device.",
    url: "/file-tools/image-base64",
  },
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function ImageBase64Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['image-base64', 'common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['image-base64', 'common']} resources={resources}>
      <ImageBase64Client />
    </TranslationsProvider>
  );
}
