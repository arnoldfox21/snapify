"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Music, Download, Link2, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function TikTokWatermarkRemoverPage() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [videoInfo, setVideoInfo] = useState<any>(null);
  const [error, setError] = useState("");

  const handleRemoveWatermark = async () => {
    if (!url.trim()) {
      setError("Please enter a TikTok URL");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate processing
    setTimeout(() => {
      setVideoInfo({
        thumbnail: "🎵",
        title: "TikTok Video (No Watermark)",
        quality: "Original Quality",
        size: "8.5 MB",
        duration: "0:30"
      });
      setIsLoading(false);
    }, 3000);
  };

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement("a");
    link.href = "#";
    link.download = "tiktok-video-nowatermark.mp4";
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">TikTok Watermark Remover</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Remove watermarks from TikTok videos and download clean, high-quality content.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5" />
              Remove TikTok Watermark
            </CardTitle>
            <CardDescription>
              Paste the TikTok URL to remove watermark and download clean video
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                TikTok URL
              </label>
              <div className="flex gap-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.tiktok.com/@username/video/..."
                  className="flex-1"
                />
                <Button onClick={handleRemoveWatermark} disabled={isLoading || !url}>
                  {isLoading ? "Processing..." : "Remove Watermark"}
                </Button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
                <p className="text-sm">{error}</p>
              </div>
            )}

            {isLoading && (
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Wand2 className="h-5 w-5 text-blue-600 animate-pulse" />
                <span className="text-blue-800 font-medium">Removing watermark and processing video...</span>
              </div>
            )}

            {videoInfo && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">✓ Watermark removed successfully!</p>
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
                      <p className="text-gray-600">Duration: {videoInfo.duration}</p>
                    </div>
                    <Button onClick={handleDownload}>
                      <Download className="mr-2 h-4 w-4" />
                      Download Clean Video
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
              <CardTitle>Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Complete watermark removal</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Original video quality</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Fast processing</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">No login required</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Supported Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Input:</span>
                  <span className="text-sm text-gray-600">TikTok URLs</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Output:</span>
                  <span className="text-sm text-gray-600">MP4 (No Watermark)</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Quality:</span>
                  <span className="text-sm text-gray-600">Original/HD</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <span className="text-yellow-600 text-xl">⚠️</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Copyright Notice</h3>
                <p className="text-sm text-gray-700">
                  This tool is for personal and educational use only. Always respect copyright laws
                  and give credit to original TikTok creators. Do not use downloaded content for
                  commercial purposes without permission.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}