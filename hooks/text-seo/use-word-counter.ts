import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface WordCountResult {
  success: boolean;
  message: string;
  wordCount: number;
  characterCount: number;
  characterCountNoSpaces: number;
  sentenceCount: number;
  paragraphCount: number;
  readingTime: number;
  speakingTime: number;
}

interface WordCountVariables {
  text: string;
}

export function useWordCounter() {
  return useMutation<WordCountResult, Error, WordCountVariables>({
    mutationFn: async ({ text }: WordCountVariables) => {
      const formData = new FormData();
      formData.append('text', text);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.seo.wordCounter}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Word counting failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Text analyzed successfully!');
    },
    onError: (error) => {
      console.error('Word counting error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Word counting failed');
      } else {
        toast.error('Word counting failed');
      }
    },
  });
}