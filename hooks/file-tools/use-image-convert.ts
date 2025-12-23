import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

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
      // 1. Load image into Image object
      const imageBitmap = await createImageBitmap(file);

      // 2. Create Canvas
      const canvas = document.createElement('canvas');
      canvas.width = imageBitmap.width;
      canvas.height = imageBitmap.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get canvas context');

      // 3. Draw image
      ctx.drawImage(imageBitmap, 0, 0);

      // 4. Convert to Blob
      const targetMimeType = `image/${format}`;
      // Map quality 1-100 to 0-1 for toBlob
      const qualityParam = quality ? quality / 100 : 0.92;

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => {
            if (b) resolve(b);
            else reject(new Error('Conversion failed'));
          },
          targetMimeType,
          qualityParam
        );
      });

      // Create object URL
      const downloadUrl = URL.createObjectURL(blob);
      const outputExtension = format === 'jpeg' ? 'jpg' : format;
      const responseFilename = `converted-${file.name.substring(0, file.name.lastIndexOf('.'))}.${outputExtension}`;

      // Calculate stats
      const originalSize = file.size;
      const convertedSize = blob.size;
      const compressionRatio = Math.round((1 - convertedSize / originalSize) * 100);

      return {
        success: true,
        message: 'Image converted successfully',
        filename: responseFilename,
        downloadUrl,
        originalName: file.name,
        originalFormat: file.type.split('/')[1] || '',
        targetFormat: format,
        size: convertedSize,
        originalSize: originalSize,
        convertedSize: convertedSize,
        compressionRatio: compressionRatio,
        dimensions: {
          original: { width: imageBitmap.width, height: imageBitmap.height },
          converted: { width: imageBitmap.width, height: imageBitmap.height }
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
