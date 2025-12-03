"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTiktokWatermarkRemover, TikTokDownloadResult } from "@/hooks/social-media/use-tiktok-watermark-remover";
import { DownloadProgress } from "@/components/download-manager/download-manager";
import { ProgressCard } from "@/components/social-media/progress-card";
import { ResultCard } from "@/components/social-media/result-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";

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
        },
        result: undefined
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
          <div className="p-3 bg-black rounded-2xl shadow-lg">
            <Music className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            TikTok Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Download TikTok videos without watermark. Save high-quality MP4 videos and MP3 audio.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste TikTok Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3 mb-4">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.tiktok.com/@username/video/..."
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleRemoveWatermark}
                  disabled={tiktokDownloader.isPending || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-black hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
                >
                  {tiktokDownloader.isPending ? "Processing..." : "Remove Watermark"}
                </Button>
              </div>

              {/* Options */}
              <div className="bg-muted/30 p-4 rounded-lg border border-border/50">
                <div className="flex flex-wrap gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={options.removeWatermark}
                      onChange={(e) => setOptions(prev => ({ ...prev, removeWatermark: e.target.checked }))}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium">Remove Watermark</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={options.extractAudio}
                      onChange={(e) => setOptions(prev => ({ ...prev, extractAudio: e.target.checked }))}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium">Extract Audio (MP3)</span>
                  </label>
                  <div className="flex items-center gap-2 ml-auto">
                    <span className="text-sm font-medium text-muted-foreground">Quality:</span>
                    <select
                      value={options.quality}
                      onChange={(e) => setOptions(prev => ({ ...prev, quality: e.target.value }))}
                      className="text-sm bg-background border border-input rounded px-2 py-1 focus:ring-1 focus:ring-primary"
                    >
                      <option value="HD">HD</option>
                      <option value="SD">SD</option>
                    </select>
                  </div>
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
          <ResultCard result={{
            ...downloadState.result,
            duration: downloadState.result.duration?.toString()
          }} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="TikTok" />
        <FeatureCard 
          features={[
            "Remove Watermark/Logo",
            "Download MP4 Video",
            "Extract MP3 Audio",
            "HD Quality Support",
            "Fast Processing",
            "Unlimited Downloads"
          ]}
        />
      </div>

      <FAQCard platform="TikTok" />
    </div>
  );
}