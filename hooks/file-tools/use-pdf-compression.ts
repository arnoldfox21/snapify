import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { pdfApi } from "@/lib/api";

interface CompressionResult {
  success: boolean;
  message: string;
  filename: string;
  downloadUrl: string;
  originalSize: number;
  compressedSize: number;
  compressionRatio: number;
  data: Blob;
}

interface CompressionVariables {
  file: File;
  quality: string;
  token: string;
}

export function usePdfCompression() {
  return useMutation<CompressionResult, Error, CompressionVariables>({
    mutationFn: async ({ file, quality, token }: CompressionVariables) => {
      // Map quality string to allowed types if necessary, though pdfApi accepts string in FormData usually.
      // pdfApi type definition says 'low' | 'medium' | 'high'.
      // If quality is just a string, we might need to cast or validate.
      // Assuming quality from UI matches.

      const result = await pdfApi.compress(file, quality as 'low' | 'medium' | 'high', token);

      const downloadUrl = URL.createObjectURL(result.blob);

      return {
        success: true,
        message: 'PDF compressed successfully',
        filename: result.filename,
        downloadUrl,
        originalSize: result.originalSize,
        compressedSize: result.compressedSize,
        compressionRatio: result.compressionRatio,
        data: result.blob
      };
    },
    onSuccess: (data) => {
      toast.success(data.message || 'PDF compressed successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to compress PDF');
    },
  });
}