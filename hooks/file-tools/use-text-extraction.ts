import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface TextExtractionResult {
  success: boolean;
  message: string;
  text: string;
  wordCount: number;
  characterCount: number;
}

interface TextExtractionVariables {
  file: File;
}

export function useTextExtraction() {
  return useMutation<TextExtractionResult, Error, TextExtractionVariables>({
    mutationFn: async ({ file }: TextExtractionVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.text.extract}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Text extraction failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Text extracted successfully!');
    },
    onError: (error) => {
      console.error('Text extraction error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Text extraction failed');
      } else {
        toast.error('Text extraction failed');
      }
    },
  });
}