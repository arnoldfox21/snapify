import type { Metadata } from "next";
import PdfToWordClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "PDF to Word Converter | Edit PDF in Docx",
  description: "Convert PDF documents to editable Microsoft Word (DOCX) files. Maintain original formatting and layout. Free and secure online tool.",
  keywords: ["pdf to word", "convert pdf to docx", "edit pdf in word", "pdf to doc converter", "online pdf tool"],
  alternates: {
    canonical: "/file-tools/pdf-to-word",
  },
  openGraph: {
    title: `PDF to Word Converter | ${APP_NAME}`,
    description: "Transform PDF documents to editable Microsoft Word documents instantly.",
    url: "/file-tools/pdf-to-word",
  },
};

export default function PdfToWordPage() {
  return <PdfToWordClient />;
}
