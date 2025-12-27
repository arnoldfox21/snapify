import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import adminApi from "@/lib/admin-api";
import { toast } from "sonner";

export const useAdminConfig = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "config"],
    queryFn: async () => {
      const { data } = await adminApi.get("/config");
      return data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (updates: any) => {
      const { data } = await adminApi.post("/config", updates);
      return data;
    },
    onSuccess: () => {
      toast.success("Configuration saved successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "config"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to save configuration");
    },
  });

  return { ...query, updateConfig: mutation.mutateAsync, isUpdating: mutation.isPending };
};

export const useAdminNews = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "news"],
    queryFn: async () => {
      const { data } = await adminApi.get("/news");
      return data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (newsItem: any) => {
      const { data } = await adminApi.post("/news", newsItem);
      return data;
    },
    onSuccess: () => {
      toast.success("News created successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "news"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to create news");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { data } = await adminApi.delete(`/news/${id}`);
      return data;
    },
    onSuccess: () => {
      toast.success("News deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "news"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete news");
    },
  });

  return {
    ...query,
    createNews: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    deleteNews: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending
  };
};

export const useAdminTexts = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "texts"],
    queryFn: async () => {
      const { data } = await adminApi.get("/texts");
      return data;
    },
  });

  const mutation = useMutation({
    mutationFn: async (updates: any) => {
      const { data } = await adminApi.post("/texts", updates);
      return data;
    },
    onSuccess: () => {
      toast.success("Texts updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "texts"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to update texts");
    },
  });

  return { ...query, updateTexts: mutation.mutate, isUpdating: mutation.isPending };
};

export const useAdminContacts = () => {
  const query = useQuery({
    queryKey: ["admin", "contacts"],
    queryFn: async () => {
      const { data } = await adminApi.get("/contacts");
      return data;
    },
  });

  return query;
};

export const useAdminBlog = (type: 'blog' | 'news' = 'blog') => {
  const queryClient = useQueryClient();

  const postsQuery = useQuery({
    queryKey: ["admin", "posts", type],
    queryFn: async () => {
      const { data } = await adminApi.get("/posts", { params: { type } });
      return data;
    }
  });

  const categoriesQuery = useQuery({
    queryKey: ["admin", "categories"],
    queryFn: async () => {
      const { data } = await adminApi.get("/categories");
      return data;
    }
  });

  const tagsQuery = useQuery({
    queryKey: ["admin", "tags"],
    queryFn: async () => {
      const { data } = await adminApi.get("/tags");
      return data;
    }
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      const { data } = await adminApi.post("/posts", postData);
      return data;
    },
    onSuccess: () => {
      toast.success("Post created successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "posts"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to create post");
    },
  });

  const updatePostMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await adminApi.put(`/posts/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Post updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "posts"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to update post");
    }
  });

  const deletePostMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      toast.success("Post deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "posts"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete post");
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (catData: any) => {
      await adminApi.post('/categories', catData);
    },
    onSuccess: () => {
      toast.success("Category created");
      queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Failed")
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/categories/${id}`);
    },
    onSuccess: () => {
      toast.success("Category deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "categories"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Failed")
  });

  const createTagMutation = useMutation({
    mutationFn: async (name: string) => {
      const { data } = await adminApi.post('/tags', { name });
      return data;
    },
    onSuccess: () => {
      toast.success("Tag created");
      queryClient.invalidateQueries({ queryKey: ["admin", "tags"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Failed to create tag")
  });

  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await adminApi.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return data;
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to upload image");
    }
  });

  const generateBlogPost = async (topic: string, content: string, language: string, skipTranslation: boolean = false) => {
    const { data } = await adminApi.post('/generate-blog-post', { topic, content, language, skipTranslation });
    return data;
  };

  const translateBlogPost = async (blogPostData: any) => {
    const { data } = await adminApi.post('/translate-blog-post', { data: blogPostData });
    return data;
  };

  const generateNewsPost = async (contentInput: string) => {
    const { data } = await adminApi.post('/generate-news-post', { content: contentInput });
    return data;
  };

  return {
    posts: postsQuery.data?.data || [],
    isLoadingPosts: postsQuery.isLoading,
    categories: categoriesQuery.data || [],
    isLoadingCategories: categoriesQuery.isLoading,
    tags: tagsQuery.data || [],
    createPost: createPostMutation.mutateAsync,
    updatePost: updatePostMutation.mutateAsync,
    deletePost: deletePostMutation.mutateAsync,
    createCategory: createCategoryMutation.mutateAsync,
    deleteCategory: deleteCategoryMutation.mutateAsync,
    createTag: createTagMutation.mutateAsync,
    isCreatingPost: createPostMutation.isPending,
    isUpdatingPost: updatePostMutation.isPending,
    uploadImage: uploadImageMutation.mutateAsync,
    isUploading: uploadImageMutation.isPending,
    generateBlogPost,
    translateBlogPost,
    generateNewsPost
  };
};

