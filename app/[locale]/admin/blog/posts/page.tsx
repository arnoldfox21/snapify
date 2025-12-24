"use client";

import { useAdminBlog } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash, Edit, Eye, EyeOff, Calendar } from "lucide-react";
import Link from "next/link";

import { format } from "date-fns";
import { getImageUrl } from "@/lib/utils";

export default function AdminBlogPostsPage() {
  const { posts, isLoadingPosts, deletePost } = useAdminBlog();

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this post?")) return;
    await deletePost(id);
  };

  if (isLoadingPosts) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Blog Posts</h1>
          <p className="text-muted-foreground">Manage your blog content.</p>
        </div>
        <Button asChild>
          <Link href="/admin/blog/posts/create">
            <Plus className="mr-2 h-4 w-4" /> Create New Post
          </Link>
        </Button>
      </div>

      <div className="grid gap-4">
        {posts.map((post: any) => (
          <Card key={post.id} className="group">
            <CardContent className="p-6 flex flex-col md:flex-row gap-4 items-start md:items-center">
              {post.featured_image && (
                <div className="w-full md:w-32 h-20 rounded overflow-hidden shrink-0">
                  <img src={getImageUrl(post.featured_image)} alt={post.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {post.status === 'published' ? (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Published
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                      <EyeOff className="w-3 h-3" /> Draft
                    </span>
                  )}
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.published_at ? format(new Date(post.published_at), 'MMM d, yyyy') : 'No date'}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{post.excerpt}</p>
              </div>
              <div className="flex gap-2">
                {post.status === 'published' && (
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/blog/${post.slug}`} target="_blank">
                      <Eye className="w-4 h-4 mr-2" /> View
                    </Link>
                  </Button>
                )}
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/admin/blog/posts/${post.id}`}>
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
          <div className="text-center py-12 text-muted-foreground">
            No posts found. Create one to get started.
          </div>
        )}
      </div>
    </div>
  );
}
