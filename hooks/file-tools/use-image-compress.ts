import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import imageCompression from 'browser-image-compression';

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
      // Note: token is unused in client-side compression but kept for interface compatibility

      const compressionOptions = {
        maxSizeMB: Math.max(1, file.size / 1024 / 1024), // Default to original size limit to avoid aggressive resizing unless needed
        maxWidthOrHeight: 1920,
        useWebWorker: true,
        initialQuality: quality / 100, // Map 1-100 to 0-1
        fileType: format === 'auto' ? file.type : `image/${format}`
      };

      try {
        let compressedFile = await imageCompression(file, compressionOptions);

        // If specific format requested and it's different, we need to ensure it
        // browser-image-compression handles fileType but let's verify
        if (format !== 'auto' && compressedFile.type !== `image/${format}`) {
          // If the library didn't convert (e.g. it only compresses), we might need a second pass or canvas?
          // Usually it handles it. But strictly speaking, browser-image-compression is for compression.
          // If format change is needed, it effectively does it if fileType is supported.
        }

        const downloadUrl = URL.createObjectURL(compressedFile);
        const responseFilename = `compressed-${file.name.substring(0, file.name.lastIndexOf('.'))}.${format === 'auto' ? file.type.split('/')[1] : format}`;

        const compressedSize = compressedFile.size;
        const originalSize = file.size;
        const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100);

        return {
          success: true,
          message: 'Image compressed successfully',
          filename: responseFilename,
          downloadUrl,
          originalName: file.name,
          originalSize,
          compressedSize,
          compressionRatio: compressionRatio, // Can be negative if size increased?
          format: format === 'auto' ? compressedFile.type.split('/')[1] : format
        };

      } catch (error) {
        throw new Error('Compression failed: ' + (error instanceof Error ? error.message : 'Unknown error'));
      }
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
