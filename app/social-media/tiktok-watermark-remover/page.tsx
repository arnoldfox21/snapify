"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Music, Download, Wand2, CheckCircle, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTiktokWatermarkRemover, TikTokDownloadResult } from "@/hooks/social-media/use-tiktok-watermark-remover";
import { DownloadProgress } from "@/components/download-manager/download-manager";

interface DownloadState {
  result?: TikTokDownloadResult;
  progress?: DownloadProgress;
}

export default function TikTokWatermarkRemoverPage() {
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});
  const [options, setOptions] = useState({
    removeWatermark: true,
    extractAudio: true,
    quality: 'HD'
  });

  // Initialize real TikTok downloader
  const tiktokDownloader = useTiktokWatermarkRemover();

  // Handle progress updates
  const handleProgress = (progress: DownloadProgress) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };

  // Handle download initiation
  const handleRemoveWatermark = async () => {
    if (!url.trim()) {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'error',
          platform: 'tiktok',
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
          error: "Please enter a TikTok URL"
        }
      }));
      return;
    }

    try {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'processing',
          platform: 'tiktok',
          title: 'TikTok Video',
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

      const result = await tiktokDownloader.mutateAsync({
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

  // Handle direct file downloads
  const handleVideoDownload = () => {
    if (downloadState.result) {
      // Create a temporary download link
      const link = document.createElement("a");
      link.href = downloadState.result.url;
      link.download = downloadState.result.filename;
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleAudioDownload = () => {
    if (downloadState.result?.audioUrl) {
      // Create a temporary download link for audio
      const link = document.createElement("a");
      link.href = downloadState.result.audioUrl;
      link.download = downloadState.result.filename.replace('.mp4', '-audio.mp3');
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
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
        <h1 className="text-4xl font-bold text-foreground mb-4">TikTok Watermark Remover</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Remove watermarks from TikTok videos and download clean, high-quality content with audio extraction.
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
                  <Wand2 className="h-5 w-5 text-red-600" />
                ) : (
                  <div className="h-5 w-5 text-blue-600 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                )}
                <span className="font-medium capitalize">
                  {downloadState.progress.status === 'connecting' && 'Connecting to TikTok...'}
                  {downloadState.progress.status === 'downloading' && 'Downloading video...'}
                  {downloadState.progress.status === 'processing' && 'Removing watermark & extracting audio...'}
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
              <Music className="h-5 w-5" />
              Remove TikTok Watermark
            </CardTitle>
            <CardDescription>
              Paste TikTok URL to remove watermark and download clean video
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                TikTok URL
              </label>
              <div className="flex gap-4 mb-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.tiktok.com/@username/video/..."
                  className="flex-1"
                />
                <Button
                  onClick={handleRemoveWatermark}
                  disabled={tiktokDownloader.isPending || !url}
                >
                  {tiktokDownloader.isPending ? "Processing..." : "Remove Watermark"}
                </Button>
              </div>

              {/* Options */}
              <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-sm mb-3">Download Options</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="removeWatermark"
                      checked={options.removeWatermark}
                      onChange={(e) => setOptions(prev => ({ ...prev, removeWatermark: e.target.checked }))}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor="removeWatermark" className="text-sm">
                      Remove Watermark
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="extractAudio"
                      checked={options.extractAudio}
                      onChange={(e) => setOptions(prev => ({ ...prev, extractAudio: e.target.checked }))}
                      className="rounded border-gray-300"
                    />
                    <label htmlFor="extractAudio" className="text-sm">
                      Extract Audio
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <label htmlFor="quality" className="text-sm mr-2">Quality:</label>
                    <select
                      id="quality"
                      value={options.quality}
                      onChange={(e) => setOptions(prev => ({ ...prev, quality: e.target.value }))}
                      className="text-sm border-gray-300 rounded px-2 py-1"
                    >
                      <option value="HD">HD</option>
                      <option value="SD">SD</option>
                      <option value="Audio">Audio Only</option>
                    </select>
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

                <div className="border rounded-lg p-6 bg-card">
                  <div className="flex items-center gap-4 mb-4">
                    {downloadState.result.thumbnail && (
                      <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden">
                        <img
                          src={downloadState.result.thumbnail}
                          alt="TikTok thumbnail"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-1">TikTok Content</h3>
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
                      {downloadState.result.duration && (
                        <p className="text-sm text-muted-foreground">
                          Duration: {downloadState.result.duration}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Download Buttons */}
                  <div className="flex gap-3">
                    <Button onClick={handleVideoDownload} className="flex-1">
                      <Download className="mr-2 h-4 w-4" />
                      Download Video
                    </Button>
                    {downloadState.result.audioUrl && (
                      <Button onClick={handleAudioDownload} variant="outline">
                        <Volume2 className="mr-2 h-4 w-4" />
                        Download Audio
                      </Button>
                    )}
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
                <Wand2 className="h-5 w-5" />
                Features
              </CardTitle>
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
                  <span className="text-sm">Audio extraction (MP3)</span>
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
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Audio:</span>
                  <span className="text-sm text-gray-600">MP3 (Optional)</span>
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
                <h3 className="font-semibold text-foreground mb-2">Copyright Notice</h3>
                <p className="text-sm text-foreground">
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