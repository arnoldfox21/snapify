import type { Metadata } from "next";
import HashGeneratorClient from "./client";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hash Generator | MD5, SHA-256, SHA-512 Online",
  description: "Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from any text. Secure, client-side hashing for developers.",
  keywords: ["hash generator", "md5 generator", "sha256 generator", "online hasher", "text hashing", "crypto tools"],
  alternates: {
    canonical: "/developer/hash-generator",
  },
  openGraph: {
    title: `Hash Generator | ${APP_NAME}`,
    description: "Generate cryptographic hashes (MD5, SHA-256, etc.) securely in your browser.",
    url: "/developer/hash-generator",
  },
};

export default function HashGeneratorPage() {
  return <HashGeneratorClient />;
}
