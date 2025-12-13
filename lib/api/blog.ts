import { API_URLS, USER_AGENT } from "@/lib/constants";

export interface BlogPost {
  id: string;
  title: string;
  title_id?: string;
  slug: string;
  excerpt: string;
  excerpt_id?: string;
  content: string;
  content_id?: string;
  featured_image: string;
  status: 'draft' | 'published';
  author_id: string;
  category_id: string;
  published_at: string;
  created_at: string;
  type?: 'blog' | 'news';
  categories?: {
    id: string;
    name: string;
    slug: string;
  };
}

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

export interface BlogListResponse {
  data: BlogPost[];
  count: number;
  totalPages: number;
  page: number;
}

// Re-validate every 60 seconds
const REVALIDATE_TIME = 60;

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${API_URLS.default}/api/blog/posts/${slug}`, {
      next: { revalidate: REVALIDATE_TIME },
      headers: {
        'User-Agent': USER_AGENT,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`Failed to fetch post: ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error(`Error fetching blog post ${slug} from ${API_URLS.default}/api/blog/posts/${slug}:`, error);
    return null;
  }
}

export async function getAllBlogPosts(page = 1, limit = 100, type = 'blog'): Promise<BlogListResponse> {
  try {
    const res = await fetch(`${API_URLS.default}/api/blog/posts?page=${page}&limit=${limit}&status=published&type=${type}`, {
      next: { revalidate: REVALIDATE_TIME },
      headers: {
        'User-Agent': USER_AGENT,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch posts: ${res.statusText}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return { data: [], count: 0, totalPages: 0, page: 1 };
  }
}

export async function getAllCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URLS.default}/api/blog/categories`, {
      next: { revalidate: REVALIDATE_TIME },
      headers: {
        'User-Agent': USER_AGENT,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch categories: ${res.statusText}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getAllTags(): Promise<Tag[]> {
  try {
    const res = await fetch(`${API_URLS.default}/api/blog/tags`, {
      next: { revalidate: REVALIDATE_TIME },
      headers: {
        'User-Agent': USER_AGENT,
        'Content-Type': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch tags: ${res.statusText}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching tags:", error);
    return [];
  }
}
