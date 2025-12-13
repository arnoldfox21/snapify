/**
 * Platform Detection and URL Parsing System
 * Handles URL validation, platform identification, and content type detection
 */

export interface PlatformInfo {
  platform: string;
  displayName: string;
  baseUrl: string;
  color: string;
  supportedFormats: string[];
  supportedQualities: string[];
  features: string[];
}

export interface ParsedUrl {
  originalUrl: string;
  cleanUrl: string;
  platform: string;
  contentType: 'video' | 'image' | 'audio' | 'story' | 'reel' | 'post' | 'unknown';
  contentId?: string;
  metadata?: Record<string, unknown>;
}

export interface DownloadOptions {
  format?: string;
  quality?: string;
  removeWatermark?: boolean;
  extractAudio?: boolean;
  includeThumbnail?: boolean;
}

// Platform configurations
export const PLATFORMS: Record<string, PlatformInfo> = {
  instagram: {
    platform: 'instagram',
    displayName: 'Instagram',
    baseUrl: 'https://www.instagram.com',
    color: 'bg-gradient-to-r from-purple-500 to-pink-500',
    supportedFormats: ['mp4', 'jpg', 'webp'],
    supportedQualities: ['HD', 'SD'],
    features: ['Photo download', 'Video download', 'Reel download', 'Story download']
  },
  tiktok: {
    platform: 'tiktok',
    displayName: 'TikTok',
    baseUrl: 'https://www.tiktok.com',
    color: 'bg-gradient-to-r from-black to-gray-800',
    supportedFormats: ['mp4', 'mp3'],
    supportedQualities: ['HD', 'SD', 'Audio'],
    features: ['Video download', 'Watermark removal', 'Audio extraction']
  },
  youtube: {
    platform: 'youtube',
    displayName: 'YouTube',
    baseUrl: 'https://www.youtube.com',
    color: 'bg-gradient-to-r from-red-500 to-red-700',
    supportedFormats: ['jpg', 'webp', 'png'],
    supportedQualities: ['Max', 'High', 'Medium', 'Default'],
    features: ['Thumbnail download', 'Video metadata']
  },
  facebook: {
    platform: 'facebook',
    displayName: 'Facebook',
    baseUrl: 'https://www.facebook.com',
    color: 'bg-gradient-to-r from-blue-500 to-blue-700',
    supportedFormats: ['mp4', 'jpg'],
    supportedQualities: ['HD', 'SD'],
    features: ['Video download', 'Photo download']
  },
  twitter: {
    platform: 'twitter',
    displayName: 'X (Twitter)',
    baseUrl: 'https://twitter.com',
    color: 'bg-gradient-to-r from-sky-500 to-blue-600',
    supportedFormats: ['mp4', 'jpg', 'png', 'gif'],
    supportedQualities: ['Original', 'Large', 'Medium'],
    features: ['Video download', 'Image download', 'GIF download']
  },
  pinterest: {
    platform: 'pinterest',
    displayName: 'Pinterest',
    baseUrl: 'https://www.pinterest.com',
    color: 'bg-gradient-to-r from-red-600 to-red-800',
    supportedFormats: ['jpg', 'png', 'gif'],
    supportedQualities: ['Original', 'Large'],
    features: ['Image download', 'Pin download']
  }
};

