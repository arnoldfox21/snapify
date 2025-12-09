import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { API_ENDPOINTS } from '@/lib/constants';
import apiClient from '@/lib/api';

interface CompressVariables {
  file: File;
  quality: number;
  format: 'auto' | 'jpeg' | 'png' | 'webp';
  token: string;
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
    mutationFn: async ({ file, quality, format, token }: CompressVariables) => {
      const { blob, filename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.image.compress,
        file,
        { quality, format, token }
      );

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);

      const responseFilename = filename || `compressed-image.${format === 'auto' ? file.type.split('/')[1] : format}`;
      const compressedSize = blob.size;
      const originalSize = file.size;
      const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100);

      return {
        success: true,
        message: 'Image compressed successfully',
        filename: responseFilename,
        downloadUrl,
        originalName: file.name, // Keep originalName from the input file
        originalSize,
        compressedSize,
        compressionRatio: compressionRatio > 0 ? compressionRatio : 0, // Ensure non-negative ratio
        format: format === 'auto' ? file.type.split('/')[1] : format
      };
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
