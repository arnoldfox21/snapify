"use client";

import { useBlogPosts } from "@/hooks/use-blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { Loader2 } from "lucide-react";

export default function BlogPage() {
  const { data, isLoading } = useBlogPosts(1, 12);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white sm:text-5xl mb-4">
            Our Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Latest news, tutorials, and updates from the Snapify team.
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
                {data?.data?.map((post: any) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            )}

          </>
        )}
      </main>
    </div>
  );
}
