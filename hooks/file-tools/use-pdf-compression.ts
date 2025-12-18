import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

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

import { useTranslation } from "react-i18next";

export function usePdfCompression() {
  const { t } = useTranslation('compress-pdf');

  return useMutation<CompressionResult, Error, CompressionVariables>({
    mutationFn: async ({ file }: CompressionVariables) => {

      const arrayBuffer = await file.arrayBuffer();
      const originalSize = arrayBuffer.byteLength;

      const pdfDoc = await PDFDocument.load(arrayBuffer);

      const compressedBytes = await pdfDoc.save({
        useObjectStreams: true,
        updateFieldAppearances: false
      });

      const compressedSize = compressedBytes.length;
      const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100);


      const blob = new Blob([compressedBytes as unknown as BlobPart], { type: 'application/pdf' });

      const filename = `${file.name.replace(/\.pdf$/i, '')}_compressed.pdf`;

      return {
        success: true,
        message: `PDF compressed successfully (${compressionRatio}% size reduction)`,
        filename: filename,
        originalSize: originalSize,
        compressedSize: compressedSize,
        compressionRatio: compressionRatio,
        data: blob
      };
    },
    onSuccess: (data) => {
      toast.success(t('toasts.success', { ratio: data.compressionRatio }) || data.message || 'PDF compressed successfully!');
    },
    onError: (error) => {
      toast.error(error.message || t('toasts.error') || 'Failed to compress PDF');
    },
  });
}