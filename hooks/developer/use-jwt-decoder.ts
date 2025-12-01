import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface JwtDecodingResult {
  success: boolean;
  message: string;
  header: object;
  payload: object;
  signature: string;
  isValid: boolean;
  expirationDate?: string;
}

interface JwtDecodingVariables {
  token: string;
}

export function useJwtDecoder() {
  return useMutation<JwtDecodingResult, Error, JwtDecodingVariables>({
    mutationFn: async ({ token }: JwtDecodingVariables) => {
      const formData = new FormData();
      formData.append('token', token);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.developer.jwtDecoder}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'JWT decoding failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'JWT decoded successfully!');
    },
    onError: (error) => {
      console.error('JWT decoding error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'JWT decoding failed');
      } else {
        toast.error('JWT decoding failed');
      }
    },
  });
}