// URL patterns for platform detection
export const URL_PATTERNS: Record<string, RegExp[]> = {
  instagram: [
    /(?:https?:\/\/)?(?:www\.)?instagram\.com\/p\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?instagram\.com\/reel\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?instagram\.com\/tv\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?instagram\.com\/stories\/([a-zA-Z0-9_.-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?instagr\.am\/p\/([a-zA-Z0-9_-]+)/i
  ],
  tiktok: [
    /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/@[\w.]+\/video\/(\d+)/i,
    /(?:https?:\/\/)?(?:www\.)?tiktok\.com\/t\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?vm\.tiktok\.com\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?douyin\.com\/video\/(\d+)/i
  ],
  youtube: [
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/i,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/i,
    /(?:https?:\/\/)?youtu\.be\/([a-zA-Z0-9_-]{11})/i,
    /(?:https?:\/\/)?(?:www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/i
  ],
  facebook: [
    /(?:https?:\/\/)?(?:www\.)?facebook\.com\/[\w.]+\/posts\/(\d+)/i,
    /(?:https?:\/\/)?(?:www\.)?facebook\.com\/[\w.]+\/videos\/(\d+)/i,
    /(?:https?:\/\/)?(?:www\.)?facebook\.com\/watch\/?\?v=(\d+)/i,
    /(?:https?:\/\/)?(?:www\.)?fb\.watch\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?fb\.me\/([a-zA-Z0-9_-]+)/i
  ],
  twitter: [
    // X/Twitter patterns will be added here
    /(?:https?:\/\/)?(?:www\.)?twitter\.com\/\w+\/status\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?(?:www\.)?x\.com\/\w+\/status\/([a-zA-Z0-9_-]+)/i
  ],
  pinterest: [
    // Pinterest patterns will be added here
    /(?:https?:\/\/)?(?:www\.)?pinterest\.com\/pin\/([a-zA-Z0-9_-]+)/i,
    /(?:https?:\/\/)?pin\.it\/([a-zA-Z0-9_-]+)/i
  ]
};

export const detectPlatform = (url: string): string | null => {
  // Try to clean the link first just in case
  const cleanLine = url.trim();

  try {
    // Check direct pattern matches first
    for (const [key, config] of Object.entries(PLATFORMS)) { // Changed PLATFORM_CONFIGS to PLATFORMS
      const patterns = URL_PATTERNS[key]; // Get patterns from URL_PATTERNS
      if (Array.isArray(patterns)) {
        if (patterns.some(pattern => pattern.test(cleanLine))) {
          return config.platform; // Return platform ID string
        }
      }
    }
  } catch (e: unknown) {
    console.error("Error detecting platform", e);
  }

  return null;
};

/**
 * Parse and validate URL
 */
export function parseUrl(url: string): ParsedUrl | null {
  try {
    // Clean and validate URL
    let cleanUrl = url.trim();
    if (!cleanUrl.match(/^https?:\/\//)) {
      cleanUrl = 'https://' + cleanUrl;
    }

    const urlObj = new URL(cleanUrl);
    const platform = detectPlatform(cleanUrl);

    if (!platform) {
      return null;
    }

    // Extract content type and ID
    const contentType = inferContentType(cleanUrl, platform);
    const contentId = extractContentId(cleanUrl, platform);
    const metadata = extractMetadata(cleanUrl, platform);

    return {
      originalUrl: url,
      cleanUrl,
      platform,
      contentType,
      contentId,
      metadata
    };
  } catch (error) {
    console.error('URL parsing error:', error);
    return null;
  }
}

/**
 * Infer content type from URL patterns
 */
function inferContentType(url: string, platform: string): ParsedUrl['contentType'] {
  const patterns: Record<string, Record<string, RegExp>> = {
    instagram: {
      video: /\/reel\//i,
      story: /\/stories\//i,
      post: /\/p\//i,
      tv: /\/tv\//i
    },
    tiktok: {
      video: /\/video\//i
    },
    youtube: {
      video: /\/watch\//i,
      shorts: /\/shorts\//i
    },
    facebook: {
      video: /\/videos\//i,
      post: /\/posts\//i
    }
  };

  const platformPatterns = patterns[platform];
  if (platformPatterns) {
    for (const [type, pattern] of Object.entries(platformPatterns)) {
      if (pattern.test(url)) {
        return type as ParsedUrl['contentType'];
      }
    }
  }

  return 'unknown';
}

/**
 * Extract content ID from URL
 */
function extractContentId(url: string, platform: string): string | undefined {
  const patterns = URL_PATTERNS[platform];
  if (Array.isArray(patterns)) {
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }
  }
  return undefined;
}

/**
 * Extract additional metadata from URL
 */
function extractMetadata(url: string, platform: string): Record<string, unknown> {
  const urlObj = new URL(url);
  const metadata: Record<string, unknown> = {
    hostname: urlObj.hostname,
    pathname: urlObj.pathname,
    search: urlObj.search
  };

  // Extract query parameters
  const params = new URLSearchParams(urlObj.search);
  for (const [key, value] of params) {
    metadata[key] = value;
  }

  // Platform-specific metadata
  switch (platform) {
    case 'youtube':
      if (params.get('t')) {
        metadata.timestamp = params.get('t');
      }
      if (params.get('list')) {
        metadata.playlist = params.get('list');
      }
      break;
    case 'instagram':
      if (url.includes('/stories/')) {
        metadata.storyHighlight = true;
      }
      break;
  }

  return metadata;
}

/**
 * Validate URL format
 */
export function validateUrl(url: string): { isValid: boolean; error?: string } {
  if (!url || url.trim().length === 0) {
    return { isValid: false, error: 'URL is required' };
  }

  try {
    let cleanUrl = url.trim();
    if (!cleanUrl.match(/^https?:\/\//)) {
      cleanUrl = 'https://' + cleanUrl;
    }

    new URL(cleanUrl);

    const platform = detectPlatform(cleanUrl);
    if (!platform) {
      return {
        isValid: false,
        error: 'Unsupported platform. Please use URLs from Instagram, TikTok, YouTube, Facebook, X, or Pinterest.'
      };
    }

    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Invalid URL format' };
  }
}

/**
 * Get platform info
 */
export function getPlatformInfo(platform: string): PlatformInfo | null {
  return PLATFORMS[platform] || null;
}

/**
 * Get supported platforms list
 */
export function getSupportedPlatforms(): PlatformInfo[] {
  return Object.values(PLATFORMS);
}

/**
 * Get download options for platform
 */
export function getDownloadOptions(platform: string): DownloadOptions {
  const platformInfo = getPlatformInfo(platform);
  if (!platformInfo) {
    return {};
  }

  return {
    format: platformInfo.supportedFormats[0],
    quality: platformInfo.supportedQualities[0],
    removeWatermark: platform === 'tiktok',
    extractAudio: platform === 'tiktok',
    includeThumbnail: true
  };
}

/**
 * Generate user-friendly content description
 */
export function generateContentDescription(parsedUrl: ParsedUrl): string {
  const { platform, contentType } = parsedUrl;
  const platformInfo = getPlatformInfo(platform);

  if (!platformInfo) {
    return 'Unknown content';
  }

  const contentTypeMap: Record<string, string> = {
    video: 'Video',
    image: 'Image',
    audio: 'Audio',
    story: 'Story',
    reel: 'Reel',
    post: 'Post'
  };

  const typeLabel = contentTypeMap[contentType] || 'Content';
  return `${platformInfo.displayName} ${typeLabel}`;
}

/**
 * Generate example URLs for each platform
 */
export function generateExampleUrls(): Record<string, string[]> {
  return {
    instagram: [
      'https://www.instagram.com/p/CKGpX1vB_6x/',
      'https://www.instagram.com/reel/CKGpX1vB_6x/',
      'https://www.instagram.com/stories/user/123456789/'
    ],
    tiktok: [
      'https://www.tiktok.com/@username/video/1234567890123456789',
      'https://vm.tiktok.com/abcd1234/'
    ],
    youtube: [
      'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      'https://youtu.be/dQw4w9WgXcQ',
      'https://www.youtube.com/shorts/abcd1234'
    ],
    facebook: [
      'https://www.facebook.com/user/posts/123456789',
      'https://www.facebook.com/user/videos/123456789'
    ],
    twitter: [
      'https://twitter.com/user/status/123456789',
      'https://x.com/user/status/123456789'
    ],
    pinterest: [
      'https://www.pinterest.com/pin/123456789/',
      'https://pin.it/abcd1234'
    ]
  };
}

/**
 * Check if URL supports specific feature
 */
export function supportsFeature(url: string, feature: string): boolean {
  const parsedUrl = parseUrl(url);
  if (!parsedUrl) {
    return false;
  }

  const platformInfo = getPlatformInfo(parsedUrl.platform);
  if (!platformInfo) {
    return false;
  }

  return platformInfo.features.some(f =>
    f.toLowerCase().includes(feature.toLowerCase())
  );
}

/**
 * Suggest optimal download options based on content type and platform
 */
export function suggestOptimalOptions(parsedUrl: ParsedUrl): DownloadOptions {
  const { platform, contentType } = parsedUrl;
  const platformInfo = getPlatformInfo(platform);

  if (!platformInfo) {
    return {};
  }

  const options: DownloadOptions = {
    includeThumbnail: true
  };

  switch (platform) {
    case 'instagram':
      if (contentType === 'reel' || contentType === 'video') {
        options.format = 'mp4';
        options.quality = 'HD';
      } else {
        options.format = 'jpg';
        options.quality = 'HD';
      }
      break;

    case 'tiktok':
      options.format = 'mp4';
      options.quality = 'HD';
      options.removeWatermark = true;
      options.extractAudio = true;
      break;

    case 'youtube':
      options.format = 'jpg';
      options.quality = 'Max';
      break;

    case 'facebook':
      options.format = contentType === 'video' ? 'mp4' : 'jpg';
      options.quality = 'HD';
      break;

    case 'twitter':
      if (contentType === 'video') {
        options.format = 'mp4';
        options.quality = 'Original';
      } else {
        options.format = 'jpg';
        options.quality = 'Original';
      }
      break;

    case 'pinterest':
      options.format = 'jpg';
      options.quality = 'Original';
      break;

    default:
      options.format = platformInfo.supportedFormats[0];
      options.quality = platformInfo.supportedQualities[0];
  }

  return options;
}