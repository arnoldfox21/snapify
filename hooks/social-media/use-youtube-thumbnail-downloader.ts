import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { validateUrl } from "@/lib/platform-detection";
import { DownloadProgress } from "@/components/download-manager/download-manager";

export interface YouTubeThumbnailResult {
  success: boolean;
  message: string;
  videoId?: string;
  title?: string;
  thumbnails: Array<{
    quality: string;
    url: string;
    width: number;
    height: number;
    size?: number;
  }>;
}

export interface YouTubeDownloadVariables {
  url: string;
  options?: {
    format?: string;
    quality?: string;
    includeMetadata?: boolean;
  };
  onProgress?: (progress: DownloadProgress) => void;
}

export function useYoutubeThumbnailDownloader() {
  return useMutation<YouTubeThumbnailResult, Error, YouTubeDownloadVariables>({
    mutationFn: async ({ url, onProgress }: YouTubeDownloadVariables) => {
      try {
        // Validate URL
        const validation = validateUrl(url);
        if (!validation.isValid) {
          throw new Error(validation.error || 'Invalid YouTube URL');
        }

        // Create progress tracking
        const downloadId = `yt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        // Initialize progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'youtube',
            title: 'YouTube Thumbnails',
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
          // Fallback: If no medias returned, but we have a thumbnail, we can use that.
          if (result.thumbnail) {
            // Construct a result with just the thumbnail
            const thumbnailResult: YouTubeThumbnailResult = {
              success: true,
              message: "Thumbnail found",
              title: result.title,
              thumbnails: [{
                quality: "Default",
                url: result.thumbnail,
                width: 0,
                height: 0
              }]
            };
            return thumbnailResult;
          }
          throw new Error(result.error || 'Failed to fetch YouTube thumbnails');
        }

        // Update progress
        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'youtube',
            title: result.title || 'YouTube Thumbnails',
            url: url,
            status: 'processing',
            progress: 50,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0
          });
        }

        // Map server action result to YouTubeThumbnailResult
        // Note: btch-downloader might return video links for YouTube, not just thumbnails.
        // But for this hook, we are interested in thumbnails.
        // If the server action returns thumbnails in 'medias' (if we updated it to do so), we use them.
        // Otherwise we might need to rely on the 'thumbnail' field from the result.

        // Since btch-downloader for youtube returns video links, we might need to manually construct thumbnail URLs if not provided.
        // However, let's assume for now we just want to download what is available.
        // BUT, the hook is named "useYoutubeThumbnailDownloader".
        // If the user wants thumbnails, we should probably stick to the logic of extracting thumbnails from the ID, 
        // OR check if btch-downloader provides them.
        // The previous implementation generated thumbnails from ID.
        // Let's keep the thumbnail generation logic if btch-downloader doesn't give us a list of thumbnails.

        // Actually, let's look at what we have. We have `result.thumbnail`.
        // We can also try to extract the ID from the URL and generate standard YouTube thumbnail URLs.

        const videoId = extractYoutubeId(url);
        let thumbnails: Array<{ quality: string, url: string, width: number, height: number, size?: number }> = [];

        if (videoId) {
          thumbnails = [
            {
              quality: 'Max',
              url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
              width: 1280, height: 720
            },
            {
              quality: 'High',
              url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
              width: 480, height: 360
            },
            {
              quality: 'Medium',
              url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
              width: 320, height: 180
            },
            {
              quality: 'Default',
              url: `https://img.youtube.com/vi/${videoId}/default.jpg`,
              width: 120, height: 90
            }
          ];
        } else if (result.thumbnail) {
          thumbnails.push({
            quality: "Default",
            url: result.thumbnail,
            width: 0,
            height: 0
          });
        }

        // Download all thumbnails in parallel to get sizes and blobs (but don't save yet)
        const downloadedThumbnails = await Promise.all(
          thumbnails.map(async (thumbnail) => {
            try {
              const response = await fetch(thumbnail.url);
              if (!response.ok) throw new Error("Failed");
              const blob = await response.blob();
              return { ...thumbnail, size: blob.size, blob };
            } catch {
              return null;
            }
          })
        );

        interface ThumbnailWithBlob {
          quality: string;
          url: string;
          width: number;
          height: number;
          size: number;
          blob: Blob;
        }

        const validThumbnails = downloadedThumbnails.filter(t => t !== null) as Array<ThumbnailWithBlob>;

        if (onProgress) {
          onProgress({
            id: downloadId,
            platform: 'youtube',
            title: result.title || 'YouTube Thumbnails',
            url: url,
            status: 'completed',
            progress: 100,
            bytesDownloaded: 0,
            totalBytes: 0,
            speed: 0,
            eta: 0,
            startTime: Date.now(),
            retries: 0
          });
        }

        return {
          success: true,
          message: `Successfully generated ${validThumbnails.length} YouTube thumbnails!`,
          videoId: videoId || undefined,
          title: result.title,
          thumbnails: validThumbnails.map(t => ({
            quality: t.quality,
            url: t.url,
            width: t.width,
            height: t.height,
            size: t.size
          }))
        };

      } catch (error) {
        console.error('YouTube thumbnail download error:', error);

        // Update progress to error state
        if (onProgress && error instanceof Error) {
          const errorId = `yt-error-${Date.now()}`;
          onProgress({
            id: errorId,
            platform: 'youtube',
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
      toast.success(data.message || 'YouTube thumbnails downloaded successfully!');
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

function extractYoutubeId(url: string): string | null {
  const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[7].length == 11) ? match[7] : null;
}
