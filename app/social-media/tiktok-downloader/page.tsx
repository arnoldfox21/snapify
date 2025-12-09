"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Music2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTikTokDownloader, TikTokDownloadResult } from "@/hooks/social-media/use-tiktok-downloader";
import { DownloadItem } from "@/components/download-manager/download-manager";
import { ProgressCard } from "@/components/social-media/progress-card";
import { ResultCard } from "@/components/social-media/result-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";

interface DownloadState {
  result?: TikTokDownloadResult;
  progress?: DownloadItem;
}

export default function TikTokDownloaderPage() {
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});

  const tiktokDownloader = useTikTokDownloader();

  const handleProgress = (progress: DownloadItem) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };

  const [token, setToken] = useState<string>("");

  const handleDownload = async () => {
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
          error: "Please enter a valid TikTok URL"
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
          title: 'TikTok Content',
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
        token,
        onProgress: handleProgress
      });

      setDownloadState(prev => ({ ...prev, result }));

    } catch (error) {
      console.error('Download failed:', error);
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
          <div className="p-3 bg-linear-to-br from-black to-gray-800 rounded-2xl shadow-lg border border-gray-700">
            <Music2 className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 to-pink-500">
            TikTok Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Download TikTok videos without watermark in high quality. Fast, free, and secure.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste TikTok Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.tiktok.com/@user/video/..."
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleDownload}
                  disabled={tiktokDownloader.isPending || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-linear-to-r from-cyan-400 to-pink-500 text-white transition-all shadow-md hover:shadow-lg"
                >
                  {tiktokDownloader.isPending ? "Processing..." : "Generate"}
                </Button>
              </div>

              <div className="flex justify-center mt-4">
                <TurnstileWidget onVerify={setToken} />
              </div>
            </div>
          </CardContent>
        </Card>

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

        {downloadState.result && (
          <ResultCard result={downloadState.result} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="TikTok" />
        <FeatureCard
          features={[
            "No Watermark",
            "Original Quality",
            "Fast Server",
            "MP4 Format",
            "Unlimited Downloads",
            "User Friendly"
          ]}
        />
      </div>

      <FAQCard platform="TikTok" />
    </div>
  );
}
