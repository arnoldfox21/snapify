import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { PDFDocument } from "pdf-lib";

interface MergeResult {
  success: boolean;
  message: string;
  filename: string;
  filesMerged: number;
  size: number;
  data: Blob;
}

interface MergeVariables {
  files: File[];
  token: string;
}

import { useTranslation } from "react-i18next";

export function usePdfMerge() {
  const { t } = useTranslation('merge-pdf');

  return useMutation<MergeResult, Error, MergeVariables>({
    mutationFn: async ({ files }: MergeVariables) => {
      // Client-side merging using pdf-lib

      const mergedPdf = await PDFDocument.create();

      for (const file of files) {
        const fileBuffer = await file.arrayBuffer();
        const srcDoc = await PDFDocument.load(fileBuffer);
        const copiedPages = await mergedPdf.copyPages(srcDoc, srcDoc.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes as unknown as BlobPart], { type: 'application/pdf' });
      const filename = `${new Date().getTime()}_merged.pdf`;

      return {
        success: true,
        message: 'PDFs merged successfully',
        filename: filename,
        filesMerged: files.length,
        size: mergedPdfBytes.length,
        data: blob
      };
    },
    onSuccess: () => {
      toast.success(t('toasts.success') || 'PDFs merged successfully!');
    },
    onError: (error) => {
      toast.error(error.message || t('toasts.error') || 'Failed to merge PDFs');
    },
  });
}