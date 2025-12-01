"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Youtube, Download, Link2, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SOCIAL_MEDIA_PATTERNS, DEFAULT_FILENAMES } from "@/lib/constants";

const thumbnailQualities = [
  { name: "Default", resolution: "120x90", url: "default" },
  { name: "Medium", resolution: "320x180", url: "mqdefault" },
  { name: "High Quality", resolution: "480x360", url: "hqdefault" },
  { name: "Standard Definition", resolution: "640x480", url: "sddefault" },
  { name: "High Definition", resolution: "1280x720", url: "hq720" },
  { name: "Maximum Resolution", resolution: "1920x1080", url: "maxresdefault" }
];

export default function YoutubeThumbnailDownloaderPage() {
  const [url, setUrl] = useState("");
  const [videoId, setVideoId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedQuality, setSelectedQuality] = useState("maxresdefault");

  const extractVideoId = (youtubeUrl: string): string | null => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = youtubeUrl.match(regex);
    return match ? match[1] : null;
  };

  const handleGenerateThumbnails = () => {
    if (!url.trim()) {
      setError("Please enter a YouTube URL");
      return;
    }

    setIsLoading(true);
    setError("");

    setTimeout(() => {
      const extractedId = extractVideoId(url);
      if (extractedId) {
        setVideoId(extractedId);
      } else {
        setError("Invalid YouTube URL. Please check the URL and try again.");
      }
      setIsLoading(false);
    }, 1000);
  };

  const getThumbnailUrl = (quality: string) => {
    return SOCIAL_MEDIA_PATTERNS.youtube.thumbnail(videoId, quality);
  };

  const handleDownload = (quality: string) => {
    const thumbnailUrl = getThumbnailUrl(quality);
    const link = document.createElement("a");
    link.href = thumbnailUrl;
    link.download = DEFAULT_FILENAMES.youtubeThumbnail(quality);
    link.target = "_blank";
    link.click();
  };

  const loadSample = () => {
    setUrl(SOCIAL_MEDIA_PATTERNS.youtube.sampleVideo);
  };

  const clearAll = () => {
    setUrl("");
    setVideoId("");
    setError("");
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">YouTube Thumbnail Downloader</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Download high-quality thumbnails from YouTube videos in multiple resolutions.
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-red-600" />
              Get YouTube Thumbnails
            </CardTitle>
            <CardDescription>
              Enter a YouTube video URL to download its thumbnail in various qualities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                YouTube Video URL
              </label>
              <div className="flex gap-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1"
                />
                <Button onClick={handleGenerateThumbnails} disabled={isLoading || !url}>
                  {isLoading ? "Generating..." : "Generate Thumbnails"}
                </Button>
              </div>
            </div>

            <div className="flex gap-4">
              <Button variant="outline" onClick={loadSample}>
                Load Sample URL
              </Button>
              <Button variant="outline" onClick={clearAll}>
                Clear
              </Button>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
                <p className="text-sm">{error}</p>
              </div>
            )}

            {videoId && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">✓ Thumbnails ready! Video ID: {videoId}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {thumbnailQualities.map((quality) => (
                    <Card key={quality.url} className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="space-y-4">
                          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
                            <img
                              src={getThumbnailUrl(quality.url)}
                              alt={`${quality.name} thumbnail`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='180' viewBox='0 0 320 180'%3E%3Crect width='320' height='180' fill='%23f0f0f0'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial, sans-serif' font-size='14' fill='%23666'%3EThumbnail Not Available%3C/text%3E%3C/svg%3E";
                              }}
                            />
                            <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                              {quality.resolution}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h4 className="font-medium text-sm">{quality.name}</h4>
                            <p className="text-xs text-gray-500">{quality.resolution}</p>
                            <Button
                              size="sm"
                              onClick={() => handleDownload(quality.url)}
                              className="w-full"
                            >
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Supported URLs</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                {SOCIAL_MEDIA_PATTERNS.youtube.urlPatterns.map((pattern) => (
                  <li key={pattern}>• {pattern}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Thumbnail Qualities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Default (120x90)</li>
                <li>• Medium (320x180)</li>
                <li>• High (480x360)</li>
                <li>• SD (640x480)</li>
                <li>• HD (1280x720)</li>
                <li>• Max (1920x1080+)</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Multiple resolutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm">HD quality support</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Instant download</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-sm">No login required</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <span className="text-yellow-600 text-xl">ℹ️</span>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Usage Guidelines</h3>
                <p className="text-sm text-gray-700">
                  YouTube thumbnails are the property of their respective creators. This tool is provided for
                  personal and educational use only. Always respect copyright and give proper credit when using
                  downloaded thumbnails.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}