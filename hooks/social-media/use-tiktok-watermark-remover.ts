import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { saveAs } from "file-saver";
import { validateUrl } from "@/lib/platform-detection";
import { DownloadProgress } from "@/components/download-manager/download-manager";

export interface TikTokDownloadResult {
  success: boolean;
  message: string;
  mediaType: 'video' | 'audio';
  filename: string;
  url: string;
  thumbnail?: string;
  duration?: number | string;
  size?: string;
  quality?: string;
  downloadId?: string;
  audioUrl?: string;
}

export interface TikTokDownloadVariables {
  url: string;
  options?: {
    format?: string;
    quality?: string;
    removeWatermark?: boolean;
    extractAudio?: boolean;
    includeThumbnail?: boolean;
  };
  onProgress?: (progress: DownloadProgress) => void;
}

export function useTiktokWatermarkRemover() {
  return useMutation<TikTokDownloadResult, Error, TikTokDownloadVariables>({
    mutationFn: async ({ url, options: _options, onProgress }: TikTokDownloadVariables) => {
      try {
        // Validate URL
        const validation = validateUrl(url);
        if (!validation.isValid) {
          throw new Error(validation.error || 'Invalid TikTok URL');
        }

        // Create progress tracking
        const downloadId = `tt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Initialize progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'tiktok',
            title: 'TikTok Video',
            url: url,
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
        const result = await downloadMedia(url);

        if (!result.success || !result.medias || result.medias.length === 0) {
          throw new Error(result.error || 'Failed to fetch TikTok video information');
        }

        const media = result.medias[0]; // Use the first available media (usually HD or default)
        const videoUrl = media.url;

        // Update progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'tiktok',
            title: result.title || 'TikTok Video',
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

        // Download video content
        // Note: We might need a proxy or relay if CORS is an issue, but for now try direct fetch
        // If direct fetch fails due to CORS, we might need a server-side proxy route.
        const response = await fetch(videoUrl);
        if (!response.ok) {
          // Fallback: If direct fetch fails, we might need to instruct user to click a link
          // But for this refactor, we assume direct fetch or we return the URL for the UI to handle.
          // However, to keep consistent with previous behavior of "downloading" in browser:
          throw new Error('Failed to download video file directly. The link might be protected.');
        }

        const blob = await response.blob();
        const fileSize = blob.size;

        // Generate filename
        const timestamp = new Date().toISOString().slice(0, 10);
        const contentTitle = (result.title || 'tiktok-video')
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, '')
          .replace(/\s+/g, '-')
          .slice(0, 50);

        const videoExtension = media.extension || 'mp4';
        const videoFilename = `${contentTitle}-${timestamp}.${videoExtension}`;

        // Update progress to completion
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'tiktok',
            title: result.title || 'TikTok Video',
            url: url,
            status: 'completed',
            progress: 100,
            bytesDownloaded: fileSize,
            totalBytes: fileSize,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0,
            result: {
              mediaUrl: URL.createObjectURL(blob),
              thumbnail: result.thumbnail,
              format: videoExtension,
              quality: media.quality,
              filename: videoFilename
            }
          });
        }

        // Save video file
        saveAs(blob, videoFilename);

        return {
          success: true,
          message: `TikTok video downloaded successfully!`,
          mediaType: 'video',
          filename: videoFilename,
          url: videoUrl,
          thumbnail: result.thumbnail,
          duration: result.duration,
          size: formatFileSize(fileSize),
          quality: media.quality,
          downloadId,
        };

      } catch (error) {
        console.error('TikTok download error:', error);

        // Update progress to error state
        if (onProgress && error instanceof Error) {
          const errorId = `tt-error-${Date.now()}`;
          onProgress({
            id: errorId,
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
      toast.success(data.message || 'TikTok content downloaded successfully!');
    },
    onError: (error) => {
      console.error('TikTok download error:', error);
      if (error instanceof Error) {
        toast.error(error.message || 'TikTok download failed');
      } else {
        toast.error('TikTok download failed');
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