import Image from "next/image";
import { Calendar, User, Clock, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GoogleAdLandscape } from "@/components/ads/GoogleAdLandscape";
import { AdSlot } from "@/components/ads/AdSlot";
import ClientOnly from "@/components/ClientOnly";
import Link from "next/link"; // Import Link
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Import Card components
import { Folder, Tag as TagIcon } from "lucide-react"; // Import missing icons

interface BlogPostProps {
    post: {
        title: string;
        content: string;
        excerpt?: string;
        featured_image?: string;
        published_at?: string;
        categories?: {
            id: string;
            name: string;
        };
        tags?: Array<{ id: string; name: string }>; // Add tags to interface
    };
    categories?: Array<{ id: string; name: string }>; // Add categories list for sidebar
}

export function BlogPostPreview({ post, categories = [] }: BlogPostProps) {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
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
                                    <time dateTime={post.published_at || new Date().toISOString()} suppressHydrationWarning>
                                        {post.published_at ? format(new Date(post.published_at), 'MMMM d, yyyy') : 'Draft Preview'}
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
                                <img // Changed to img for preview flexibility with blob URLs
                                    src={post.featured_image}
                                    alt={post.title}
                                    className="object-cover w-full h-full transition-transform hover:scale-105 duration-700"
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
                                dangerouslySetInnerHTML={{ __html: post.content }}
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

                            {/* Related Posts Placeholder */}
                            <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 opacity-60 dashed border-2">
                                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                                    <CardTitle className="flex items-center gap-2 text-lg font-bold">
                                        <Folder className="w-5 h-5 text-primary" /> Related Posts
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    <p className="text-sm text-muted-foreground italic">Related posts will appear here based on the category.</p>
                                </CardContent>
                            </Card>

                            <Card className="shadow-sm border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                                <CardHeader className="pb-3 border-b border-gray-100 dark:border-gray-800">
                                    <CardTitle className="flex items-center gap-2 text-lg font-bold">
                                        <Folder className="w-5 h-5 text-primary" /> Category
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-4">
                                    {post.categories ? (
                                        <div className="flex items-center justify-between group p-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm font-medium text-gray-700 dark:text-gray-300 cursor-default">
                                            <span>{post.categories.name}</span>
                                            <ChevronRight className="w-4 h-4 text-gray-400" />
                                        </div>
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
                                                <Badge
                                                    key={tag.id}
                                                    variant="secondary"
                                                    className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 cursor-default font-normal"
                                                >
                                                    #{tag.name}
                                                </Badge>
                                            ))
                                        ) : (
                                            <p className="text-muted-foreground text-sm">No tags selected.</p>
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