export const useAdminAds = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "ads"],
    queryFn: async () => {
      const { data } = await adminApi.get("/ads");
      return data;
    }
  });

  const updateAdMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await adminApi.put(`/ads/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Ad updated");
      queryClient.invalidateQueries({ queryKey: ["admin", "ads"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Update failed")
  });

  const createAdMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await adminApi.post(`/ads`, data);
      return res.data;
    },
    onSuccess: () => {
      toast.success("Ad created");
      queryClient.invalidateQueries({ queryKey: ["admin", "ads"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Creation failed")
  });

  return {
    ads: query.data || [],
    isLoading: query.isLoading,
    updateAd: updateAdMutation.mutateAsync,
    createAd: createAdMutation.mutateAsync,
    isUpdating: updateAdMutation.isPending
  };
};

export const useAdminMessages = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "messages"],
    queryFn: async () => {
      const { data } = await adminApi.get("/messages");
      return data;
    }
  });

  const markAsReadMutation = useMutation({
    mutationFn: async ({ id, is_read }: { id: string; is_read: boolean }) => {
      const { data } = await adminApi.put(`/messages/${id}/read`, { is_read });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Update failed")
  });

  const deleteMessageMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/messages/${id}`);
    },
    onSuccess: () => {
      toast.success("Message deleted");
      queryClient.invalidateQueries({ queryKey: ["admin", "messages"] });
    },
    onError: (error: any) => toast.error(error.response?.data?.error || "Delete failed")
  });

  return {
    messages: query.data?.data || [],
    metadata: query.data?.metadata,
    isLoading: query.isLoading,
    markAsRead: markAsReadMutation.mutateAsync,
    deleteMessage: deleteMessageMutation.mutateAsync,
    isUpdating: markAsReadMutation.isPending,
    isDeleting: deleteMessageMutation.isPending
  };
};

export const useAdminAiModels = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "ai-models"],
    queryFn: async () => {
      const { data } = await adminApi.get("/ai-models");
      return data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (modelData: any) => {
      const { data } = await adminApi.post("/ai-models", modelData);
      return data;
    },
    onSuccess: () => {
      toast.success("Model added successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-models"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to add model");
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const { data: result } = await adminApi.put(`/ai-models/${id}`, data);
      return result;
    },
    onSuccess: () => {
      toast.success("Model updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-models"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to update model");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/ai-models/${id}`);
    },
    onSuccess: () => {
      toast.success("Model deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-models"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete model");
    },
  });

  return {
    models: query.data || [],
    isLoading: query.isLoading,
    createModel: createMutation.mutateAsync,
    updateModel: updateMutation.mutateAsync,
    deleteModel: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending
  };
};

export const useAdminAiConfig = () => {
  const queryClient = useQueryClient();

  const updateIsUpdatingSettingsMutation = useMutation({
    mutationFn: async (settings: { apiKey?: string; model?: string }) => {
      const { data } = await adminApi.post("/ai/config", settings);
      return data;
    },
    onSuccess: () => {
      toast.success("AI Settings updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "config"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to update settings");
    },
  });

  const testConnectionMutation = useMutation({
    mutationFn: async (settings: { api_key: string; base_url: string; model?: string }) => {
      const { data } = await adminApi.post("/ai/test-connection", settings);
      return data;
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Connection test failed");
    },
  });

  return {
    updateSettings: updateIsUpdatingSettingsMutation.mutateAsync,
    isUpdating: updateIsUpdatingSettingsMutation.isPending,
    testConnection: testConnectionMutation.mutateAsync,
    isTesting: testConnectionMutation.isPending
  };
};

export const useAdminAiProviders = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["admin", "ai-providers"],
    queryFn: async () => {
      const { data } = await adminApi.get("/ai-providers");
      return data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (providerData: any) => {
      const { data } = await adminApi.post("/ai-providers", providerData);
      return data;
    },
    onSuccess: () => {
      toast.success("Provider added successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-providers"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to add provider");
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const { data: result } = await adminApi.put(`/ai-providers/${id}`, data);
      return result;
    },
    onSuccess: () => {
      toast.success("Provider updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-providers"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to update provider");
    },
  });

  const setActiveMutation = useMutation({
    mutationFn: async (id: string) => {
      const { data } = await adminApi.put(`/ai-providers/${id}/active`, {});
      return data;
    },
    onSuccess: () => {
      toast.success("Active provider changed");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-providers"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-models"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to set active provider");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/ai-providers/${id}`);
    },
    onSuccess: () => {
      toast.success("Provider deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["admin", "ai-providers"] });
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || "Failed to delete provider");
    },
  });

  return {
    providers: query.data || [],
    isLoading: query.isLoading,
    createProvider: createMutation.mutateAsync,
    updateProvider: updateMutation.mutateAsync,
    setActiveProvider: setActiveMutation.mutateAsync,
    deleteProvider: deleteMutation.mutateAsync,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isSettingActive: setActiveMutation.isPending,
    isDeleting: deleteMutation.isPending
  };
};
