import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface KeywordGenerationResult {
  success: boolean;
  message: string;
  keywords: string[];
  keywordCount: number;
  sourceText: string;
}

interface KeywordGenerationVariables {
  text: string;
  maxKeywords?: number;
}

export function useKeywordGenerator() {
  return useMutation<KeywordGenerationResult, Error, KeywordGenerationVariables>({
    mutationFn: async ({ text, maxKeywords = 20 }: KeywordGenerationVariables) => {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('maxKeywords', maxKeywords.toString());

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.seo.keywordGenerator}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Keyword generation failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Keywords generated successfully!');
    },
    onError: (error) => {
      console.error('Keyword generation error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Keyword generation failed');
      } else {
        toast.error('Keyword generation failed');
      }
    },
  });
}