import { getBlogPost, getAllBlogPosts, getAllCategories, getAllTags } from "@/lib/api/blog";
import { AdSlot } from "@/components/ads/AdSlot";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";
import { Calendar, Tag as TagIcon, Folder, User, Clock, ChevronRight, Home } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const dynamicParams = true; // Allow rendering pages not found in generateStaticParams


// 1. Generate Static Params for SSG
export async function generateStaticParams() {
  try {
    const { data: posts } = await getAllBlogPosts(1, 100);
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (error) {
    return [];
  }
}

// 2. Generate Metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const title = (locale === 'id' && post.title_id) ? post.title_id : post.title;
  const excerpt = (locale === 'id' && post.excerpt_id) ? post.excerpt_id : post.excerpt;

  return {
    title: title,
    description: excerpt,
    openGraph: {
      title: title,
      description: excerpt,
      type: "article",
      publishedTime: post.published_at,
      authors: ["Admin"],
      images: post.featured_image ? [post.featured_image] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: excerpt,
      images: post.featured_image ? [post.featured_image] : [],
    },
  };
}

// 3. Server Component
export default async function BlogDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;

  // Parallel fetching for performance
  const postData = getBlogPost(slug);
  const categoriesData = getAllCategories();
  const tagsData = getAllTags();

  const [post, categories, tags] = await Promise.all([postData, categoriesData, tagsData]);

  if (!post) {
    notFound();
  }

  // Determine localized content
  const displayTitle = (locale === 'id' && post.title_id) ? post.title_id : post.title;
  const displayContent = (locale === 'id' && post.content_id) ? post.content_id : post.content;
  // Fallback to excerpt if needed for subtitle or just ignore

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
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
                <Link href={`/blog?category=${post.categories.id}`} className="hover:text-primary transition-colors">
                  {post.categories.name}
                </Link>
              </>
            )}
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="truncate max-w-[200px] sm:max-w-xs text-gray-900 dark:text-gray-100 font-medium">
              {displayTitle}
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
                {displayTitle}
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
                  <time dateTime={post.published_at} suppressHydrationWarning>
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
                  alt={displayTitle}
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
                dangerouslySetInnerHTML={{ __html: displayContent }}
              />
            </div>

            {/* Ad Slot - Content Bottom */}
            <ClientOnly>
              <div className="mt-12">
                <AdSlot
                  placementKey="landscape"
                  type="landscape"
                  className="w-full bg-gray-50 dark:bg-gray-900/50 rounded-lg p-6 border border-dashed border-gray-200 dark:border-gray-800 flex justify-center"
                />
              </div>
            </ClientOnly>

          </article>

          {/* Sidebar Column */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Sticky Container */}
            <div className="lg:sticky lg:top-24 space-y-8">

              {/* NEW Ad Slot - Sidebar Square (1:1) */}
              <ClientOnly>
                <div className="flex justify-center">
                  <AdSlot
                    placementKey="square"
                    type="square"
                    className="w-[300px] h-[300px] bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center text-muted-foreground text-sm"
                  />
                </div>
              </ClientOnly>

              {/* Categories Widget */}
              <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <Folder className="w-5 h-5 text-primary" /> Categories
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <ul className="space-y-1">
                    {categories.map((cat) => (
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
                    {tags.map((tag) => (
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
              <ClientOnly>
                <div className="flex justify-center my-4">
                  <AdSlot placementKey="square" />
                </div>
              </ClientOnly>

            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}