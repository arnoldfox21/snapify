import {
  Code, Key, Hash, Shield, Users, ScanSearch, FileImage, Clock,
  FileText, File, Image as ImageIcon, Zap, Merge, Download, Lock, Unlock,
  Type, TextCursor, CaseSensitive, Link as LinkIcon,
  Instagram, Music2, MessageSquareText, ScrollText, Lightbulb, QrCode, ScanLine
} from "lucide-react";

export type Tool = {
  id: string;
  icon: any;
  color: string;
  bgColor: string;
  borderColor: string;
  href: string;
};

export const DEVELOPER_TOOLS: Tool[] = [
  {
    id: "json_formatter",
    icon: Code,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/developer/json-formatter",
  },
  {
    id: "regex_generator",
    icon: ScanSearch,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "group-hover:border-indigo-500/50",
    href: "/developer/regex-generator",
  },
  {
    id: "base64_converter",
    icon: Key,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "group-hover:border-green-500/50",
    href: "/developer/base64",
  },
  {
    id: "uuid_generator",
    icon: Hash,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
    href: "/developer/uuid-generator",
  },
  {
    id: "hash_generator",
    icon: Shield,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "group-hover:border-orange-500/50",
    href: "/developer/hash-generator",
  },
  {
    id: "jwt_decoder",
    icon: Users,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "group-hover:border-pink-500/50",
    href: "/developer/jwt-decoder",
  },
  {
    id: "image_base64",
    icon: FileImage,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    borderColor: "group-hover:border-rose-500/50",
    href: "/developer/image-base64",
  },
  {
    id: "timestamp_converter",
    icon: Clock,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/developer/timestamp-converter",
  }
];

export const FILE_TOOLS: Tool[] = [
  {
    id: "pdf_to_word",
    icon: FileText,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/file-tools/pdf-to-word",
  },
  {
    id: "pdf_compressor",
    icon: File,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    borderColor: "group-hover:border-red-500/50",
    href: "/file-tools/compress-pdf",
  },
  {
    id: "image_converter",
    icon: ImageIcon,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "group-hover:border-amber-500/50",
    href: "/file-tools/image-converter",
  },
  {
    id: "image_compressor",
    icon: Zap,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "group-hover:border-yellow-500/50",
    href: "/file-tools/compress-image",
  },
  {
    id: "pdf_merger",
    icon: Merge,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
    href: "/file-tools/merge-pdf",
  },
  {
    id: "pdf_text_extractor",
    icon: Download,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/file-tools/extract-text",
  },
  {
    id: "pdf_protector",
    icon: Lock,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    href: "/file-tools/pdf-protector",
  },
  {
    id: "qr_code_generator",
    icon: QrCode,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "group-hover:border-indigo-500/50",
    href: "/file-tools/qr-generator",
  },
  {
    id: "qr_scanner",
    icon: ScanLine,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/file-tools/qr-scanner",
  }

];

export const TEXT_SEO_TOOLS: Tool[] = [
  {
    id: "keyword_generator",
    icon: Hash,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
    href: "/text-seo/keyword-generator",
  },
  {
    id: "word_counter",
    icon: Type,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    borderColor: "group-hover:border-teal-500/50",
    href: "/text-seo/word-counter",
  },
  {
    id: "remove_duplicates",
    icon: TextCursor,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/text-seo/remove-duplicates",
  },
  {
    id: "case_converter",
    icon: CaseSensitive,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    borderColor: "group-hover:border-green-500/50",
    href: "/text-seo/case-converter",
  },
  {
    id: "url_extractor",
    icon: LinkIcon,
    color: "text-lime-500",
    bgColor: "bg-lime-500/10",
    borderColor: "group-hover:border-lime-500/50",
    href: "/text-seo/url-extractor",
  }
];

export const SOCIAL_MEDIA_TOOLS: Tool[] = [
  {
    id: "instagram_downloader",
    icon: Instagram,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    borderColor: "group-hover:border-pink-500/50",
    href: "/social-media/instagram-downloader",
  },
  {
    id: "tiktok_downloader",
    icon: Music2,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "group-hover:border-cyan-500/50",
    href: "/social-media/tiktok-downloader",
  },
  {
    id: "caption_generator",
    icon: MessageSquareText,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
    href: "/social-media/caption-generator",
  },
  {
    id: "viral_script_writer",
    icon: ScrollText,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "group-hover:border-orange-500/50",
    href: "/social-media/script-generator",
  },
  {
    id: "hashtag_optimizer",
    icon: Hash,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
    href: "/social-media/hashtag-generator",
  },
  {
    id: "story_ideator",
    icon: Lightbulb,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "group-hover:border-yellow-500/50",
    href: "/social-media/story-idea-generator",
  },

];

export const ALL_TOOLS = [
  ...DEVELOPER_TOOLS,
  ...FILE_TOOLS,
  ...TEXT_SEO_TOOLS,
  ...SOCIAL_MEDIA_TOOLS
];
