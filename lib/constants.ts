export const APP_NAME = "Snapify";
export const APP_DESCRIPTION = "Free online tools for file conversion, text processing, development, and social media";
export const APP_VERSION = "2.0";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
export const TURNSFILE_API_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
export const USER_AGENT = 'Mozilla/5.0 (compatible; SnapifyBot/1.0)'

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

export const SOCIAL_LINKS = [
  {
    name: "Twitter",
    href: "https://x.com/snapify_tools",
    icon: "Twitter",
    color: "hover:text-blue-600"
  },
] as const;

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

export const CONTACT_EMAILS = {
  general: "mailto:help@snapify.cloud",
  privacy: "mailto:help@snapify.cloud"
} as const;





export const ACCEPT_ATTRIBUTES = {
  pdf: "application/pdf",
  images: "image/*",
  text: ".txt,.doc,.docx,.json"
} as const;





export const API_ENDPOINTS = {
  pdf: {
    toWord: "/api/pdf/to-word",
    compress: "/api/pdf/compress",
    merge: "/api/pdf/merge",
    status: "/api/pdf/status"
  },
  image: {
    convert: "/api/image/convert"
  },

  text: {
    extract: "/api/text/extract"
  },
  seo: {
    caseConverter: "/api/seo/case-converter",
    keywordGenerator: "/api/seo/keywords",
    removeDuplicates: "/api/seo/remove-duplicates",
    urlExtractor: "/api/seo/url-extractor",
    wordCounter: "/api/seo/word-counter"
  },
  developer: {
    regexGenerator: "/api/ai/generate-regex"
  },

  ai: {
    generateCaption: "/api/ai/generate-caption",
    generateHashtags: "/api/ai/generate-hashtags",

    generateIdeas: "/api/ai/generate-ideas",
    generateScript: "/api/ai/generate-script",
    generateComments: "/api/ai/generate-comments",
    image: {
      generateCaption: "/api/ai/image/generate-caption"
    }
  },

} as const;

export const DOWNLOAD_TEMPLATES = {
  pdfConverted: (originalName: string) => `${originalName.replace(/\.pdf$/i, '')}_converted.docx`,
  pdfCompressed: (originalName: string) => `${originalName.replace(/\.pdf$/i, '')}_compressed.pdf`,
  pdfMerged: () => `merged_${Date.now()}.pdf`
} as const;

export const API_URLS = {
  default: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  local: 'http://localhost:3001'
} as const;

export const HOST_URL = 'https://cdn.snapify.cloud' as const;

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
    bgColor: "bg-blue-100 dark:bg-blue-900/20",
    gradient: "from-blue-500 to-cyan-500",
    href: "/file-tools",
    tools: [
      "PDF to Word Converter",
      "Image Compressor",
      "PDF Compressor",
      "Merge PDF",
      "QR Code Generator"
    ]
  },
  {
    title: "Text & SEO",
    titleKey: "tools.categories.text_seo.title",
    description: "Optimize content, analyze text, and boost your search engine rankings",
    descriptionKey: "tools.categories.text_seo.description",
    icon: Hash,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-900/20",
    gradient: "from-green-500 to-emerald-500",
    href: "/text-seo",
    tools: [
      "Word Counter",
      "Keyword Generator",
      "Case Converter",
      "URL Extractor",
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
    bgColor: "bg-purple-100 dark:bg-purple-900/20",
    gradient: "from-purple-500 to-violet-500",
    href: "/developer",
    tools: [
      "JSON Formatter",
      "Base64 Converter",
      "JWT Decoder",
      "Regex Generator",
      "UUID Generator"
    ]
  },
  {
    title: "Social Media",
    titleKey: "tools.categories.social_media.title",
    description: "Create, optimize, and download social media content efficiently",
    descriptionKey: "tools.categories.social_media.description",
    icon: Share2,
    color: "text-pink-600",
    bgColor: "bg-pink-100 dark:bg-pink-900/20",
    gradient: "from-pink-500 to-rose-500",
    href: "/social-media",
    tools: [
      "Instagram Downloader",
      "TikTok Downloader",
      "Caption Generator",
      "Hashtag Generator",
      "Script Generator"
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