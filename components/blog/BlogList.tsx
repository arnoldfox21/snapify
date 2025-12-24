"use client";

import { useBlogPosts } from "@/hooks/use-blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { Loader2 } from "lucide-react";
import { BlogPost } from "@/lib/api/blog";
import { useSearchParams } from "next/navigation";

interface BlogListProps {
  type?: 'blog' | 'news';
}

export default function BlogList({ type = 'blog' }: BlogListProps) {
  const searchParams = useSearchParams();
  const tagId = searchParams.get('tag') || undefined;
  const { data, isLoading } = useBlogPosts(1, 12, 'published', type, tagId);

  const urlPrefix = type === 'news' ? '/news' : '/blog';
  const title = type === 'news' ? 'Latest News' : 'Our Blog';
  const description = type === 'news'
    ? 'Stay updated with the latest announcements and features from Snapify.'
    : 'Latest news, tutorials, and updates from the Snapify team.';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl mb-4">
            {title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : (
          <>
            {data?.data?.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No posts found yet.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data?.data?.map((post: BlogPost) => (
                  <BlogCard key={post.id} post={post} urlPrefix={urlPrefix} />
                ))}
              </div>
            )}

          </>
        )}
      </main>
    </div>
  );
}
