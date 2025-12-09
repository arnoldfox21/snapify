import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

import { JsonLd } from "@/components/seo/JsonLd";
import { AdSlot } from "@/components/ads/AdSlot";

import {
  Calendar,
  Tag as TagIcon,
  Folder,
  User,
  Clock,
  ChevronRight,
  Home,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { BlogPost, Category, Tag } from "@/hooks/use-blog";
import { API_URLS } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

const base = API_URLS.default

async function getPost(slug: string): Promise<BlogPost | null> {
  const res = await fetch(`${base}/api/blog/posts?slug=${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${base}/api/blog/categories`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) return [];
  return res.json();
}

async function getTags(): Promise<Tag[]> {
  const res = await fetch(`${base}/api/blog/tags`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) return [];
  return res.json();
}

// -------------------------------
// Metadata
// -------------------------------

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return { title: "Post Not Found | Snapify" };
  }

  return {
    title: `${post.title} | Snapify Blog`,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: post.featured_image ? [{ url: post.featured_image }] : [],
      publishedTime: post.published_at,
      authors: ["Snapify Team"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.featured_image ? [post.featured_image] : [],
    },
  };
}

// -------------------------------
// Page Component
// -------------------------------

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  const [post, categories, tags] = await Promise.all([
    getPost(slug),
    getCategories(),
    getTags(),
  ]);

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
      {/* JSON-LD */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          image: post.featured_image ? [post.featured_image] : [],
          datePublished: post.published_at,
          dateModified: post.published_at,
          description: post.excerpt,
          author: {
            "@type": "Organization",
            name: "Snapify Team",
          },
        }}
      />

      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Link href="/" className="hover:text-primary flex items-center gap-1">
              <Home className="w-4 h-4" /> Home
            </Link>

            <ChevronRight className="w-4 h-4 mx-2" />

            <Link href="/blog" className="hover:text-primary">
              Blog
            </Link>

            {post.categories && (
              <>
                <ChevronRight className="w-4 h-4 mx-2" />
                <Link
                  href={`/blog?category=${post.category_id}`}
                  className="hover:text-primary"
                >
                  {post.categories.name}
                </Link>
              </>
            )}

            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="truncate max-w-[200px] font-medium">
              {post.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Content */}
        <article className="lg:col-span-8">
          {/* Header */}
          <header className="mb-8">
            {post.categories && (
              <Badge className="mb-4 bg-primary/10 text-primary">
                {post.categories.name}
              </Badge>
            )}

            <h1 className="text-4xl font-extrabold mb-6">{post.title}</h1>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>Admin</span>
              </div>

              <Separator orientation="vertical" className="h-4" />

              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time>{format(new Date(post.published_at), "MMMM d, yyyy")}</time>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>5 min read</span>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          {post.featured_image && (
            <figure className="relative aspect-video rounded-xl overflow-hidden mb-10 shadow-lg">
              <Image
                src={post.featured_image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </figure>
          )}

          {/* Post Content */}
          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Ads */}
          <div className="mt-12">
            <AdSlot type="landscape" placementKey="landscape" />
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
          {/* Ad */}
          <div className="flex justify-center">
            <AdSlot type="square" placementKey="square" />
          </div>

          {/* Categories */}
          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="flex items-center gap-2">
                <Folder className="w-5 h-5 text-primary" /> Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              {categories.length === 0 && (
                <p className="text-sm text-muted-foreground">No categories found.</p>
              )}

              <ul className="space-y-1">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/blog?category=${cat.id}`}
                      className="flex justify-between p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md"
                    >
                      <span>{cat.name}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader className="pb-3 border-b">
              <CardTitle className="flex items-center gap-2">
                <TagIcon className="w-5 h-5 text-primary" /> Popular Tags
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link key={tag.id} href={`/blog?tag=${tag.id}`}>
                    <Badge variant="secondary">#{tag.name}</Badge>
                  </Link>
                ))}

                {tags.length === 0 && (
                  <p className="text-sm text-muted-foreground">No tags found.</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bottom Ad */}
          <div className="flex justify-center my-4">
            <AdSlot placementKey="square" />
          </div>
        </aside>
      </main>
    </div>
  );
}
