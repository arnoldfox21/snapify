import { API_URLS } from "@/lib/constants";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  status: 'draft' | 'published';
  author_id: string;
  category_id: string;
  published_at: string;
  created_at: string;
  categories?: {
    name: string;
    slug: string;
  };
}

// ... existing code

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

// ... existing code

export const useTags = () => {
  return useQuery({
    queryKey: ['blog-tags'],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/blog/tags`);
      return response.data as Tag[];
    }
  });
};

export const useBlogPosts = (page = 1, limit = 10, status = 'published') => {
  return useQuery({
    queryKey: ['blog-posts', page, limit, status],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/blog/posts`, {
        params: { page, limit, status }
      });
      return response.data;
    }
  });
};

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ['blog-post', slug],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/blog/posts`, {
        params: { slug }
      });
      return response.data;
    },
    enabled: !!slug
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['blog-categories'],
    queryFn: async () => {
      const response = await axios.get(`${API_URLS.default}/api/blog/categories`);
      return response.data as Category[];
    }
  });
};

