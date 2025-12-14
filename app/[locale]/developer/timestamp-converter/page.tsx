import { Metadata } from 'next';
import TimestampConverterClient from './client';

export const metadata: Metadata = {
  title: 'Unix Timestamp Converter | Epoch Time Converter',
  description: 'Convert Unix timestamps to human-readable dates and vice versa. Support for milliseconds, seconds, ISO 8601, and local time zones.',
  keywords: 'unix timestamp converter, epoch converter, unix time, epoch time, timestamp to date, date to timestamp',
  alternates: {
    canonical: '/developer/timestamp-converter'
  },
  openGraph: {
    title: 'Free Unix Timestamp & Epoch Converter',
    description: 'Convert Unix timestamps to human-readable dates instantly. Supports local, UTC, and ISO formats.',
    type: 'website',
  }
};

import initTranslations from '@/app/i18n';
import TranslationsProvider from '@/components/TranslationsProvider';

export default async function TimestampConverterPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { resources } = await initTranslations(locale, ['common']);

  return (
    <TranslationsProvider locale={locale} namespaces={['common']} resources={resources}>
      <TimestampConverterClient />
    </TranslationsProvider>
  );
}
