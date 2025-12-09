import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import apiClient from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/constants";

interface ExtractResult {
  success: boolean;
  message: string;
  text: string;
  metadata?: {
    pages?: number;
    info?: any;
  };
}

interface ExtractVariables {
  file: File;
  token: string;
}

export function useTextExtract() {
  return useMutation<ExtractResult, Error, ExtractVariables>({
    mutationFn: async ({ file, token }: ExtractVariables) => {
      const response = await apiClient.uploadFile(
        API_ENDPOINTS.text.extract,
        file,
        { token }
      );

      if (!response.success || !response.data) {
        throw new Error(response.message || 'Extraction failed');
      }

      return response.data as unknown as ExtractResult;
    },
    onSuccess: () => {
      toast.success('Text extracted successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to extract text');
    },
  });
}
