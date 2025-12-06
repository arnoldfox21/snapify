import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { API_ENDPOINTS, API_URLS } from '@/lib/constants';

interface CompressVariables {
  file: File;
  quality: number;
  format: 'auto' | 'jpeg' | 'png' | 'webp';
}

interface CompressResult {
  success: true;
  message: string;
  filename: string;
  downloadUrl: string;
  originalName: string;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  format: string;
}

export function useImageCompress() {
  return useMutation<CompressResult, Error, CompressVariables>({
    mutationFn: async ({ file, quality, format }: CompressVariables) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('quality', quality.toString());
      formData.append('format', format);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.image.compress}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Compression failed');
      }

      // Get blob from response
      const blob = await response.blob();

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);

      // Get filename from header or generate one
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = 'compressed-image.' + (format === 'auto' ? file.type.split('/')[1] : format);
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match && match[1]) {
          filename = match[1];
        }
      }

      // Calculate stats
      const originalSize = file.size;
      const compressedSize = blob.size;
      const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100);

      return {
        success: true,
        message: 'Image compressed successfully',
        filename,
        downloadUrl,
        originalName: file.name,
        originalSize,
        compressedSize,
        compressionRatio: compressionRatio > 0 ? compressionRatio : 0,
        format: format === 'auto' ? file.type.split('/')[1] : format
      };
    },
    onSuccess: (data) => {
      toast.success(`Image compressed successfully! Saved ${data.compressionRatio}%`);
    },
    onError: (error) => {
      console.error('❌ Compression error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Compression failed');
      } else {
        toast.error('Compression failed');
      }
    },
  });
}
