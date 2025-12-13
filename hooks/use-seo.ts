import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import apiClient from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";

interface GenerateKeywordsResponse {
  keywords: string[];
  details: unknown;
}

export const useGenerateKeywords = () => {
  return useMutation({
    mutationFn: async ({ seedKeyword, token }: { seedKeyword: string; token?: string }) => {
      const headers: Record<string, string> = {};

      if (token) {
        headers['x-turnstile-token'] = token;
      }

      const response = await apiClient.request<GenerateKeywordsResponse>(API_ENDPOINTS.seo.keywordGenerator, {
        method: 'POST',
        headers,
        body: JSON.stringify({ seedKeyword })
      });
      return response.data!;
    },
    onSuccess: (data) => {
      if (data.keywords.length === 0) {
        toast.info("No related keywords found for this term.");
      } else {
        toast.success(`Successfully generated ${data.keywords.length} keywords!`);
      }
    },
    onError: (error) => {
      console.error("Error generating keywords:", error);
      toast.error("Failed to generate keywords. Please try again.");
    },
  });
};
