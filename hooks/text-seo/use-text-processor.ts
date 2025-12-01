import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface RemoveDuplicatesResult {
  success: boolean;
  message: string;
  originalLines: number;
  uniqueLines: number;
  duplicatesRemoved: number;
  processedText: string;
}

interface UrlExtractionResult {
  success: boolean;
  message: string;
  urls: string[];
  urlCount: number;
  sourceText: string;
}

interface RemoveDuplicatesVariables {
  text: string;
  caseSensitive?: boolean;
}

interface UrlExtractionVariables {
  text: string;
}

export function useRemoveDuplicates() {
  return useMutation<RemoveDuplicatesResult, Error, RemoveDuplicatesVariables>({
    mutationFn: async ({ text, caseSensitive = false }: RemoveDuplicatesVariables) => {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('caseSensitive', caseSensitive.toString());

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.seo.removeDuplicates}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Duplicate removal failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Duplicates removed successfully!');
    },
    onError: (error) => {
      console.error('Duplicate removal error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Duplicate removal failed');
      } else {
        toast.error('Duplicate removal failed');
      }
    },
  });
}

export function useUrlExtractor() {
  return useMutation<UrlExtractionResult, Error, UrlExtractionVariables>({
    mutationFn: async ({ text }: UrlExtractionVariables) => {
      const formData = new FormData();
      formData.append('text', text);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.seo.urlExtractor}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'URL extraction failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'URLs extracted successfully!');
    },
    onError: (error) => {
      console.error('URL extraction error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'URL extraction failed');
      } else {
        toast.error('URL extraction failed');
      }
    },
  });
}