import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface MergeResult {
  success: boolean;
  message: string;
  filename: string;
  data: Blob;
}

interface MergeVariables {
  files: File[];
}

export function usePdfMerge() {
  return useMutation<MergeResult, Error, MergeVariables>({
    mutationFn: async ({ files }: MergeVariables) => {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('files', file);
      });

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.pdf.merge}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Merge failed');
      }

      // The backend returns the file blob directly
      const blob = await response.blob();
      const filename = response.headers.get('Content-Disposition')?.split('filename="')[1]?.split('"')[0] || 'merged.pdf';

      return {
        success: true,
        message: 'PDFs merged successfully',
        filename,
        data: blob
      };
    },
    onSuccess: (data) => {
      toast.success(data.message || 'PDFs merged successfully!');
    },
    onError: (error) => {
      console.error('❌ Merge error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Merge failed');
      } else {
        toast.error('Merge failed');
      }
    },
  });
}