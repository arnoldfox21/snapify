import { Metadata } from 'next';
import QrCodeGeneratorClient from './client';

export const metadata: Metadata = {
  title: 'QR Code Generator | Create Custom QR Codes Free',
  description: 'Generate customizable QR codes for URLs, text, Wi-Fi, and more. Add logos, change colors, and download in high quality PNG or SVG format.',
  keywords: 'qr code generator, free qr code, custom qr code, qr code with logo, qr code maker',
  alternates: {
    canonical: '/social-media/qr-code-generator'
  },
  openGraph: {
    title: 'Free QR Code Generator with Logo Support',
    description: 'Create professional QR codes instantly. Customize colors, add logos, and download in high resolution.',
    type: 'website',
  }
};

export default function QrCodeGeneratorPage() {
  return <QrCodeGeneratorClient />;
}
