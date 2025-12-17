// Application constants
export const APP_NAME = "Snapify";
export const APP_DESCRIPTION = "Free online tools for file conversion, text processing, development, and social media";
export const APP_VERSION = "2.0";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const TURNSFILE_API_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export const USER_AGENT = 'Mozilla/5.0 (compatible; SnapifyBot/1.0)'

// Navigation items
export const PRIMARY_NAVIGATION = [
  { name: "File Tools", href: "/file-tools", icon: "FileText" },
  { name: "Text & SEO", href: "/text-seo", icon: "Hash" },
  { name: "Developer", href: "/developer", icon: "Code" },
  { name: "Social Media", href: "/social-media", icon: "Share2" },
] as const;

export const SECONDARY_NAVIGATION = [
  { name: "About", href: "/about", icon: "Info" },
  { name: "News", href: "/news", icon: "Newspaper" },
  { name: "Contact", href: "/contact", icon: "Mail" },
  { name: "Privacy", href: "/privacy", icon: "Shield" },
] as const;

// Social links
export const SOCIAL_LINKS = [
  {
    name: "Twitter",
    href: "https://x.com/snapify_tools",
    icon: "Twitter",
    color: "hover:text-blue-600"
  },
] as const;

// Footer links
export const FOOTER_LINKS = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/news", label: "News & Updates" },
    { href: "/contact", label: "Contact" },
  ] as const,

  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
    { href: "/cookies", label: "Cookie Policy" },
    { href: "/site-map", label: "Sitemap" },
  ] as const
} as const;

// Contact information
export const CONTACT_EMAILS = {
  general: "mailto:help@snapify.cloud",
  privacy: "mailto:help@snapify.cloud"
} as const;

// External links
export const EXTERNAL_LINKS = {
  nextjs: "https://nextjs.org",
  tailwindcss: "https://tailwindcss.com",
  shadcn: "https://ui.shadcn.com"
} as const;

// File types and formats
export const FILE_TYPES = {
  pdf: ".pdf",
  image: {
    jpg: ".jpg",
    png: ".png",
    webp: ".webp",
    gif: ".gif",
    bmp: ".bmp"
  },
  text: {
    txt: ".txt",
    doc: ".doc",
    json: ".json"
  }
} as const;

// Accept attributes for file inputs
export const ACCEPT_ATTRIBUTES = {
  pdf: "application/pdf",
  images: "image/*",
  text: ".txt,.doc,.docx,.json"
} as const;

// Default filenames
export const DEFAULT_FILENAMES = {
  compressed: "compressed.pdf",
  merged: "merged.pdf",
  youtubeThumbnail: (quality: string) => `youtube-thumbnail-${quality}.jpg`,
  convertedText: (selectedCase: string) => `converted-text-${selectedCase}.txt`,
  duplicatesRemoved: "removed-duplicates.txt",
  wordCountAnalysis: "word-count-analysis.json"
} as const;

