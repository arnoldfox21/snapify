import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { API_ENDPOINTS } from '@/lib/constants';
import apiClient from '@/lib/api';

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
      const { blob, filename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.image.compress,
        file,
        { quality, format }
      );

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);

      // Calculate stats (optional, as response headers might be missing if relying on blob only,
      // but uploadFileBlob returns headers so we can parse them if needed.
      // However, current apiClient.uploadFileBlob returns { blob, filename, headers }.
      // So we can extract stats easily!)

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
