"use server";

import { API_URLS, USER_AGENT } from "@/lib/constants";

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

export async function downloadMedia(url: string, token: string): Promise<MediaDownloadResult> {
  try {
    if (!url) {
      return { success: false, error: "URL is required" };
    }

    const response = await fetch(`${API_URLS.default}/api/social-media/download`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': USER_AGENT,
      },
      body: JSON.stringify({ url, token }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to download media');
    }

    return {
      success: true,
      url: data.url,
      title: data.title,
      thumbnail: data.thumbnail,
      source: "Direct",
      medias: [
        {
          url: data.url,
          quality: "HD",
          extension: "mp4",
          size: data.size || 0
        }
      ]
    };

  } catch (error: any) {
    if (error instanceof SyntaxError && error.message.includes('JSON')) {
      return {
        success: false,
        error: "Server connection failed. Please check API configuration."
      };
    }

    return {
      success: false,
      error: error.message || "An unexpected error occurred during download."
    };
  }
}
