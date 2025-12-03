"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Youtube, Package, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useYoutubeThumbnailDownloader, YouTubeThumbnailResult } from "@/hooks/social-media/use-youtube-thumbnail-downloader";
import { DownloadProgress } from "@/components/download-manager/download-manager";
import { saveAs } from "file-saver";
import { FileDownloadButton } from "@/components/ui/file-download-button";
import { ProgressCard } from "@/components/social-media/progress-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";

interface DownloadState {
  result?: YouTubeThumbnailResult;
  progress?: DownloadProgress;
}

export default function YoutubeThumbnailDownloaderPage() {
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});
  const [options, setOptions] = useState({
    format: 'jpg',
    quality: 'Max',
    includeMetadata: true
  });

  // Initialize real YouTube downloader
  const youtubeDownloader = useYoutubeThumbnailDownloader();

  // Handle progress updates
  const handleProgress = (progress: DownloadProgress) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };

  // Handle thumbnail generation
  const handleGenerateThumbnails = async () => {
    if (!url.trim()) {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'error',
          platform: 'youtube',
          title: 'Download Failed',
          url: url,
          status: 'error',
          progress: 0,
          bytesDownloaded: 0,
          totalBytes: 0,
          speed: 0,
          eta: 0,
          startTime: Date.now(),
          retries: 0,
          error: "Please enter a YouTube URL"
        }
      }));
      return;
    }

    try {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'processing',
          platform: 'youtube',
          title: 'YouTube Thumbnails',
          url: url,
          status: 'connecting',
          progress: 0,
          bytesDownloaded: 0,
          totalBytes: 0,
          speed: 0,
          eta: 0,
          startTime: Date.now(),
          retries: 0
        },
        result: undefined
      }));

      const result = await youtubeDownloader.mutateAsync({
        url: url.trim(),
        options,
        onProgress: handleProgress
      });

      setDownloadState(prev => ({ ...prev, result }));

    } catch (error) {
      console.error('Download failed:', error);
      // Error is already handled by the hook with progress updates
    }
  };

  // Handle ZIP download
  const handleZipDownload = async () => {
    if (downloadState.result?.thumbnails && downloadState.result.thumbnails.length > 0) {
      try {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();
        
        // Add files to zip
        await Promise.all(downloadState.result.thumbnails.map(async (thumbnail) => {
            try {
                const response = await fetch(thumbnail.url);
                const blob = await response.blob();
                zip.file(`youtube-${downloadState.result?.videoId}-${thumbnail.quality}.jpg`, blob);
            } catch (e) {
                console.error("Failed to add file to zip", e);
            }
        }));

        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, `youtube-thumbnails-${downloadState.result.videoId}.zip`);
      } catch (error) {
        console.error("Failed to generate ZIP", error);
      }
    }
  };

  // Helper function to format bytes
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-10 text-center">
        <Button variant="ghost" asChild className="mb-6 hover:bg-transparent p-0">
          <Link href="/social-media" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Social Media Tools
          </Link>
        </Button>
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-red-600 rounded-2xl shadow-lg">
            <Youtube className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            YouTube Thumbnail Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Download high-quality thumbnails from YouTube videos in multiple resolutions.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste YouTube Video Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3 mb-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleGenerateThumbnails}
                  disabled={youtubeDownloader.isPending || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-red-600 hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
                >
                  {youtubeDownloader.isPending ? "Processing..." : "Generate"}
                </Button>
              </div>

              {/* Options */}
              <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">Format:</span>
                    <select
                      value={options.format}
                      onChange={(e) => setOptions(prev => ({ ...prev, format: e.target.value }))}
                      className="text-sm bg-background border border-input rounded px-2 py-1 focus:ring-1 focus:ring-primary"
                    >
                      <option value="jpg">JPG</option>
                      <option value="png">PNG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">Quality:</span>
                    <select
                      value={options.quality}
                      onChange={(e) => setOptions(prev => ({ ...prev, quality: e.target.value }))}
                      className="text-sm bg-background border border-input rounded px-2 py-1 focus:ring-1 focus:ring-primary"
                    >
                      <option value="Max">Maximum (1920x1080)</option>
                      <option value="High">High (1280x720)</option>
                      <option value="Medium">Medium (640x360)</option>
                      <option value="Default">Default (480x270)</option>
                    </select>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer ml-auto">
                    <input
                      type="checkbox"
                      checked={options.includeMetadata}
                      onChange={(e) => setOptions(prev => ({ ...prev, includeMetadata: e.target.checked }))}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium">Include Metadata</span>
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Display */}
        {downloadState.progress && !downloadState.result && (
          <ProgressCard 
            status={downloadState.progress.status === 'pending' || downloadState.progress.status === 'paused' ? 'processing' : downloadState.progress.status} 
            progress={downloadState.progress.progress}
            error={downloadState.progress.error}
            details={{
              bytesDownloaded: downloadState.progress.bytesDownloaded,
              totalBytes: downloadState.progress.totalBytes,
              speed: downloadState.progress.speed,
              eta: downloadState.progress.eta
            }}
          />
        )}

        {/* Result Display */}
        {downloadState.result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Success Message Banner */}
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Success!</h3>
                <p className="text-sm text-green-700">{downloadState.result.message || "Thumbnails extracted successfully"}</p>
              </div>
            </div>

            {/* Video Info */}
            {downloadState.result.title && (
              <Card className="bg-muted/30 border-dashed">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="p-2 bg-red-100 rounded-full">
                    <Youtube className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{downloadState.result.title}</h4>
                    <p className="text-sm text-muted-foreground font-mono">ID: {downloadState.result.videoId}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Thumbnails Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {downloadState.result.thumbnails.map((thumbnail, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative aspect-video bg-gray-100 border-b">
                    <Image
                      src={thumbnail.url}
                      alt={`${thumbnail.quality} thumbnail`}
                      className="object-cover"
                      fill
                      unoptimized
                    />
                    <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded font-medium">
                      {thumbnail.quality}
                    </div>
                    <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded font-mono">
                      {thumbnail.width} × {thumbnail.height}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{thumbnail.quality} Quality</p>
                        {thumbnail.size && (
                          <p className="text-xs text-muted-foreground">
                            Size: {formatBytes(thumbnail.size)}
                          </p>
                        )}
                      </div>
                    </div>
                    <FileDownloadButton 
                      url={thumbnail.url} 
                      filename={`youtube-${downloadState.result?.videoId}-${thumbnail.quality}.jpg`}
                      label="Download Image"
                      className="w-full"
                      size="sm"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Download All Button */}
            {downloadState.result.thumbnails.length > 1 && (
              <div className="flex justify-center pt-4">
                <Button onClick={handleZipDownload} size="lg" className="w-full md:w-auto min-w-[200px]">
                  <Package className="mr-2 h-5 w-5" />
                  Download All as ZIP
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="YouTube" />
        <FeatureCard 
          features={[
            "Multiple Resolutions (HD/4K)",
            "JPG/PNG/WebP Formats",
            "Video Metadata Extraction",
            "Bulk Download (ZIP)",
            "Fast & Free",
            "No Watermark"
          ]}
        />
      </div>

      <FAQCard platform="YouTube" />
    </div>
  );
}