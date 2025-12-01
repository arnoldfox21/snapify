import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface InstagramDownloadResult {
  success: boolean;
  message: string;
  mediaType: string;
  filename: string;
  data: string;
  thumbnail?: string;
}

interface InstagramDownloadVariables {
  url: string;
}

export function useInstagramDownloader() {
  return useMutation<InstagramDownloadResult, Error, InstagramDownloadVariables>({
    mutationFn: async ({ url }: InstagramDownloadVariables) => {
      const formData = new FormData();
      formData.append('url', url);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.social.instagram}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Instagram download failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'Instagram media downloaded successfully!');
    },
    onError: (error) => {
      console.error('Instagram download error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'Instagram download failed');
      } else {
        toast.error('Instagram download failed');
      }
    },
  });
}