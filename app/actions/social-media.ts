"use server";

import { ttdl, igdl, fbdown, youtube } from "btch-downloader";

export interface MediaDownloadResult {
  success: boolean;
  url?: string;
  title?: string;
  thumbnail?: string;
  duration?: string;
  source?: string;
  medias?: Array<{
    url: string;
    quality: string;
    extension: string;
    size?: number;
    formattedSize?: string;
  }>;
  error?: string;
}

interface BtchMediaItem {
  url: string;
  quality?: string;
  extension?: string;
  size?: number;
  formattedSize?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

interface BtchResult {
  url?: string | string[];
  video?: string | string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mp4?: string | string[] | { [key: string]: any };
  sd?: string;
  hd?: string;
  title?: string;
  desc?: string;
  thumbnail?: string;
  thumb?: string;
  image?: string;
  duration?: string;
  source?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  result?: any; // Keep specific result as any because it varies wildly
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: BtchMediaItem[] | BtchMediaItem | any; // AIO data can be array or object
  medias?: BtchMediaItem[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  media?: any; // Sometimes it's 'media'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export async function downloadMedia(url: string): Promise<MediaDownloadResult> {
  try {
    if (!url) {
      return { success: false, error: "URL is required" };
    }

    let result: BtchResult | null = null;

    if (url.includes("tiktok.com")) {
      result = await ttdl(url);
    } else if (url.includes("instagram.com")) {
      try {
        result = await igdl(url);
        console.log("igdl result:", JSON.stringify(result, null, 2));
      } catch (e) {
        console.error("igdl error:", e);
        result = null;
      }

      // Fallback to aio if igdl fails or returns empty result
      if (!result || (Array.isArray(result.result) && result.result.length === 0) || (!result.url && !result.video && !result.media)) {
        console.log("igdl failed or empty, trying aio...");
        try {
          // Import aio dynamically to avoid issues if it's not exported in the same way
          const { aio } = await import("btch-downloader");
          result = await aio(url);
          console.log("aio result:", JSON.stringify(result, null, 2));
        } catch (e) {
          console.error("aio error:", e);
          // If aio also fails, we might want to return a specific error or let it fall through
        }
      }
    } else if (url.includes("facebook.com") || url.includes("fb.watch")) {
      result = await fbdown(url);
    } else if (url.includes("youtube.com") || url.includes("youtu.be")) {
      result = await youtube(url);
    } else {
      return { success: false, error: "Unsupported platform" };
    }

    if (!result) {
      return { success: false, error: "Failed to download media. No result returned." };
    }

    // Normalize the output based on what btch-downloader returns
    const medias = [];

    // Handle different result structures
    // TikTok usually returns video array or url
    if (result.video) {
      if (Array.isArray(result.video)) {
        result.video.forEach((v: string) => {
          medias.push({
            url: v,
            quality: "HD", // Assumption
            extension: "mp4"
          });
        });
      } else {
        medias.push({
          url: result.video,
          quality: "HD",
          extension: "mp4"
        });
      }
    }

    // Instagram/Facebook might return url or links
    if (result.url) {
      if (Array.isArray(result.url)) {
        result.url.forEach((u: string) => {
          medias.push({
            url: u,
            quality: "Default",
            extension: "mp4"
          });
        });
      } else {
        medias.push({
          url: result.url,
          quality: "Default",
          extension: "mp4" // Default assumption
        });
      }
    }

    // Some platforms might return 'sd' and 'hd' properties
    if (result.sd) {
      medias.push({
        url: result.sd,
        quality: "SD",
        extension: "mp4"
      });
    }
    if (result.hd) {
      medias.push({
        url: result.hd,
        quality: "HD",
        extension: "mp4"
      });
    }

    // Some might return a 'links' array or similar (YouTube often does)
    if (result.mp4) {
      if (Array.isArray(result.mp4)) {
        result.mp4.forEach((link: string) => {
          medias.push({
            url: link,
            quality: "Video",
            extension: "mp4"
          });
        });
      }
    }

    // Handle igdl format (result.result array)
    if (result.result && Array.isArray(result.result)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      result.result.forEach((item: any) => {
        if (item.url) {
          medias.push({
            url: item.url,
            quality: "Default",
            extension: "mp4", // Assumption
            thumbnail: item.thumbnail
          });
        }
      });
    }

    // Handle AIO format (result.data array or object)
    if (result.data) {
      if (Array.isArray(result.data)) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        result.data.forEach((item: any) => {
          if (item.url) {
            medias.push({
              url: item.url,
              quality: item.quality || "Default",
              extension: item.extension || "mp4",
              size: item.size,
              formattedSize: item.formattedSize
            });
          }
        });
      } else if (typeof result.data === 'object') {
        if (result.data.url) {
          // Handle single object data from AIO
          medias.push({
            url: result.data.url,
            quality: "Default",
            extension: "mp4", // Assumption
            size: result.data.size,
            formattedSize: result.data.formattedSize
          });
        } else if (result.data.links) {
          // Handle AIO links structure
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const links = result.data.links;
          // Check for video links
          if (links.video) {
            Object.values(links.video).forEach((video: any) => {
              if (video.url) {
                medias.push({
                  url: video.url,
                  quality: video.resolution || video.q_text || "Default",
                  extension: video.ext || "mp4",
                  size: video.size
                });
              }
            });
          }
          // Check for other links if needed
        }
      }
    }

    // Handle generic medias array if present
    if (result.medias && Array.isArray(result.medias)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      result.medias.forEach((item: any) => {
        medias.push({
          url: item.url,
          quality: item.quality || "Default",
          extension: item.extension || "mp4",
          size: item.size,
          formattedSize: item.formattedSize
        });
      });
    }

    console.log("Extracted medias:", JSON.stringify(medias, null, 2));

    const finalUrl = Array.isArray(result.url) ? result.url[0] : result.url;
    return {
      success: true,
      url: finalUrl || (medias.length > 0 ? medias[0].url : undefined),
      title: result.title || result.desc || "Downloaded Media",
      thumbnail: result.thumbnail || result.thumb || result.image,
      duration: result.duration,
      source: result.source || "Unknown",
      medias: medias
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error("Download error:", error);
    return {
      success: false,
      error: error.message || "An unexpected error occurred during download."
    };
  }
}
