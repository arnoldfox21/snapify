import { getBlogPost, getAllBlogPosts, getAllCategories, getAllTags, getRelatedPosts } from "@/lib/api/blog";
import { AdSlot } from "@/components/ads/AdSlot";
import ClientOnly from "@/components/ClientOnly";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";
import { Calendar, Tag as TagIcon, Folder, User, Clock, ChevronRight, Home } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { GoogleAdLandscape } from "@/components/ads/GoogleAdLandscape";

export const dynamicParams = true;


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
      images: post.featured_image ? [getImageUrl(post.featured_image)] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: title,
      description: excerpt,
      images: post.featured_image ? [getImageUrl(post.featured_image)] : [],
    },
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;

  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = post.category_id ? await getRelatedPosts(post.category_id, post.id) : [];

  const displayTitle = (locale === 'id' && post.title_id) ? post.title_id : post.title;
  const displayContent = (locale === 'id' && post.content_id) ? post.content_id : post.content;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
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

          <article className="lg:col-span-8">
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

            {post.featured_image && (
              <figure className="relative aspect-video rounded-xl overflow-hidden mb-10 shadow-lg border border-gray-100 dark:border-gray-800">
                <Image
                  src={getImageUrl(post.featured_image)}
                  alt={displayTitle}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px" // Optimized for blog detail layout
                  className="object-cover transition-transform hover:scale-105 duration-700"
                  priority
                />
              </figure>
            )}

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

            <ClientOnly>
              <div className="mt-12">
                <GoogleAdLandscape />
              </div>
            </ClientOnly>

          </article>

          <aside className="lg:col-span-4 space-y-8">
            <div className="lg:sticky lg:top-24 space-y-8">

              <ClientOnly>
                <div className="flex justify-center">
                  <AdSlot
                    placementKey="square"
                    type="square"
                    className="w-[300px] h-[300px] bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center text-muted-foreground text-sm"
                  />
                </div>
              </ClientOnly>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                  <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                    <CardTitle className="flex items-center gap-2 text-lg font-bold">
                      <Folder className="w-5 h-5 text-primary" /> Related Posts
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="space-y-4">
                      {relatedPosts.map((rPost) => (
                        <Link key={rPost.id} href={`/blog/${rPost.slug}`} className="group flex gap-3 items-start">
                          <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0 bg-muted">
                            {rPost.featured_image && (
                              <Image
                                src={getImageUrl(rPost.featured_image)}
                                alt={rPost.title}
                                fill
                                sizes="64px"
                                className="object-cover group-hover:scale-105 transition-transform"
                              />
                            )}
                          </div>
                          <div>
                            <h4 className="text-sm font-medium line-clamp-2 text-gray-900 dark:text-gray-100 group-hover:text-primary transition-colors">
                              {rPost.title}
                            </h4>
                            <time className="text-xs text-muted-foreground mt-1 block">
                              {rPost.published_at ? format(new Date(rPost.published_at), 'MMM d, yyyy') : 'Draft'}
                            </time>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <Folder className="w-5 h-5 text-primary" /> Category
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  {post.categories ? (
                    <Link
                      href={`/blog?category=${post.categories.id}`}
                      className="flex items-center justify-between group p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary"
                    >
                      <span>{post.categories.name}</span>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400" />
                    </Link>
                  ) : (
                    <p className="text-muted-foreground text-sm">Uncategorized</p>
                  )}
                </CardContent>
              </Card>

              <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                  <CardTitle className="flex items-center gap-2 text-lg font-bold">
                    <TagIcon className="w-5 h-5 text-primary" /> Tags
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags && post.tags.length > 0 ? (
                      post.tags.map((tag) => (
                        <Link key={tag.id} href={`/blog?tag=${tag.id}`}>
                          <Badge
                            variant="secondary"
                            className="px-3 py-1 hover:bg-primary hover:text-white transition-all cursor-pointer font-normal"
                          >
                            #{tag.name}
                          </Badge>
                        </Link>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-sm">No tags.</p>
                    )}
                  </div>
                </CardContent>
              </Card>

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