"use server";

import { API_URLS } from "@/lib/constants";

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

export async function downloadMedia(url: string): Promise<MediaDownloadResult> {
  try {
    if (!url) {
      return { success: false, error: "URL is required" };
    }

    // Call the backend API
    const response = await fetch(`${API_URLS.default}/api/social-media/download`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to download media');
    }

    return {
      success: true,
      url: data.url, // This is the S3 URL
      title: data.title,
      thumbnail: data.thumbnail,
      source: "S3",
      medias: [
        {
          url: data.url,
          quality: "HD", // Assuming HD for now as we process it in backend
          extension: "mp4",
          size: data.size
        }
      ]
    };

  } catch (error: any) {
    console.error("Download error:", error);
    return {
      success: false,
      error: error.message || "An unexpected error occurred during download."
    };
  }
}
