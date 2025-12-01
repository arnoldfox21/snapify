"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Instagram, Download, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface VideoInfo {
  thumbnail: string;
  title: string;
  quality: string;
  size: string;
}

export default function InstagramDownloaderPage() {

  const [url, setUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [error, setError] = useState<string>("");

  const handleDownload = async () => {
    if (!url.trim()) {
      setError("Please enter an Instagram URL");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate processing
    setTimeout(() => {
      // Mock response for demo purposes
      setVideoInfo({
        thumbnail: "📹",
        title: "Instagram Video",
        quality: "HD 1080p",
        size: "15.2 MB"
      });
      setIsLoading(false);
    }, 2000);
  };

  const handleVideoDownload = () => {
    // Simulate download
    const link = document.createElement("a");
    link.href = "#";
    link.download = "instagram-video.mp4";
    link.click();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/social-media" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Social Media Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Instagram Video Downloader</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Download Instagram videos and photos without login. Fast, private, and easy to use.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Instagram className="h-5 w-5" />
              Download Instagram Content
            </CardTitle>
            <CardDescription>
              Paste the Instagram URL to download the video or photo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Instagram URL
              </label>
              <div className="flex gap-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
                  className="flex-1"
                />
                <Button onClick={handleDownload} disabled={isLoading || !url}>
                  {isLoading ? "Processing..." : "Download"}
                </Button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
                <p className="text-sm">{error}</p>
              </div>
            )}

            {videoInfo && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">✓ Content ready for download!</p>
                </div>

                <div className="border rounded-lg p-6 bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-4xl">{videoInfo.thumbnail}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-lg">{videoInfo.title}</h3>
                      <p className="text-gray-600">Quality: {videoInfo.quality}</p>
                      <p className="text-gray-600">Size: {videoInfo.size}</p>
                    </div>
                    <Button onClick={handleVideoDownload}>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
                </CardTitle>
              </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">No login required</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Local processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">No data stored</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Secure downloads</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">1</div>
                  <div>
                    <div className="font-medium">Copy URL</div>
                    <div className="text-gray-600">Copy the Instagram post URL</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">2</div>
                  <div>
                    <div className="font-medium">Paste URL</div>
                    <div className="text-gray-600">Paste it in the input field above</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">3</div>
                  <div>
                    <div className="font-medium">Download</div>
                    <div className="text-gray-600">Click download to save the content</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <span className="text-yellow-600 text-xl">ℹ️</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Important Information</h3>
                <p className="text-sm text-gray-700">
                  This tool is for personal use only. Please respect copyright and only download content
                  that you have permission to access. Always give credit to original creators.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}