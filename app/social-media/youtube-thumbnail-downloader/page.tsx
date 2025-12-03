"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Youtube, Download, CheckCircle, Image as ImageIcon, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useYoutubeThumbnailDownloader, YouTubeThumbnailResult } from "@/hooks/social-media/use-youtube-thumbnail-downloader";
import { DownloadProgress } from "@/components/download-manager/download-manager";
import { saveAs } from "file-saver";
import { FileDownloadButton } from "@/components/ui/file-download-button";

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
        }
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

  // Handle individual thumbnail download
  // const handleThumbnailDownload = (thumbnail: YouTubeThumbnailResult['thumbnails'][number]) => {
  //   saveAs(thumbnail.url, `youtube-${downloadState.result?.videoId}-${thumbnail.quality}.jpg`);
  // };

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

  // Helper function to format duration
  const formatDuration = (seconds: number): string => {
    if (seconds < 60) return `${Math.round(seconds)}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${Math.round(seconds % 60)}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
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
        <h1 className="text-4xl font-bold text-foreground mb-4">YouTube Thumbnail Downloader</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Download high-quality thumbnails from YouTube videos in multiple resolutions with metadata extraction.
        </p>
      </div>

      {/* Progress Display */}
      {downloadState.progress && (
        <div className="max-w-4xl mx-auto mb-6">
          <div className={`p-4 rounded-lg border ${
            downloadState.progress.status === 'error' ? 'bg-red-50 border-red-200' :
              downloadState.progress.status === 'completed' ? 'bg-green-50 border-green-200' :
              'bg-blue-50 border-blue-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {downloadState.progress.status === 'completed' ? (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                ) : downloadState.progress.status === 'error' ? (
                  <Youtube className="h-5 w-5 text-red-600" />
                ) : (
                  <div className="h-5 w-5 text-blue-600 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                )}
                <span className="font-medium capitalize">
                  {downloadState.progress.status === 'connecting' && 'Connecting to YouTube...'}
                  {downloadState.progress.status === 'downloading' && 'Extracting thumbnails...'}
                  {downloadState.progress.status === 'processing' && 'Processing thumbnails...'}
                  {downloadState.progress.status === 'completed' && 'Processing completed!'}
                  {downloadState.progress.status === 'error' && 'Download failed'}
                </span>
              </div>
              <span className="text-sm font-medium">
                {downloadState.progress.progress}%
              </span>
            </div>

            {/* Progress Bar */}
            {downloadState.progress.status !== 'error' && (
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    downloadState.progress.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${downloadState.progress.progress}%` }}
                />
              </div>
            )}

            {/* Details */}
            {downloadState.progress.status !== 'error' && downloadState.progress.totalBytes > 0 && (
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>
                  {formatBytes(downloadState.progress.bytesDownloaded)} / {formatBytes(downloadState.progress.totalBytes)}
                </span>
                {downloadState.progress.speed > 0 && (
                  <span>{formatBytes(downloadState.progress.speed)}/s</span>
                )}
                {downloadState.progress.eta > 0 && (
                  <span>ETA: {formatDuration(downloadState.progress.eta)}</span>
                )}
              </div>
            )}

            {/* Error Message */}
            {downloadState.progress.status === 'error' && downloadState.progress.error && (
              <p className="text-red-700 text-sm mt-2">{downloadState.progress.error}</p>
            )}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Youtube className="h-5 w-5 text-red-600" />
              Get YouTube Thumbnails
            </CardTitle>
            <CardDescription>
              Enter a YouTube video URL to extract and download thumbnails in various qualities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                YouTube Video URL
              </label>
              <div className="flex gap-4 mb-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="flex-1"
                />
                <Button
                  onClick={handleGenerateThumbnails}
                  disabled={youtubeDownloader.isPending || !url}
                >
                  {youtubeDownloader.isPending ? "Processing..." : "Generate Thumbnails"}
                </Button>
              </div>

              {/* Options */}
              <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm mb-3">Download Options</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <label htmlFor="format" className="text-sm mr-2">Format:</label>
                    <select
                      id="format"
                      value={options.format}
                      onChange={(e) => setOptions(prev => ({ ...prev, format: e.target.value }))}
                      className="text-sm border-gray-300 rounded px-2 py-1"
                    >
                      <option value="jpg">JPG</option>
                      <option value="png">PNG</option>
                      <option value="webp">WebP</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label htmlFor="quality" className="text-sm mr-2">Quality:</label>
                    <select
                      id="quality"
                      value={options.quality}
                      onChange={(e) => setOptions(prev => ({ ...prev, quality: e.target.value }))}
                      className="text-sm border-gray-300 rounded px-2 py-1"
                    >
                      <option value="Max">Maximum (1920x1080)</option>
                      <option value="High">High (1280x720)</option>
                      <option value="Medium">Medium (640x360)</option>
                      <option value="Default">Default (480x270)</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="includeMetadata"
                      checked={options.includeMetadata}
                      onChange={(e) => setOptions(prev => ({ ...prev, includeMetadata: e.target.checked }))}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor="includeMetadata" className="text-sm">
                      Include Video Metadata
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Display */}
            {downloadState.result && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">
                    <CheckCircle className="inline h-4 w-4 mr-2" />
                    {downloadState.result.message}
                  </p>
                </div>

                {/* Video Info */}
                {downloadState.result.title && (
                  <div className="bg-blue-50 border border-blue-200 text-blue-800 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">
                      <Youtube className="inline h-4 w-4 mr-2" />
                      Video Information
                    </h4>
                    <div className="space-y-1 text-sm">
                      <p><strong>Video ID:</strong> {downloadState.result.videoId}</p>
                      <p><strong>Title:</strong> {downloadState.result.title}</p>
                    </div>
                  </div>
                )}

                {/* Thumbnails Grid */}
                <div className="border rounded-lg p-6 bg-card">
                  <h4 className="font-medium mb-4">Available Thumbnails</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {downloadState.result.thumbnails.map((thumbnail, index) => (
                      <div key={index} className="space-y-3">
                        <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden border">
                          <Image
                            src={thumbnail.url}
                            alt={`${thumbnail.quality} thumbnail`}
                            className="object-cover"
                            fill
                            unoptimized
                            onError={() => {
                              // Next.js Image component doesn't support onError directly like img
                              // But we can use onLoadingComplete or similar if needed.
                              // For now, removing onError as it's complex with NextImage
                            }}
                          />
                          <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                            {thumbnail.quality}
                          </div>
                          <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                            {thumbnail.width} × {thumbnail.height}
                          </div>
                        </div>
                        <div className="space-y-1 text-sm">
                          <p className="font-medium">{thumbnail.quality}</p>
                          <p className="text-muted-foreground">
                            {thumbnail.width} × {thumbnail.height} pixels
                          </p>
                          {thumbnail.size && (
                            <p className="text-muted-foreground">
                              Size: {formatBytes(thumbnail.size)}
                            </p>
                          )}
                        </div>
                        <FileDownloadButton 
                          url={thumbnail.url} 
                          filename={`youtube-${downloadState.result?.videoId}-${thumbnail.quality}.jpg`}
                          label="Download"
                          className="w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download All Button */}
                {downloadState.result.thumbnails.length > 1 && (
                  <div className="border-t pt-4">
                    <Button onClick={handleZipDownload} variant="outline" className="w-full">
                      <Package className="mr-2 h-4 w-4" />
                      Download All as ZIP
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ImageIcon className="h-5 w-5" />
                Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Multiple resolutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">HD quality support</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Video metadata extraction</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Instant download</span>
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
                  <span className="font-medium">Max Resolution:</span>
                  <span className="text-sm text-gray-600">1920×1080</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">File Formats:</span>
                  <span className="text-sm text-gray-600">JPG, PNG, WebP</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Input URLs:</span>
                  <span className="text-sm text-gray-600">YouTube watch, share, shorts</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Processing:</span>
                  <span className="text-sm text-gray-600">Instant (no conversion)</span>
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
                <h3 className="font-semibold text-foreground mb-2">Usage Guidelines</h3>
                <p className="text-sm text-foreground">
                  YouTube thumbnails are property of their respective creators. This tool is provided for
                  personal and educational use only. Always respect copyright laws and give proper
                  credit when using downloaded thumbnails.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}