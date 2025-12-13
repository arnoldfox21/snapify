import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { BlogPost } from "@/hooks/use-blog";
import { Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";

interface BlogCardProps {
  post: BlogPost;
  urlPrefix?: string;
}

export function BlogCard({ post, urlPrefix = '/blog' }: BlogCardProps) {
  const { i18n } = useTranslation();
  const lang = i18n.language; // 'en' or 'id'

  const title = (lang === 'id' && post.title_id) ? post.title_id : post.title;
  const excerpt = (lang === 'id' && post.excerpt_id) ? post.excerpt_id : post.excerpt;

  // Also handle cases where ID content might be empty, fallback to EN is implicitly handled by passing prop? 
  // No, if post.title_id is empty string, we should fallback.
  const displayTitle = title || post.title;
  const displayExcerpt = excerpt || post.excerpt;

  return (
    <div className="group flex flex-col h-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
      {post.featured_image && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={post.featured_image}
            alt={displayTitle}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
          {post.categories && (
            <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-1 rounded-full font-medium">
              {post.categories.name}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {post.published_at ? format(new Date(post.published_at), 'MMM d, yyyy') : 'Draft'}
          </span>
        </div>

        <Link href={`${urlPrefix}/${post.slug}`} className="group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {displayTitle}
          </h3>
        </Link>

        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 flex-1">
          {displayExcerpt}
        </p>

        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <Link
            href={`${urlPrefix}/${post.slug}`}
            className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700"
          >
            Read Article →
          </Link>
        </div>
      </div>
    </div>
  );
}
