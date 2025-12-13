"use client";

import { PostForm } from "@/components/admin/blog/PostForm";
import { useAdminBlog } from "@/hooks/use-admin";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import adminApi from "@/lib/admin-api";

export default function EditNewsPage() {
  // We can fetch the specific post here or rely on PostForm if it handled fetching (it doesn't, it expects initialData).
  // Current admin/blog/posts/[id]/page.tsx likely fetches data.
  // I should check how blog/[id] does it.
  // Assuming simpler approach: fetch manually.

  const params = useParams();
  const id = params.id as string;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await adminApi.get(`/posts/${id}`);
        setPost(data);
      } catch (error) {
        console.error("Failed to fetch post", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchPost();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found</div>;

  return <PostForm initialData={post} isCustomEdit type="news" />;
}
