import type { Metadata } from "next";
import ImageConverterClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Image Converter | Convert JPG, PNG, WEBP, GIF",
  description: "Free online image converter. Transform images between common formats like JPEG, PNG, WEBP, and More. Batch processing support available.",
  keywords: ["image converter", "jpg to png", "png to jpg", "webp converter", "change image format", "photo converter online"],
  alternates: {
    canonical: "/file-tools/image-converter",
  },
  openGraph: {
    title: `Image Converter | ${APP_NAME}`,
    description: "Convert images between JPG, PNG, WEBP and more. High quality simple conversion.",
    url: "/file-tools/image-converter",
  },
};

export default function ImageConverterPage() {
  return <ImageConverterClient />;
}
