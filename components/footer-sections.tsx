import FooterLink from "./footer-links";

// Footer section component for better organization
interface FooterSectionProps {
  title: string;
  links: Array<{
    href: string;
    label: string;
    description?: string;
  }>;
  className?: string;
}

function FooterSection({ title, links, className = "" }: FooterSectionProps) {
  return (
    <div className={className}>
      <h3 className="font-semibold text-lg mb-4">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <FooterLink href={link.href}>
              {link.label}
            </FooterLink>
            {link.description && (
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {link.description}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Enhanced company links with descriptions
const companyLinks = [
  {
    href: "/about",
    label: "About Us",
    description: "Get to know the Snapify team and vision better"
  },
  {
    href: "/news",
    label: "News & Updates",
    description: "Get the latest information about features and development"
  },
  {
    href: "/contact",
    label: "Contact Us",
    description: "Send questions or suggestions to our support team"
  },
  {
    href: "/blog",
    label: "Blog",
    description: "Read our latest news and updates"
  },
];

// Enhanced legal links
const legalLinks = [
  {
    href: "/privacy",
    label: "Privacy Policy",
    description: "How we protect your data and privacy"
  },
  {
    href: "/terms",
    label: "Terms & Conditions",
    description: "Rules for using Snapify services"
  },
  {
    href: "/cookies",
    label: "Cookie Policy",
    description: "Information about cookie usage on our platform"
  },
  {
    href: "/site-map",
    label: "Sitemap",
    description: "Complete structure and navigation of all Snapify pages"
  },
];

// Tool categories for footer
const toolCategories = [
  {
    title: "File Tools",
    links: [
      { href: "/file-tools/pdf-to-word", label: "PDF to Word", description: "Convert PDF to Word documents easily" },
      { href: "/file-tools/compress-pdf", label: "Compress PDF", description: "Reduce PDF file size without losing quality" },
      { href: "/file-tools/image-converter", label: "Image Converter", description: "Change image format to various types" },
      { href: "/file-tools/merge-pdf", label: "Merge PDF", description: "Combine multiple PDF files into one" },
    ]
  },
  {
    title: "Text & SEO",
    links: [
      { href: "/text-seo/word-counter", label: "Word Counter", description: "Count words and characters accurately" },
      { href: "/text-seo/keyword-generator", label: "Keyword Generator", description: "Generate relevant SEO keywords" },
      { href: "/text-seo/meta-tag-generator", label: "Meta Tag Generator", description: "Create meta tags for search engine optimization" },
      { href: "/text-seo/plagiarism-checker", label: "Plagiarism Checker", description: "Check the authenticity of your text content" },
    ]
  },
  {
    title: "Developer Tools",
    links: [
      { href: "/developer/json-formatter", label: "JSON Formatter", description: "Format and beautify JSON code" },
      { href: "/developer/base64-encoder", label: "Base64 Encoder", description: "Encode/decode text to Base64" },
      { href: "/developer/hash-generator", label: "Hash Generator", description: "Generate hash for data security" },
      { href: "/developer/jwt-decoder", label: "JWT Decoder", description: "Decode and verify JWT tokens" },
    ]
  },
  {
    title: "Social Media",
    links: [
      { href: "/social-media/instagram-downloader", label: "Instagram Downloader", description: "Download photos and videos from Instagram" },
      { href: "/social-media/tiktok-downloader", label: "TikTok Downloader", description: "Download videos from TikTok" },
      { href: "/social-media/caption-generator", label: "Caption Generator", description: "Generate AI captions" },
      { href: "/social-media/script-generator", label: "Script Generator", description: "Create viral scripts" },
      { href: "/social-media/hashtag-generator", label: "Hashtag Generator", description: "Get optimized hashtags" },
      { href: "/social-media/story-idea-generator", label: "Story Ideas", description: "Creative Story concepts" },
      { href: "/social-media/comment-generator", label: "Comment Generator", description: "Auto-generate replies" },
      { href: "/social-media/visual-caption", label: "Visual Caption", description: "Image to Caption AI" },
    ]
  }
];

// Support links
const supportLinks = [
  {
    href: "/help",
    label: "Help Center",
    description: "Complete guide for using all features"
  },
  {
    href: "/faq",
    label: "FAQ",
    description: "Frequently asked questions"
  },
  {
    href: "/contact",
    label: "Feedback & Suggestions",
    description: "Provide input for service development"
  },
];

export { FooterSection, companyLinks, legalLinks, toolCategories, supportLinks };