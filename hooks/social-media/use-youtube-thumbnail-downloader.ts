import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { API_URLS, API_ENDPOINTS } from "@/lib/constants";

interface YouTubeThumbnailResult {
  success: boolean;
  message: string;
  thumbnails: Array<{
    quality: string;
    url: string;
    width: number;
    height: number;
  }>;
}

interface YouTubeThumbnailVariables {
  url: string;
}

export function useYoutubeThumbnailDownloader() {
  return useMutation<YouTubeThumbnailResult, Error, YouTubeThumbnailVariables>({
    mutationFn: async ({ url }: YouTubeThumbnailVariables) => {
      const formData = new FormData();
      formData.append('url', url);

      const response = await fetch(`${API_URLS.default}${API_ENDPOINTS.social.youtube}`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'YouTube thumbnail download failed');
      }

      return response.json();
    },
    onSuccess: (data) => {
      toast.success(data.message || 'YouTube thumbnails fetched successfully!');
    },
    onError: (error) => {
      console.error('YouTube thumbnail download error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'YouTube thumbnail download failed');
      } else {
        toast.error('YouTube thumbnail download failed');
      }
    },
  });
}