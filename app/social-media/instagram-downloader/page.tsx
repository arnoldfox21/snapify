"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Instagram, Download, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useInstagramDownloader, InstagramDownloadResult } from "@/hooks/social-media/use-instagram-downloader";
import { DownloadItem } from "@/components/download-manager/download-manager";
import { saveAs } from "file-saver";

interface DownloadState {
  result?: InstagramDownloadResult;
  progress?: DownloadItem;
}

export default function InstagramDownloaderPage() {
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});

  // Initialize real Instagram downloader
  const instagramDownloader = useInstagramDownloader();

  // Handle progress updates
  const handleProgress = (progress: DownloadItem) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };

  // Handle download initiation
  const handleDownload = async () => {
    if (!url.trim()) {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'error',
          platform: 'instagram',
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
          error: "Please enter an Instagram URL"
        }
      }));
      return;
    }

    // Get download options (default for now, could add UI for format/quality selection)
    const options = {
      format: 'mp4',
      quality: 'HD',
      includeThumbnail: true
    };

    try {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'processing',
          platform: 'instagram',
          title: 'Instagram Content',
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

      const result = await instagramDownloader.mutateAsync({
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



  // Handle direct file download
  const handleFileDownload = async () => {
    if (downloadState.result) {
      try {
        // Use saveAs from file-saver
        saveAs(downloadState.result.url, downloadState.result.filename || "instagram-content.mp4");
      } catch (error) {
        console.error("Download failed:", error);
        // Fallback to anchor tag if file-saver fails (though unlikely if installed)
        const link = document.createElement("a");
        link.href = downloadState.result.url;
        link.download = downloadState.result.filename || "instagram-content";
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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
        <h1 className="text-4xl font-bold text-foreground mb-4">Instagram Video Downloader</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Download Instagram videos and photos without login. Fast, private, and easy to use.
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
                  <Shield className="h-5 w-5 text-red-600" />
                ) : (
                  <div className="h-5 w-5 text-blue-600 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                )}
                <span className="font-medium capitalize text-foreground">
                  {downloadState.progress.status === 'connecting' && 'Connecting to Instagram...'}
                  {downloadState.progress.status === 'downloading' && 'Downloading content...'}
                  {downloadState.progress.status === 'processing' && 'Processing media...'}
                  {downloadState.progress.status === 'completed' && 'Download completed!'}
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
              <Instagram className="h-5 w-5" />
              Download Instagram Content
            </CardTitle>
            <CardDescription>
              Paste Instagram URL to download video or photo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Instagram URL
              </label>
              <div className="flex gap-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.instagram.com/p/..."
                  className="flex-1"
                />
                <Button
                  onClick={handleDownload}
                  disabled={instagramDownloader.isPending || !url}
                >
                  {instagramDownloader.isPending ? "Processing..." : "Download"}
                </Button>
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

                <div className="border rounded-lg p-6 bg-card">
                  <div className="flex items-center gap-4">
                    {downloadState.result.thumbnail && (
                      <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden relative">
                        <Image
                          src={downloadState.result.thumbnail}
                          alt="Thumbnail"
                          className="object-cover"
                          fill
                          unoptimized
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-1">Instagram Content</h3>
                      <p className="text-sm text-muted-foreground">
                        Type: <span className="capitalize">{downloadState.result.mediaType}</span>
                      </p>
                      {downloadState.result.quality && (
                        <p className="text-sm text-muted-foreground">
                          Quality: {downloadState.result.quality}
                        </p>
                      )}
                      {downloadState.result.size && (
                        <p className="text-sm text-muted-foreground">
                          Size: {downloadState.result.size}
                        </p>
                      )}
                    </div>
                    <Button onClick={handleFileDownload}>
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
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-xs font-medium text-primary">1</div>
                  <div>
                    <div className="font-medium">Copy URL</div>
                    <div className="text-muted-foreground">Copy Instagram post URL</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-xs font-medium text-primary">2</div>
                  <div>
                    <div className="font-medium">Paste URL</div>
                    <div className="text-muted-foreground">Paste it in input field above</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center shrink-0 text-xs font-medium text-primary">3</div>
                  <div>
                    <div className="font-medium">Download</div>
                    <div className="text-muted-foreground">Click download to save the content</div>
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
                <h3 className="font-semibold text-foreground mb-2">Important Information</h3>
                <p className="text-sm text-foreground">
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