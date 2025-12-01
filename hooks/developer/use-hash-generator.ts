import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface HashGenerationResult {
  success: boolean;
  message: string;
  inputText: string;
  hashes: {
    md5: string;
    sha1: string;
    sha256: string;
    sha512: string;
  };
}

interface HashGenerationVariables {
  text: string;
}

export function useHashGenerator() {
  return useMutation<HashGenerationResult, Error, HashGenerationVariables>({
    mutationFn: async ({ text }: HashGenerationVariables) => {
      const formData = new FormData();
      formData.append('text', text);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.developer.hashGenerator}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Hash generation failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Hashes generated successfully!');
    },
    onError: (error) => {
      console.error('Hash generation error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Hash generation failed');
      } else {
        toast.error('Hash generation failed');
      }
    },
  });
}