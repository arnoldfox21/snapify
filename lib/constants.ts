// Application constants
export const APP_NAME = "Snapify";
export const APP_DESCRIPTION = "Free online tools for file conversion, text processing, development, and social media";
export const APP_VERSION = "2.0";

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
    name: "GitHub",
    href: "https://github.com/snapify",
    icon: "Github",
    color: "hover:text-gray-900"
  },
  {
    name: "Twitter",
    href: "https://twitter.com/snapify_tools",
    icon: "Twitter",
    color: "hover:text-blue-600"
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/snapify",
    icon: "Linkedin",
    color: "hover:text-blue-700"
  }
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
    { href: "/sitemap", label: "Sitemap" },
  ] as const
} as const;

import { FileText, Hash, Code, Share2 } from "lucide-react";

// Tool categories for homepage
export const TOOL_CATEGORIES = [
  {
    title: "File Tools",
    description: "Convert, compress, and manage your files with powerful online utilities",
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
    description: "Optimize content, analyze text, and boost your search engine rankings",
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
    description: "Essential utilities for coding, debugging, and web development",
    icon: Code,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
    href: "/developer",
    tools: [
      "JSON Formatter",
      "Base64 Encoder/Decoder",
      "Hash Generator",
      "URL Encoder",
      "JWT Decoder"
    ]
  },
  {
    title: "Social Media",
    description: "Download, optimize, and analyze social media content efficiently",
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