import { API_URLS } from "@/lib/constants";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

interface GenerateKeywordsResponse {
  keywords: string[];
  details: any;
}

export const useGenerateKeywords = () => {
  return useMutation({
    mutationFn: async (seedKeyword: string) => {
      const response = await axios.post<GenerateKeywordsResponse>(
        `${API_URLS.default}/api/seo/keywords`,
        { seedKeyword }
      );
      return response.data;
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
