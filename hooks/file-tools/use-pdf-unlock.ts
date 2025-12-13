
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { pdfApi } from '@/lib/api';

interface UnlockVariables {
  file: File;
  password: string;
  token: string;
}

interface UnlockResult {
  success: boolean;
  message: string;
  filename: string;
  downloadUrl: string;
  originalName: string;
  originalSize: number;
  unlockedSize: number;
}

export function usePdfUnlock() {
  return useMutation<UnlockResult, Error, UnlockVariables>({
    mutationFn: async ({ file, password, token }: UnlockVariables) => {
      const result = await pdfApi.unlock(file, password, token);

      // Create object URL
      const downloadUrl = URL.createObjectURL(result.data);

      return {
        success: true,
        message: 'PDF unlocked successfully',
        filename: result.filename,
        downloadUrl,
        originalName: file.name,
        originalSize: file.size,
        unlockedSize: result.size
      };
    },
    onError: (error) => {
      console.error('❌ Unlock error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Failed to unlock PDF');
      } else {
        toast.error('Failed to unlock PDF');
      }
    },
  });
}
