import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface ImageConversionResult {
  success: boolean;
  message: string;
  filename: string;
  originalFormat: string;
  targetFormat: string;
  data: string;
}

interface ImageConversionVariables {
  file: File;
  format: string;
}

export function useImageConverter() {
  return useMutation<ImageConversionResult, Error, ImageConversionVariables>({
    mutationFn: async ({ file, format }: ImageConversionVariables) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('format', format);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.image.convert}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Image conversion failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Image converted successfully!');
    },
    onError: (error) => {
      console.error('Image conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Image conversion failed');
      } else {
        toast.error('Image conversion failed');
      }
    },
  });
}