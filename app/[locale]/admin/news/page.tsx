"use client";

import { useAdminBlog } from "@/hooks/use-admin"; // We use useAdminBlog for posts table
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash, Edit, Eye, EyeOff, Calendar, AlertCircle } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { getImageUrl } from "@/lib/utils";

export default function AdminNewsPage() {
  // Using 'news' type to fetch only news posts
  const { posts, isLoadingPosts, deletePost } = useAdminBlog('news');

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news article?")) return;
    await deletePost(id);
  };

  if (isLoadingPosts) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">News Articles</h1>
          <p className="text-muted-foreground mt-1">Manage news and updates (Bilingual).</p>
        </div>
        <Button asChild size="lg">
          <Link href="/admin/news/create">
            <Plus className="mr-2 h-4 w-4" /> Create News
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {posts.map((post: any) => (
          <Card key={post.id} className="group hover:border-primary/50 transition-colors">
            <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
              {post.featured_image && (
                <div className="w-full md:w-32 h-20 rounded-lg overflow-hidden shrink-0 border bg-muted/30">
                  <img src={getImageUrl(post.featured_image)} alt={post.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  {post.status === 'published' ? (
                    <span className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1 font-medium">
                      <Eye className="w-3 h-3" /> Published
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1 font-medium">
                      <EyeOff className="w-3 h-3" /> Draft
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.published_at ? format(new Date(post.published_at), 'MMM d, yyyy') : 'No date'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">{post.title}</h3>
                  {post.title_id && <p className="text-sm font-medium text-indigo-600/80 dark:text-indigo-400/80 mt-0.5">{post.title_id} (ID)</p>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">{post.excerpt}</p>
              </div>
              <div className="flex gap-2 self-start md:self-center">
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/admin/news/${post.id}`}>
                    <Edit className="w-4 h-4 mr-2" /> Edit
                  </Link>
                </Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(post.id)}>
                  <Trash className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {posts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg bg-muted/20">
            <div className="p-4 rounded-full bg-muted mb-4">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No news articles yet</h3>
            <p className="text-muted-foreground max-w-sm mt-2 mb-6">Create your first news article to keep your users informed.</p>
            <Button asChild variant="outline">
              <Link href="/admin/news/create">Create News</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
