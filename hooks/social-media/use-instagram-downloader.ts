import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { validateUrl } from "@/lib/platform-detection";
import { DownloadProgress } from "@/components/download-manager/download-manager";

export interface InstagramDownloadResult {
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

export interface InstagramDownloadVariables {
  url: string;
  options?: {
    format?: string;
    quality?: string;
    includeThumbnail?: boolean;
  };
  token: string;
  onProgress?: (progress: DownloadProgress) => void;
}

export function useInstagramDownloader() {
  return useMutation<InstagramDownloadResult, Error, InstagramDownloadVariables>({
    mutationFn: async ({ url, onProgress, token }: InstagramDownloadVariables) => {
      try {
        // Validate URL
        const validation = validateUrl(url);
        if (!validation.isValid) {
          throw new Error(validation.error || 'Invalid Instagram URL');
        }

        // Create progress tracking
        const downloadId = `ig-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Initialize progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'instagram',
            title: 'Instagram Content',
            url,
            status: 'connecting',
            progress: 0,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0
          });
        }

        // Call server action to get media info
        const { downloadMedia } = await import("@/app/actions/social-media");
        const result = await downloadMedia(url, token);

        if (!result.success || !result.medias || result.medias.length === 0) {
          throw new Error(result.error || 'Failed to fetch Instagram content');
        }

        const media = result.medias[0];
        const contentUrl = media.url;

        // Update progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'instagram',
            title: result.title || 'Instagram Content',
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

        // Update progress to completion
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'instagram',
            title: result.title || 'Instagram Content',
            url: url,
            status: 'completed',
            progress: 100,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0,
            result: {
              mediaUrl: contentUrl,
              thumbnail: result.thumbnail,
              format: media.extension || 'mp4',
              quality: media.quality,
              filename: `${result.title || 'instagram'}.${media.extension || 'mp4'}`
            }
          });
        }

        // Return success result
        return {
          success: true,
          message: `Instagram content processed successfully!`,
          mediaType: (media.extension || 'mp4') === 'mp4' ? 'video' : 'image',
          filename: `${result.title || 'instagram'}.${media.extension || 'mp4'}`,
          url: contentUrl,
          thumbnail: result.thumbnail,
          size: media.size ? formatFileSize(media.size) : 'Unknown',
          quality: media.quality,
          downloadId
        };

      } catch (error) {
        console.error('Instagram download error:', error);

        // Update progress to error state
        if (onProgress && error instanceof Error) {
          const errorId = `ig-error-${Date.now()}`;
          onProgress({
            id: errorId,
            platform: 'instagram',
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
// Helper function to format file size
function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
