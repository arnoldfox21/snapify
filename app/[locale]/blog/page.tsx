import { Suspense } from 'react';
import { Metadata } from 'next';
import BlogList from '@/components/blog/BlogList';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Blog | Snapify - Latest News and Tutorials',
  description: 'Read the latest updates, tutorials, and news from Snapify. Learn how to optimize your workflow and get the most out of our tools.',
  openGraph: {
    title: 'Snapify Blog',
    description: 'Latest news and tutorials from Snapify',
    type: 'website',
  },
};

export default function BlogPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Snapify Blog',
    description: 'Latest news and tutorials from Snapify',
    url: 'https://snapify.com/blog',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Suspense fallback={<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">Loading...</div>}>
        <BlogList />
      </Suspense>
    </>
  );
}
