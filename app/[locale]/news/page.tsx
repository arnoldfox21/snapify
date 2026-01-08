import { Suspense } from 'react';
import { Metadata } from 'next';
import BlogList from '@/components/blog/BlogList';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'News | Snapify - Latest Updates and Announcements',
  description: 'Stay updated with the latest announcements, feature releases, and company news from Snapify.',
  openGraph: {
    title: 'Snapify News',
    description: 'Latest updates and announcements from Snapify',
    type: 'website',
  },
};

export default function NewsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Snapify News',
    description: 'Latest updates and announcements from Snapify',
    url: 'https://snapify.com/news',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">Loading...</div>}>
        <BlogList type="news" />
      </Suspense>
    </>
  );
}