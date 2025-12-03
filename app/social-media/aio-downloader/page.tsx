"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Globe, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { parseUrl, validateUrl, generateContentDescription, ParsedUrl } from "@/lib/platform-detection";
import { DownloadProgress } from "@/components/download-manager/download-manager";
import { downloadMedia } from "@/app/actions/social-media";

import { FileDownloadButton } from "@/components/ui/file-download-button";

interface DownloadResultData {
  thumbnail?: string;
  type?: string;
  title?: string;
  formats?: Array<{
    quality: string;
    format: string;
    dimensions?: { width: number; height: number };
    size?: number;
    url: string;
  }>;
}

interface DownloadResult {
  success: boolean;
  message: string;
  data?: DownloadResultData;
}

interface DownloadState {
  result?: DownloadResult | null;
  progress?: DownloadProgress;
  parsedUrl?: ParsedUrl | null;
  downloadHistory?: Array<{ url: string; timestamp: number }>;
}

export default function AIODownloaderPage() {
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});
  const [options, setOptions] = useState({
    format: 'mp4',
    quality: 'HD'
  });

  // Handle URL validation and platform detection
  const handleUrlChange = (value: string) => {
    setUrl(value);

    if (value.trim()) {
      const validation = validateUrl(value);
      if (validation.isValid) {
        const parsed = parseUrl(value);
        setDownloadState(prev => ({ ...prev, parsedUrl: parsed }));
      } else {
        setDownloadState(prev => ({ ...prev, parsedUrl: null, result: null }));
      }
    } else {
      setDownloadState(prev => ({ ...prev, parsedUrl: null, result: null }));
    }
  };

  // Handle download initiation
  const handleDownload = async () => {
    if (!url.trim()) {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'error',
          platform: 'unknown',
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
          error: "Please enter a valid URL from a supported platform"
        }
      }));
      return;
    }

    const parsedUrl = downloadState.parsedUrl;
    if (!parsedUrl) {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: 'error',
          platform: 'unknown',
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
          error: "Please enter a valid URL from a supported platform"
        }
      }));
      return;
    }

    // Create progress tracking
    const downloadId = `aio-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    try {
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: downloadId,
          platform: parsedUrl.platform,
          title: generateContentDescription(parsedUrl),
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

      // Call server action to get media info
      const result = await downloadMedia(url);

      if (!result.success || !result.medias || result.medias.length === 0) {
        throw new Error(result.error || 'Failed to fetch content information');
      }

      const media = result.medias[0];

      // Update progress for extraction completion
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: downloadId,
          platform: parsedUrl.platform,
          title: result.title || generateContentDescription(parsedUrl),
          url: url,
          status: 'downloading',
          progress: 50,
          bytesDownloaded: 0,
          totalBytes: 0,
          speed: 0,
          eta: 0,
          startTime: Date.now(),
          retries: 0
        }
      }));

      // Download the content
      const response = await fetch(media.url);
      if (!response.ok) {
        throw new Error(`Failed to download ${parsedUrl.platform} content`);
      }

      const blob = await response.blob();
      const fileSize = blob.size;

      // Generate filename
      const timestamp = new Date().toISOString().slice(0, 10);
      const contentTitle = (result.title || generateContentDescription(parsedUrl))
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .slice(0, 50);

      const extension = media.extension || 'mp4';
      const filename = `${contentTitle}-${timestamp}.${extension}`;

      // Update progress to completion
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: downloadId,
          platform: parsedUrl.platform,
          title: result.title || generateContentDescription(parsedUrl),
          url: url,
          status: 'completed',
          progress: 100,
          bytesDownloaded: fileSize,
          totalBytes: fileSize,
          speed: 0,
          eta: 0,
          startTime: Date.now(),
          retries: 0,
          result: {
            mediaUrl: URL.createObjectURL(blob),
            thumbnail: result.thumbnail,
            format: extension,
            quality: media.quality,
            filename
          }
        }
      }));

      // Trigger download using file-saver
      // try {
      //   saveAs(URL.createObjectURL(blob), filename);
      // } catch (error) {
      //   console.error("FileSaver failed, falling back to anchor:", error);
      //   const link = document.createElement("a");
      //   link.href = URL.createObjectURL(blob);
      //   link.download = filename;
      //   link.target = "_blank";
      //   document.body.appendChild(link);
      //   link.click();
      //   document.body.removeChild(link);
      // }

      setDownloadState(prev => ({
        ...prev,
        result: {
          success: true,
          message: `${result.title || generateContentDescription(parsedUrl)} downloaded successfully!`,
          data: {
            thumbnail: result.thumbnail,
            type: 'video', // Assuming video for now, could be image
            title: result.title,
            formats: result.medias!.map(m => ({
              quality: m.quality,
              format: m.extension || 'mp4',
              size: m.size ? parseInt(String(m.size)) : undefined, // Size might be string in result
              url: m.url
            }))
          }
        }
      }));

    } catch (error) {
      console.error('AIO download error:', error);

      // Update progress to error state
      setDownloadState(prev => ({
        ...prev,
        progress: {
          id: downloadId,
          platform: parsedUrl?.platform || 'unknown',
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
          error: error instanceof Error ? error.message : 'Download failed'
        }
      }));
    }
  };

  // Get platform icon and colors
  const getPlatformInfo = (platform: string) => {
    const platformInfo: Record<string, { icon: string; color: string; name: string }> = {
      instagram: { icon: '📷', color: 'from-pink-500 to-purple-500', name: 'Instagram' },
      tiktok: { icon: '🎵', color: 'from-black to-gray-800', name: 'TikTok' },
      youtube: { icon: '▶️', color: 'from-red-500 to-red-700', name: 'YouTube' },
      facebook: { icon: '📘', color: 'from-blue-500 to-blue-700', name: 'Facebook' },
      twitter: { icon: '🐦', color: 'from-sky-500 to-blue-600', name: 'X (Twitter)' },
      pinterest: { icon: '📌', color: 'from-red-600 to-red-800', name: 'Pinterest' }
    };
    return platformInfo[platform] || { icon: '🔗', color: 'from-gray-500 to-gray-700', name: 'Unknown Platform' };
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

  const parsedUrl = downloadState.parsedUrl;
  const platformInfo = parsedUrl ? getPlatformInfo(parsedUrl.platform) : null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/social-media" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Social Media Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-foreground mb-4">AIO Downloader</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Universal downloader for all major social media platforms. Automatically detects platform and downloads content in your preferred quality.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Universal Downloader
            </CardTitle>
            <CardDescription>
              Paste any supported platform URL and the system will automatically detect the platform and download content
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Social Media URL
              </label>
              <div className="flex gap-4 mb-4">
                <Input
                  value={url}
                  onChange={(e) => handleUrlChange(e.target.value)}
                  placeholder="https://instagram.com/p/... or tiktok.com/@user/video/... or youtube.com/watch?v=..."
                  className="flex-1"
                />
                <div className="relative">
                  {platformInfo && (
                    <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${platformInfo.color} text-white`}>
                      {platformInfo.icon} {platformInfo.name}
                    </div>
                  )}
                </div>
              </div>

              {/* URL Validation Status */}
              {parsedUrl && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg">
                  <p className="text-sm font-medium">
                    ✅ Platform detected: <strong>{platformInfo?.name || 'Unknown'}</strong>
                  </p>
                  <p className="text-xs text-green-700 mt-1">
                    Content type: <strong>{generateContentDescription(parsedUrl)}</strong>
                  </p>
                </div>
              )}

              {/* Options */}
              {parsedUrl && (
                <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-sm mb-3">Download Options</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <label htmlFor="format" className="text-sm mr-2">Format:</label>
                      <select
                        id="format"
                        value={options.format}
                        onChange={(e) => setOptions(prev => ({ ...prev, format: e.target.value }))}
                        className="text-sm border-gray-300 rounded px-2 py-1"
                      >
                        <option value="mp4">MP4</option>
                        <option value="jpg">JPG</option>
                        <option value="png">PNG</option>
                        <option value="mp3">MP3</option>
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
                        <option value="Max">Maximum</option>
                        <option value="HD">HD</option>
                        <option value="SD">SD</option>
                        <option value="Audio">Audio Only</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Progress Display */}
            {downloadState.progress && (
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
                      <AlertTriangle className="h-5 w-5 text-red-600" />
                    ) : (
                      <div className="h-5 w-5 text-blue-600 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                    )}
                    <span className="font-medium capitalize">
                      {downloadState.progress.status === 'connecting' && 'Connecting to platform...'}
                      {downloadState.progress.status === 'downloading' && 'Downloading content...'}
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
            )}

            {/* Download Button */}
            <div className="flex gap-4">
              <Button
                onClick={handleDownload}
                disabled={!parsedUrl || downloadState.progress?.status === 'downloading' || downloadState.progress?.status === 'connecting'}
                className="flex-1"
              >
                {downloadState.progress?.status === 'downloading' || downloadState.progress?.status === 'connecting' ? "Processing..." : "Download Content"}
              </Button>
            </div>

            {/* Result Display */}
            {downloadState.result && (
              <div className="mt-6 space-y-4">
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg">
                  <p className="font-medium">
                    <CheckCircle className="inline h-4 w-4 mr-2" />
                    {downloadState.result.message}
                  </p>
                </div>

                {downloadState.result.data && (
                  <div className="border rounded-lg p-6 bg-card">
                    <div className="space-y-3">
                      <div className="flex items-center gap-4">
                        {downloadState.result.data.thumbnail && (
                          <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden relative">
                            <Image
                              src={downloadState.result.data.thumbnail}
                              alt="Content thumbnail"
                              className="object-cover"
                              fill
                              unoptimized
                            />
                          </div>
                        )}
                        <div className="flex-1">
                          <h3 className="font-medium text-lg mb-1">
                            {generateContentDescription(parsedUrl!)}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Type: <span className="capitalize">{downloadState.result.data.type}</span>
                          </p>
                          {downloadState.result.data.title && (
                            <p className="text-sm text-muted-foreground">
                              Title: {downloadState.result.data.title}
                            </p>
                          )}
                        </div>
                      </div>

                      {downloadState.result.data.formats && downloadState.result.data.formats.length > 1 && (
                        <div>
                          <h4 className="font-medium mb-3">Available Formats:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {downloadState.result.data.formats.map((format, index) => (
                              <div key={index} className="p-3 border rounded-lg flex flex-col gap-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm font-medium">{format.quality}</span>
                                  <span className="text-xs text-muted-foreground">{format.format}</span>
                                </div>
                                {format.dimensions && (
                                  <p className="text-xs text-muted-foreground">
                                    {format.dimensions.width} × {format.dimensions.height}
                                  </p>
                                )}
                                {format.size && (
                                  <p className="text-xs text-muted-foreground">
                                    Size: {formatBytes(format.size)}
                                  </p>
                                )}
                                <FileDownloadButton 
                                  url={format.url} 
                                  filename={`${generateContentDescription(parsedUrl!)}.${format.format}`}
                                  label="Download"
                                  className="w-full"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Supported Platforms</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Instagram (Photos, Videos, Reels, Stories)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">TikTok (Videos with watermark removal)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">YouTube (Thumbnails, metadata)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Facebook (Videos, Photos)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">X/Twitter (Videos, Images, GIFs)</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Pinterest (Images, Pins)</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Example URLs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-gray-600">
                <div>
                  <strong>Instagram:</strong> https://www.instagram.com/p/ABC123/
                </div>
                <div>
                  <strong>TikTok:</strong> https://www.tiktok.com/@username/video/1234567890123456789
                </div>
                <div>
                  <strong>YouTube:</strong> https://www.youtube.com/watch?v=dQw4w9WgXcQ
                </div>
                <div>
                  <strong>Facebook:</strong> https://www.facebook.com/user/posts/123456789
                </div>
                <div>
                  <strong>Twitter/X:</strong> https://twitter.com/user/status/123456789
                </div>
                <div>
                  <strong>Pinterest:</strong> https://www.pinterest.com/pin/123456789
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
                <h3 className="font-semibold text-foreground mb-2">Important Notice</h3>
                <p className="text-sm text-foreground">
                  This universal downloader works with multiple social media platforms. Please ensure you have
                  permission to download and respect copyright laws. Always give credit to
                  original content creators. Some features may be limited by platform policies.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}