import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface PdfToWordResult {
  success: boolean;
  message: string;
  filename: string;
  wordCount: number;
  pageCount: number;
  data: string;
}

interface PdfToWordVariables {
  file: File;
}

export function usePdfToWord() {
  return useMutation<PdfToWordResult, Error, PdfToWordVariables>({
    mutationFn: async ({ file }: PdfToWordVariables) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.pdf.toWord}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'PDF to Word conversion failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'PDF converted to Word successfully!');
    },
    onError: (error) => {
      console.error('PDF to Word conversion error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'PDF to Word conversion failed');
      } else {
        toast.error('PDF to Word conversion failed');
      }
    },
  });
}