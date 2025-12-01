import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface Base64ConversionResult {
  success: boolean;
  message: string;
  originalText: string;
  convertedText: string;
  conversionType: 'encode' | 'decode';
}

interface Base64ConversionVariables {
  text: string;
  conversionType: 'encode' | 'decode';
}

export function useBase64Converter() {
  return useMutation<Base64ConversionResult, Error, Base64ConversionVariables>({
    mutationFn: async ({ text, conversionType }: Base64ConversionVariables) => {
      const formData = new FormData();
      formData.append('text', text);
      formData.append('type', conversionType);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.developer.base64}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Base64 conversion failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Base64 conversion successful!');
    },
    onError: (error) => {
      console.error('Base64 conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Base64 conversion failed');
      } else {
        toast.error('Base64 conversion failed');
      }
    },
  });
}