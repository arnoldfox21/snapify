import { Metadata } from 'next';
import { AdSlot } from "@/components/ads/AdSlot";
import { JsonLd } from '@/components/seo/JsonLd';
import Image from "next/image";
import { Calendar, Tag as TagIcon, Folder, User, Clock, ChevronRight, Home } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { notFound } from 'next/navigation';
import { BlogPost, Category, Tag } from '@/hooks/use-blog';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ slug: string }>;
};


import { API_URLS } from '@/lib/constants';

// Custom SSR fetcher to avoid ApiClient issues
async function fetchServerData<T>(endpoint: string): Promise<T | null> {
  // Use explicit backend URL for SSR to avoid loopback issues
  const baseUrl = API_URLS.default;
  // Ensure we hit the backend directly if possible, or fallback to configured URL
  // If running in Docker/Container, localhost might refer to container, so specific handling might be needed
  // For now, assuming localhost:3001 is the backend.
  const url = `${baseUrl}${endpoint}`;

  console.log(`[SSR] Fetching: ${url}`);

  try {
    const res = await fetch(url, {
      cache: 'no-store', // Disable cache for fresh data
      headers: {
        'Content-Type': 'application/json',
      }
    });

    if (!res.ok) {
      console.error(`[SSR] Failed to fetch ${url}: ${res.status} ${res.statusText}`);
      // Try to read error text if possible
      const text = await res.text();
      console.error(`[SSR] Response: ${text.slice(0, 100)}...`);
      return null;
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`[SSR] Error fetching ${url}:`, error);
    return null;
  }
}

async function getPost(slug: string): Promise<BlogPost | null> {
  // Try fetching by specific slug endpoint first
  let post = await fetchServerData<BlogPost>(`/api/blog/posts/${slug}`);

  // If not found or specific format issue, try query param fallback
  if (!post) {
    const posts = await fetchServerData<BlogPost[]>(`/api/blog/posts?slug=${slug}`);
    if (Array.isArray(posts) && posts.length > 0) {
      post = posts[0];
    } else if (posts && (posts as any).slug) {
      post = posts;
    }
  }

  return post;
}

async function getCategories(): Promise<Category[]> {
  const data = await fetchServerData<Category[]>('/api/blog/categories');
  return Array.isArray(data) ? data : [];
}

async function getTags(): Promise<Tag[]> {
  const data = await fetchServerData<Tag[]>('/api/blog/tags');
  return Array.isArray(data) ? data : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found | Snapify',
    };
  }

  return {
    title: `${post.title} | Snapify Blog`,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: post.featured_image ? [{ url: post.featured_image }] : [],
      publishedTime: post.published_at,
      authors: ['Snapify Team'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.featured_image ? [post.featured_image] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  // Parallel fetching for performance
  const [post, categories, tags] = await Promise.all([
    getPost(slug),
    getCategories(),
    getTags()
  ]);
  console.log(post, categories, tags);
  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        image: post.featured_image ? [post.featured_image] : [],
        datePublished: post.published_at,
        dateModified: post.published_at,
        description: post.excerpt,
        author: {
          '@type': 'Organization',
          name: 'Snapify Team'
        }
      }} />

      {/* Breadcrumb Navigation */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" /> Home
            </Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            {post.categories && (
              <>
                <ChevronRight className="w-4 h-4 mx-2" />
                <Link href={`/blog?category=${post.category_id}`} className="hover:text-primary transition-colors">
                  {post.categories.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="truncate max-w-[200px] sm:max-w-xs text-gray-900 dark:text-gray-100 font-medium">
              {post.title}
            </span>
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Main Content Column */}
          <article className="lg:col-span-8">
            {/* Header Section */}
            <header className="mb-8">
              {post.categories && (
                <Badge variant="secondary" className="mb-4 hover:bg-secondary/80 text-primary bg-primary/10 border-none">
                  {post.categories.name}
                </Badge>
              )}

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight mb-6">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <User className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-gray-900 dark:text-gray-200">Admin</span>
                </div>
                <Separator orientation="vertical" className="h-4 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={post.published_at}>
                    {post.published_at ? format(new Date(post.published_at), 'MMMM d, yyyy') : 'Draft'}
                  </time>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>5 min read</span>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            {post.featured_image && (
              <figure className="relative aspect-video rounded-xl overflow-hidden mb-10 shadow-lg border border-gray-100 dark:border-gray-800">
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform hover:scale-105 duration-700"
                  priority
                />
              </figure>
            )}

            {/* Post Content */}
            <div className="bg-white dark:bg-gray-900 rounded-xl p-0 sm:p-0">
              <div
                className="prose prose-lg dark:prose-invert max-w-none 
                prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-gray-100
                prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed
                prose-a:text-primary hover:prose-a:text-primary/80 prose-a:no-underline hover:prose-a:underline
                prose-img:rounded-lg prose-img:shadow-md"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>

            {/* Ad Slot - Content Bottom */}
            <div className="mt-12">
              <div className="mt-12">
                <AdSlot
                  placementKey="landscape"
                  type="landscape"
                  className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-lg p-6 border border-dashed border-gray-200 dark:border-gray-800 flex justify-center"
                />
              </div>
            </div>

          </article>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Sticky Container */}
            <div className="lg:sticky lg:top-24 space-y-8">

              {/* NEW Ad Slot - Sidebar Square (1:1) */}
              <div className="flex justify-center">
                <AdSlot
                  placementKey="square"
                  type="square"
                  className="w-[300px] h-[300px] bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center text-muted-foreground text-sm"
                />
              </div>

              {/* Categories Widget */}
              <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <Folder className="w-5 h-5 text-primary" /> Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-1">
                    {categories.map((cat: Category) => (
                      <li key={cat.id}>
                        <Link
                          href={`/blog?category=${cat.id}`}
                          className="flex items-center justify-between group p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
                        >
                          <span>{cat.name}</span>
                          <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                        </Link>
                      </li>
                    ))}
                    {categories.length === 0 && <p className="text-muted-foreground text-sm">No categories found.</p>}
                  </ul>
                </CardContent>
              </Card>

              {/* Tags Widget */}
              <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <TagIcon className="w-5 h-5 text-primary" /> Popular Tags
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag: Tag) => (
                      <Link key={tag.id} href={`/blog?tag=${tag.id}`}>
                        <Badge
                          variant="secondary"
                          className="px-3 py-1 hover:bg-primary hover:text-white transition-all cursor-pointer font-normal"
                        >
                          #{tag.name}
                        </Badge>
                      </Link>
                    ))}
                    {tags.length === 0 && <p className="text-muted-foreground text-sm">No tags found.</p>}
                  </div>
                </CardContent>
              </Card>

              {/* Ad Slot - Sidebar Bottom (Optional) */}
              <div className="flex justify-center my-4">
                <AdSlot placementKey="square" />
              </div>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
