import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface ExtractResult {
  success: boolean;
  operationId: string;
  text: string;
  filename: string;
  timestamp: string;
}

interface ExtractVariables {
  file: File;
}

export function useTextExtract() {
  return useMutation<ExtractResult, Error, ExtractVariables>({
    mutationFn: async ({ file }: ExtractVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.text.extract}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Extraction failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success('Text extracted successfully!');
    },
    onError: (error) => {
      console.error('❌ Extraction error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Extraction failed');
      } else {
        toast.error('Extraction failed');
      }
    },
  });
}
