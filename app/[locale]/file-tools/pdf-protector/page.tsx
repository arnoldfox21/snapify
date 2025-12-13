import { Metadata } from 'next';
import PdfProtectorClient from './client';

export const metadata: Metadata = {
  title: 'PDF Protector | Encrypt and Password Protect PDF',
  description: 'Secure your PDF documents with strong encryption and password protection. Prevent unauthorized access, copying, and printing.',
  keywords: 'pdf protector, encrypt pdf, password protect pdf, secure pdf, pdf security, lock pdf',
  alternates: {
    canonical: '/file-tools/pdf-protector'
  },
  openGraph: {
    title: 'Free Online PDF Protector',
    description: 'Encrypt and password protect your PDF files instantly. 100% free and secure.',
    type: 'website',
  }
};

export default function PdfProtectorPage() {
  return <PdfProtectorClient />;
}
