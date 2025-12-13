
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { pdfApi } from '@/lib/api';

interface ProtectVariables {
  file: File;
  password: string;
  token: string;
}

interface ProtectResult {
  success: boolean;
  message: string;
  filename: string;
  downloadUrl: string;
  originalName: string;
  originalSize: number;
  protectedSize: number;
}

export function usePdfProtect() {
  return useMutation<ProtectResult, Error, ProtectVariables>({
    mutationFn: async ({ file, password, token }: ProtectVariables) => {
      const result = await pdfApi.protect(file, password, token);

      // Create object URL
      const downloadUrl = URL.createObjectURL(result.data);

      return {
        success: true,
        message: 'PDF protected successfully',
        filename: result.filename,
        downloadUrl,
        originalName: file.name,
        originalSize: file.size,
        protectedSize: result.size
      };
    },
    onError: (error) => {
      console.error('❌ Protection error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Failed to protect PDF');
      } else {
        toast.error('Failed to protect PDF');
      }
    },
  });
}
