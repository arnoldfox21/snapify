import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { pdfApi } from "@/lib/api";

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

export function usePdfMerge() {
  return useMutation<MergeResult, Error, MergeVariables>({
    mutationFn: async ({ files, token }: MergeVariables) => {
      const result = await pdfApi.merge(files, token);

      return {
        success: true,
        message: 'PDFs merged successfully',
        filename: result.filename,
        filesMerged: result.filesMerged,
        size: result.size,
        data: result.data
      };
    },
    onSuccess: () => {
      toast.success('PDFs merged successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to merge PDFs');
    },
  });
}