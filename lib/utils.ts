import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { API_URLS } from "@/lib/constants"


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateFileName(originalName: string, extension?: string): string {
  const date = new Date();
  const timestamp = date.getFullYear().toString() +
    (date.getMonth() + 1).toString().padStart(2, '0') +
    date.getDate().toString().padStart(2, '0') +
    date.getHours().toString().padStart(2, '0') +
    date.getMinutes().toString().padStart(2, '0') +
    date.getSeconds().toString().padStart(2, '0');

  const nameWithoutExt = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
  const finalExtension = extension ? (extension.startsWith('.') ? extension : `.${extension}`) : (originalName.substring(originalName.lastIndexOf('.')) || '');

  return `${nameWithoutExt}-${timestamp}${finalExtension}`;
}

export function getImageUrl(path: string | null | undefined): string {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  if (path.startsWith('/api/image')) {
    return `${API_URLS.default}${path}`;
  }
  return path;
}
