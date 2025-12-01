import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface PdfMergeResult {
  success: boolean;
  message: string;
  filename: string;
  mergedSize: number;
  pageCount: number;
  data: string;
}

interface PdfMergeVariables {
  files: File[];
}

export function usePdfMerge() {
  return useMutation<PdfMergeResult, Error, PdfMergeVariables>({
    mutationFn: async ({ files }: PdfMergeVariables) => {
      const formData = new FormData();
      files.forEach((file, index) => {
        formData.append(`file${index}`, file);
      });

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.pdf.merge}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'PDF merge failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'PDFs merged successfully!');
    },
    onError: (error) => {
      console.error('PDF merge error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'PDF merge failed');
      } else {
        toast.error('PDF merge failed');
      }
    },
  });
}