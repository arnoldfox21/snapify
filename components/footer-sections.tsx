import Link from "next/link";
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
    label: "Tentang Kami",
    description: "Mengenal lebih dekat dengan tim dan visi Snapify"
  },
  {
    href: "/news",
    label: "Berita & Update",
    description: "Dapatkan informasi terbaru tentang fitur dan pengembangan"
  },
  {
    href: "/contact",
    label: "Hubungi Kami",
    description: "Kirim pertanyaan atau saran kepada tim support"
  },
  {
    href: "/careers",
    label: "Karir",
    description: "Bergabung dengan tim Snapify untuk karir yang menjanjikan"
  },
];

// Enhanced legal links
const legalLinks = [
  {
    href: "/privacy",
    label: "Kebijakan Privasi",
    description: "Bagaimana kami melindungi data dan privasi Anda"
  },
  {
    href: "/terms",
    label: "Syarat & Ketentuan",
    description: "Peraturan penggunaan layanan Snapify"
  },
  {
    href: "/cookies",
    label: "Kebijakan Cookie",
    description: "Informasi tentang penggunaan cookie di platform kami"
  },
  {
    href: "/sitemap",
    label: "Peta Situs",
    description: "Struktur lengkap dan navigasi semua halaman Snapify"
  },
];

// Tool categories for footer
const toolCategories = [
  {
    title: "File Tools",
    links: [
      { href: "/file-tools/pdf-to-word", label: "PDF ke Word", description: "Konversi PDF ke dokumen Word dengan mudah" },
      { href: "/file-tools/compress-pdf", label: "Kompres PDF", description: "Kecilkan ukuran file PDF tanpa kehilangan kualitas" },
      { href: "/file-tools/image-converter", label: "Konverter Gambar", description: "Ubah format gambar ke berbagai jenis" },
      { href: "/file-tools/merge-pdf", label: "Gabung PDF", description: "Satukan beberapa file PDF menjadi satu" },
    ]
  },
  {
    title: "Text & SEO",
    links: [
      { href: "/text-seo/word-counter", label: "Penghitung Kata", description: "Hitung jumlah kata dan karakter dengan akurat" },
      { href: "/text-seo/keyword-generator", label: "Generator Kata Kunci", description: "Hasilkan kata kunci SEO yang relevan" },
      { href: "/text-seo/meta-tag-generator", label: "Generator Meta Tag", description: "Buat meta tag untuk optimasi mesin pencari" },
      { href: "/text-seo/plagiarism-checker", label: "Cek Plagiarisme", description: "Periksa keaslian konten teks Anda" },
    ]
  },
  {
    title: "Developer Tools",
    links: [
      { href: "/developer/json-formatter", label: "JSON Formatter", description: "Format dan beautify kode JSON" },
      { href: "/developer/base64-encoder", label: "Base64 Encoder", description: "Encode/decode teks ke Base64" },
      { href: "/developer/hash-generator", label: "Hash Generator", description: "Generate hash untuk keamanan data" },
      { href: "/developer/jwt-decoder", label: "JWT Decoder", description: "Decode dan verifikasi token JWT" },
    ]
  },
  {
    title: "Social Media",
    links: [
      { href: "/social-media/instagram-downloader", label: "Instagram Downloader", description: "Download foto dan video dari Instagram" },
      { href: "/social-media/tiktok-watermark-remover", label: "Hapus Watermark TikTok", description: "Hapus watermark dari video TikTok" },
      { href: "/social-media/youtube-thumbnail", label: "Thumbnail YouTube", description: "Download thumbnail video YouTube" },
      { href: "/social-media/facebook-downloader", label: "Facebook Downloader", description: "Download video dari Facebook" },
    ]
  }
];

// Support links
const supportLinks = [
  {
    href: "/help",
    label: "Pusat Bantuan",
    description: "Panduan lengkap penggunaan semua fitur"
  },
  {
    href: "/faq",
    label: "FAQ",
    description: "Pertanyaan yang sering diajukan"
  },
  {
    href: "/feedback",
    label: "Feedback & Saran",
    description: "Beri masukan untuk pengembangan layanan"
  },
  {
    href: "/api-status",
    label: "Status API",
    description: "Monitor status layanan real-time"
  },
];

export { FooterSection, companyLinks, legalLinks, toolCategories, supportLinks };