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
import { ProgressCard } from "@/components/social-media/progress-card";
import { ResultCard } from "@/components/social-media/result-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";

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
        },
        result: null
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
        },
        result: {
          success: true,
          message: `${result.title || generateContentDescription(parsedUrl)} downloaded successfully!`,
          data: {
            thumbnail: result.thumbnail,
            type: 'video', // Assuming video for now
            title: result.title,
            formats: result.medias!.map(m => ({
              quality: m.quality,
              format: m.extension || 'mp4',
              size: m.size ? parseInt(String(m.size)) : undefined,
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

  const parsedUrl = downloadState.parsedUrl;
  const platformInfo = parsedUrl ? getPlatformInfo(parsedUrl.platform) : null;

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
          <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg">
            <Globe className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            AIO Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Universal downloader for all major social media platforms. Automatically detects platform and downloads content.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste Social Media Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Input
                    value={url}
                    onChange={(e) => handleUrlChange(e.target.value)}
                    placeholder="https://instagram.com/p/... or tiktok.com/@user/video/..."
                    className="h-12 text-lg pr-32"
                  />
                  {platformInfo && (
                    <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${platformInfo.color} text-white flex items-center gap-1 shadow-sm`}>
                      <span>{platformInfo.icon}</span>
                      <span className="hidden sm:inline">{platformInfo.name}</span>
                    </div>
                  )}
                </div>
                <Button
                  onClick={handleDownload}
                  disabled={!parsedUrl || downloadState.progress?.status === 'downloading' || downloadState.progress?.status === 'connecting'}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
                >
                  {downloadState.progress?.status === 'downloading' || downloadState.progress?.status === 'connecting' ? "Processing..." : "Generate"}
                </Button>
              </div>

              {/* URL Validation Status */}
              {parsedUrl && (
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg border border-green-100">
                  <CheckCircle className="h-4 w-4" />
                  <span>Valid {platformInfo?.name} URL detected</span>
                </div>
              )}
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
        {downloadState.result && downloadState.result.data && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Success Message Banner */}
            <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl flex items-center gap-3 shadow-sm">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold">Success!</h3>
                <p className="text-sm text-green-700">{downloadState.result.message}</p>
              </div>
            </div>

            <Card className="overflow-hidden border-2 border-primary/10 shadow-lg">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-5 gap-0">
                  {/* Preview Section */}
                  <div className="md:col-span-2 bg-muted/30 p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-border">
                    {downloadState.result.data.thumbnail && (
                      <div className="relative w-full aspect-square max-w-[250px] rounded-lg overflow-hidden shadow-md">
                        <Image
                          src={downloadState.result.data.thumbnail}
                          alt="Content Thumbnail"
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    )}
                  </div>

                  {/* Details Section */}
                  <div className="md:col-span-3 p-6 flex flex-col justify-center">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">
                        {downloadState.result.data.title || generateContentDescription(parsedUrl!)}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-2 py-1 bg-muted rounded text-xs font-medium uppercase">
                          {downloadState.result.data.type}
                        </span>
                        <span className="px-2 py-1 bg-muted rounded text-xs font-medium uppercase">
                          {platformInfo?.name}
                        </span>
                      </div>
                    </div>

                    {downloadState.result.data.formats && downloadState.result.data.formats.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm text-muted-foreground">Available Downloads:</h4>
                        <div className="grid grid-cols-1 gap-2 max-h-[200px] overflow-y-auto pr-2">
                          {downloadState.result.data.formats.map((format, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <FileDownloadButton 
                                url={format.url} 
                                filename={`${generateContentDescription(parsedUrl!)}.${format.format}`}
                                label={`Download ${format.quality} (${format.format.toUpperCase()})`}
                                className="w-full justify-start"
                                size="sm"
                                variant="outline"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="Any Platform" />
        <FeatureCard 
          features={[
            "All-in-One Downloader",
            "Auto-detect Platform",
            "High Quality Downloads",
            "No Watermark (TikTok)",
            "Fast & Secure",
            "No Login Required"
          ]}
        />
      </div>

      <FAQCard platform="AIO Downloader" />
    </div>
  );
}