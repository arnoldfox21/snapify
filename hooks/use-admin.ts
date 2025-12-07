import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import adminApi from "@/lib/admin-api";
import { toast } from "sonner"; // Assuming sonner is installed as seen in package.json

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

  return { ...query, updateConfig: mutation.mutate, isUpdating: mutation.isPending };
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