// Social media platform URLs and patterns
export const SOCIAL_MEDIA_PATTERNS = {
  youtube: {
    thumbnail: (videoId: string, quality: string) => `https://img.youtube.com/vi/${videoId}/${quality}.jpg`,
    watch: (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`,
    embed: (videoId: string) => `https://www.youtube.com/embed/${videoId}`,
    shorts: (videoId: string) => `https://www.youtube.com/shorts/${videoId}`,
    urlPatterns: [
      "youtube.com/watch?v=VIDEO_ID",
      "youtu.be/VIDEO_ID",
      "youtube.com/embed/VIDEO_ID",
      "youtube.com/shorts/VIDEO_ID"
    ],
    sampleVideo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  },
  tiktok: {
    video: "https://www.tiktok.com/@username/video/...",
  },
  instagram: {
    post: "https://www.instagram.com/p/..."
  }
} as const;

// API endpoints
export const API_ENDPOINTS = {
  pdf: {
    toWord: "/api/pdf/to-word",
    compress: "/api/pdf/compress",
    merge: "/api/pdf/merge",
    protect: "/api/pdf/protect",
    unlock: "/api/pdf/unlock",
    status: "/api/pdf/status"
  },
  image: {
    convert: "/api/image/convert",
    compress: "/api/image/compress",
    resize: "/api/image/resize",
    batch: "/api/image/batch"
  },
  file: {
    info: "/api/file/info",
    batchInfo: "/api/file/batch-info",
    validate: "/api/file/validate"
  },
  text: {
    extract: "/api/text/extract",
    caseConverter: "/api/text/case-converter",
    keywordGenerator: "/api/text/keyword-generator",
    removeDuplicates: "/api/text/remove-duplicates",
    urlExtractor: "/api/text/url-extractor",
    wordCounter: "/api/text/word-counter"
  },
  seo: {
    caseConverter: "/api/seo/case-converter",
    keywordGenerator: "/api/seo/keywords",
    removeDuplicates: "/api/seo/remove-duplicates",
    urlExtractor: "/api/seo/url-extractor",
    wordCounter: "/api/seo/word-counter"
  },
  developer: {
    base64: "/api/developer/base64",
    hashGenerator: "/api/developer/hash",
    jwtDecoder: "/api/developer/jwt",
    jsonFormatter: "/api/developer/json",
    uuidGenerator: "/api/developer/uuid",
    regexGenerator: "/api/ai/generate-regex"
  },
  social: {
    instagram: "/api/social/instagram",
    tiktok: "/api/social/tiktok",
    youtube: "/api/social/youtube"
  },
  ai: {
    generateCaption: "/api/ai/generate-caption",
    generateHashtags: "/api/ai/generate-hashtags",
    generatePost: "/api/ai/generate-post",
    generateBio: "/api/ai/generate-bio",
    generateIdeas: "/api/ai/generate-ideas",
    generateScript: "/api/ai/generate-script",
    generateComments: "/api/ai/generate-comments",
    image: {
      generateCaption: "/api/ai/image/generate-caption",
      generateHashtags: "/api/ai/image/generate-hashtags"
    }
  },
  health: "/api/health"
} as const;

// Download filename templates
export const DOWNLOAD_TEMPLATES = {
  pdfConverted: (originalName: string) => `${originalName.replace(/\.pdf$/i, '')}_converted.docx`,
  pdfCompressed: (originalName: string) => `${originalName.replace(/\.pdf$/i, '')}_compressed.pdf`,
  pdfMerged: () => `merged_${Date.now()}.pdf`
} as const;

// API base URLs
export const API_URLS = {
  default: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  local: 'http://localhost:3001'
} as const;

import { FileText, Hash, Code, Share2 } from "lucide-react";

// Tool categories for homepage
// Tool categories for homepage
export const TOOL_CATEGORIES = [
  {
    title: "File Tools",
    titleKey: "tools.categories.file_tools.title",
    description: "Convert, compress, and manage your files with powerful online utilities",
    descriptionKey: "tools.categories.file_tools.description",
    icon: FileText,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    href: "/file-tools",
    tools: [
      "PDF to Word Converter",
      "Image Compressor",
      "File Merger",
      "Text Extractor",
      "Format Converter"
    ]
  },
  {
    title: "Text & SEO",
    titleKey: "tools.categories.text_seo.title",
    description: "Optimize content, analyze text, and boost your search engine rankings",
    descriptionKey: "tools.categories.text_seo.description",
    icon: Hash,
    color: "text-green-600",
    bgColor: "bg-green-100",
    href: "/text-seo",
    tools: [
      "Word Counter",
      "Keyword Generator",
      "Meta Tag Creator",
      "Text Formatter",
      "Duplicate Remover"
    ]
  },
  {
    title: "Developer Tools",
    titleKey: "tools.categories.developer.title",
    description: "Essential utilities for coding, debugging, and web development",
    descriptionKey: "tools.categories.developer.description",
    icon: Code,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    href: "/developer",
    tools: [
      "JSON Formatter",
      "Base64 Encoder/Decoder",
      "Hash Generator",
      "URL Encoder",
      "JWT Decoder",
      "Regex Generator"
    ]
  },
  {
    title: "Social Media",
    titleKey: "tools.categories.social_media.title",
    description: "Download, optimize, and analyze social media content efficiently",
    descriptionKey: "tools.categories.social_media.description",
    icon: Share2,
    color: "text-pink-600",
    bgColor: "bg-pink-100",
    href: "/social-media",
    tools: [
      "Instagram Downloader",
      "TikTok Watermark Remover",
      "YouTube Thumbnail Grabber",
      "Twitter Video Downloader",
      "Facebook Video Downloader"
    ]
  }
];

import { Shield } from "lucide-react";

export const FEATURED_TOOLS = [
  {
    title: "100% Free",
    titleKey: "featured.free.title",
    description: "All our tools are completely free with no hidden costs",
    descriptionKey: "featured.free.description",
    icon: Shield,
    color: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    title: "Fast & Secure",
    titleKey: "featured.secure.title",
    description: "Lightning fast processing with complete data privacy",
    descriptionKey: "featured.secure.description",
    icon: FileText,
    color: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    title: "Privacy First",
    titleKey: "featured.privacy.title",
    description: "Your files are processed locally and never stored on our servers",
    descriptionKey: "featured.privacy.description",
    icon: Code,
    color: "text-purple-600",
    bgColor: "bg-purple-100"
  },
  {
    title: "Professional Quality",
    titleKey: "featured.quality.title",
    description: "Enterprise-grade tools with consistent results and reliable performance",
    descriptionKey: "featured.quality.description",
    icon: Hash,
    color: "text-pink-600",
    bgColor: "bg-pink-100"
  }
];