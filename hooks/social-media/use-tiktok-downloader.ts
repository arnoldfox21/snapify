import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { toast } from "sonner";
import { DownloadItem } from "@/components/download-manager/download-manager";
import { validateUrl } from "@/lib/platform-detection";

export interface TikTokDownloadResult {
  success: boolean;
  message: string;
  mediaType: 'video' | 'image' | 'audio';
  filename: string;
  title: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  size?: string;
  quality?: string;
  downloadId?: string;
  blobUrl?: string;
}

interface TikTokDownloadVariables {
  url: string;
  token: string;
  onProgress?: (progress: DownloadItem) => void;
}

export function useTikTokDownloader(): UseMutationResult<TikTokDownloadResult, Error, TikTokDownloadVariables> {
  return useMutation({
    mutationFn: async ({ url, onProgress, token }: TikTokDownloadVariables) => {
      // Validate URL
      const validation = validateUrl(url);
      if (!validation.isValid && !url.includes('tiktok')) {
        // Basic fallback check if platform detection doesn't support tiktok explicitly yet
        if (!url.includes('tiktok.com')) {
          throw new Error('Invalid TikTok URL');
        }
      }

      const downloadId = `tt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      if (onProgress) {
        onProgress({
          id: downloadId,
          platform: 'tiktok',
          title: 'TikTok Video',
          url: url,
          status: 'connecting',
          progress: 10,
          bytesDownloaded: 0,
          totalBytes: 0,
          speed: 0,
          eta: 0,
          startTime: Date.now(),
          retries: 0
        });
      }

      try {
        const { downloadMedia } = await import("@/app/actions/social-media");
        const result = await downloadMedia(url, token);

        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'tiktok',
            title: 'TikTok Video',
            url: url,
            status: 'downloading',
            progress: 50,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0
          });
        }

        if (!result.success || !result.medias || result.medias.length === 0) {
          throw new Error(result.error || 'Failed to download video');
        }

        const media = result.medias[0];

        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'tiktok',
            title: result.title || 'TikTok Video',
            url: url,
            status: 'completed',
            progress: 100,
            bytesDownloaded: media.size || 0,
            totalBytes: media.size || 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0
          });
        }

        return {
          success: true,
          message: 'TikTok video downloaded successfully!',
          mediaType: 'video',
          filename: `${result.title || 'tiktok'}.mp4`,
          title: result.title || 'TikTok Video',
          url: media.url,
          thumbnail: result.thumbnail,
          size: media.size ? `${(media.size / 1024 / 1024).toFixed(2)} MB` : undefined,
          downloadId
        };
      } catch (error: any) {
        if (onProgress) {
          onProgress({
            id: 'error',
            platform: 'tiktok',
            title: 'Download Failed',
            url: url,
            status: 'error',
            progress: 0,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0,
            error: error.message
          });
        }
        throw error;
      }
    },
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message || 'TikTok download failed');
    }
  });
}
