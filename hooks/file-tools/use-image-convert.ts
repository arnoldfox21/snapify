import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_ENDPOINTS } from "@/lib/constants";
import apiClient from "@/lib/api";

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
  quality?: number;
  token: string;
}

export function useImageConvert() {
  return useMutation<ConvertResult, Error, ConvertVariables>({
    mutationFn: async ({ file, format, quality, token }: ConvertVariables) => {
      const { blob, filename } = await apiClient.uploadFileBlob(
        API_ENDPOINTS.image.convert,
        file,
        { format, quality: quality?.toString(), token }
      );

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);

      const responseFilename = filename || `converted-image.${format}`;
      // Calculate stats
      const originalSize = file.size;
      const convertedSize = blob.size;
      const compressionRatio = Math.round((1 - convertedSize / originalSize) * 100);

      // Return result matching the interface
      return {
        success: true,
        message: 'Image converted successfully',
        filename: responseFilename,
        downloadUrl, // This is now a blob URL
        originalName: file.name,
        originalFormat: file.type.split('/')[1] || '',
        targetFormat: format,
        size: convertedSize,
        originalSize: originalSize,
        convertedSize: convertedSize, // Required by interface
        compressedSize: convertedSize, // Kept for consistency if generic interface uses it
        compressionRatio: compressionRatio > 0 ? compressionRatio : 0,
        dimensions: {
          original: { width: 0, height: 0 },
          converted: { width: 0, height: 0 }
        }
      };
    },
    onSuccess: () => {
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
