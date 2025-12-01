import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface CompressionResult {
  success: boolean;
  message: string;
  filename: string;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  data: Blob;
}

interface CompressionVariables {
  file: File;
  quality: string;
}

export function usePdfCompression() {
  return useMutation<CompressionResult, Error, CompressionVariables>({
    mutationFn: async ({ file, quality }: CompressionVariables) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('quality', quality);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.pdf.compress}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Compression failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'PDF compressed successfully!');
    },
    onError: (error) => {
      console.error('❌ Compression error:', error);
      if (error instanceof Error) {
        console.error('❌ Error message:', error.message);
        toast.error(error.message || 'Compression failed');
      } else {
        toast.error('Compression failed');
      }
    },
  });
}