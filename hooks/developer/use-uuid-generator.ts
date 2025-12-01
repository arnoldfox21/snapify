import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface UuidGenerationResult {
  success: boolean;
  message: string;
  uuids: string[];
  version: string;
}

interface UuidGenerationVariables {
  count?: number;
  version?: 'v1' | 'v4';
}

export function useUuidGenerator() {
  return useMutation<UuidGenerationResult, Error, UuidGenerationVariables>({
    mutationFn: async ({ count = 1, version = 'v4' }: UuidGenerationVariables) => {
      const formData = new FormData();
      formData.append('count', count.toString());
      formData.append('version', version);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.developer.uuidGenerator}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'UUID generation failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'UUIDs generated successfully!');
    },
    onError: (error) => {
      console.error('UUID generation error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'UUID generation failed');
      } else {
        toast.error('UUID generation failed');
      }
    },
  });
}