import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'api.snapify.cloud',
      },
      {
        protocol: 'https',
        hostname: 'cdn.snapify.cloud',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },

  turbopack: {
    root: path.resolve(__dirname, '..'),
  },
};

export default nextConfig;
