import { Metadata } from 'next';
import ImageBase64Client from './client';

export const metadata: Metadata = {
  title: 'Image to Base64 Converter | Snapify',
  description: 'Convert images to Base64 strings and vice versa instantly. Free online tool for developers and designers.',
  keywords: ['image to base64', 'base64 to image', 'image converter', 'base64 encoder', 'base64 decoder'],
};

export default function ImageBase64Page() {
  return <ImageBase64Client />;
}
