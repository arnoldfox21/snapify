import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { toast } from "sonner";
import { DownloadItem } from "@/components/download-manager/download-manager";
import { validateUrl } from "@/lib/platform-detection";

export interface DouyinDownloadResult {
  success: boolean;
  message: string;
  mediaType: 'video' | 'image' | 'audio';
  filename: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  size?: string;
  quality?: string;
  downloadId?: string;
  blobUrl?: string;
}

interface DouyinDownloadVariables {
  url: string;
  onProgress?: (progress: DownloadItem) => void;
}

export function useDouyinDownloader(): UseMutationResult<DouyinDownloadResult, Error, DouyinDownloadVariables> {
  return useMutation({
    mutationFn: async ({ url, onProgress }: DouyinDownloadVariables) => {
      // Validate URL
      const validation = validateUrl(url);
      if (!validation.isValid && !url.includes('douyin')) {
        // Basic fallback check if platform detection doesn't support douyin explicitly yet
        if (!url.includes('douyin.com')) {
          throw new Error('Invalid Douyin URL');
        }
      }

      const downloadId = `dy-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      if (onProgress) {
        onProgress({
          id: downloadId,
          platform: 'douyin',
          title: 'Douyin Video',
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
        const result = await downloadMedia(url);

        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'douyin',
            title: 'Douyin Video',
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
            platform: 'douyin',
            title: result.title || 'Douyin Video',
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
          message: 'Douyin video downloaded successfully!',
          mediaType: 'video',
          filename: `${result.title || 'douyin'}.mp4`,
          url: media.url,
          thumbnail: result.thumbnail,
          size: media.size ? `${(media.size / 1024 / 1024).toFixed(2)} MB` : undefined,
          downloadId
        };
      } catch (error: any) {
        if (onProgress) {
          onProgress({
            id: 'error',
            platform: 'douyin',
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
      toast.error(error.message || 'Douyin download failed');
    }
  });
}
