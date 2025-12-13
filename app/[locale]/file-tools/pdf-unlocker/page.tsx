import { Metadata } from 'next';
import PdfUnlockerClient from './client';

export const metadata: Metadata = {
  title: 'PDF Unlocker | Remove Restrictions and Passwords',
  description: 'Unlock password protected PDF files instantly. Remove printing, copying, and editing restrictions from your documents.',
  keywords: 'pdf unlocker, remove pdf password, unlock pdf, decrypt pdf, remove pdf restrictions',
  alternates: {
    canonical: '/file-tools/pdf-unlocker'
  },
  openGraph: {
    title: 'Free Online PDF Unlocker',
    description: 'Remove passwords and restrictions from your PDF files. Fast, free, and secure.',
    type: 'website',
  }
};

export default function PdfUnlockerPage() {
  return <PdfUnlockerClient />;
}
