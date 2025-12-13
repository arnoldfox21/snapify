"use client";

import { PostForm } from "@/components/admin/blog/PostForm";
import { useAdminBlog } from "@/hooks/use-admin";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import adminApi from "@/lib/admin-api"; // Need direct access for single fetch or add single fetch to hook

export default function EditPostPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await adminApi.get(`/posts/${id}`);
        setPost(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchPost();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found</div>;

  return <PostForm initialData={post} isCustomEdit />;
}
