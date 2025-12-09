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

    // Call the backend API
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
      url: data.url, // This is now the direct URL from the provider
      title: data.title,
      thumbnail: data.thumbnail,
      source: "Direct",
      medias: [
        {
          url: data.url,
          quality: "HD", // Assuming HD for now
          extension: "mp4", // This might need better detection if possible, but backend stripped validation
          size: data.size || 0 // Use size from backend or 0 if missing
        }
      ]
    };

  } catch (error: any) {
    console.error("Download error:", error);

    // Check if it's a JSON parse error, indicating HTML response
    if (error instanceof SyntaxError && error.message.includes('JSON')) {
      console.error("Received HTML instead of JSON. Likely 404 (wrong API URL) or Cloudflare block.");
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
