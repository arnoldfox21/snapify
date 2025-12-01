import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface TikTokWatermarkRemovalResult {
  success: boolean;
  message: string;
  filename: string;
  data: string;
  duration?: string;
}

interface TikTokWatermarkRemovalVariables {
  url: string;
}

export function useTiktokWatermarkRemover() {
  return useMutation<TikTokWatermarkRemovalResult, Error, TikTokWatermarkRemovalVariables>({
    mutationFn: async ({ url }: TikTokWatermarkRemovalVariables) => {
      const formData = new FormData();
      formData.append('url', url);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.social.tiktok}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'TikTok watermark removal failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'TikTok watermark removed successfully!');
    },
    onError: (error) => {
      console.error('TikTok watermark removal error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'TikTok watermark removal failed');
      } else {
        toast.error('TikTok watermark removal failed');
      }
    },
  });
}