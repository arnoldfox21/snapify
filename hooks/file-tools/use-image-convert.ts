import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface ConvertResult {
  success: boolean;
  message: string;
  filename: string;
  downloadUrl: string;
  originalName: string;
  originalFormat: string;
  targetFormat: string;
  originalSize: number;
  convertedSize: number;
  compressionRatio: number;
  dimensions: {
    original: { width: number; height: number };
    converted: { width: number; height: number };
  };
}

interface ConvertVariables {
  file: File;
  format: string;
}

export function useImageConvert() {
  return useMutation<ConvertResult, Error, ConvertVariables>({
    mutationFn: async ({ file, format }: ConvertVariables) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('format', format);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.image.convert}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Conversion failed');
      }

      // Get blob from response
      const blob = await response.blob();

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);

      // Get filename from header or generate one
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = 'converted-image.' + format;
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match && match[1]) {
          filename = match[1];
        }
      }

      // Calculate stats
      const originalSize = file.size;
      const convertedSize = blob.size;
      const compressionRatio = Math.round((1 - convertedSize / originalSize) * 100);

      // Return result matching the interface
      // Note: Dimensions are not available without reading the image, 
      // but we can omit them or set to 0 as they are just for display
      return {
        success: true,
        message: 'Image converted successfully',
        filename,
        downloadUrl, // This is now a blob URL
        originalName: file.name,
        originalFormat: file.type.split('/')[1] || '',
        targetFormat: format,
        originalSize,
        convertedSize,
        compressionRatio: compressionRatio > 0 ? compressionRatio : 0,
        dimensions: {
          original: { width: 0, height: 0 },
          converted: { width: 0, height: 0 }
        }
      };
    },
    onSuccess: (data) => {
      toast.success('Image converted successfully!');
    },
    onError: (error) => {
      console.error('❌ Conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Conversion failed');
      } else {
        toast.error('Conversion failed');
      }
    },
  });
}
