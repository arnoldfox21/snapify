"use client";
import { useTranslation } from "react-i18next";

import { useState } from "react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useInstagramDownloader, InstagramDownloadResult } from "@/hooks/creator-studio/use-instagram-downloader";
import { DownloadItem } from "@/components/download-manager/download-manager";
import { ProgressCard, ProgressCardProps } from "@/components/creator-studio/progress-card";
import { ResultCard } from "@/components/creator-studio/result-card";
import { InstructionCard } from "@/components/creator-studio/instruction-card";
import { FeatureCard } from "@/components/creator-studio/feature-card";
import { FAQCard } from "@/components/creator-studio/faq-card";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import ToolLayout from "@/components/tool-layout";
import { useConfig } from "@/components/providers/config-provider";
import { TURNSFILE_API_KEY } from "@/lib/constants";

interface DownloadState {
  result?: InstagramDownloadResult;
  progress?: DownloadItem;
}

export default function InstagramDownloaderPage() {
  const { t } = useTranslation('instagram-downloader');
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});

  // Initialize real Instagram downloader
  const instagramDownloader = useInstagramDownloader();

  // Handle progress updates
  const handleProgress = (progress: DownloadItem) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };


  const [token, setToken] = useState<string>("");

  const { config } = useConfig();
  const enableTurnstile = config.features?.enable_turnstile !== false;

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
          error: "Please enter a valid Instagram URL"
        }
      }));
      return;
    }

    if (enableTurnstile && !token && TURNSFILE_API_KEY) {
      return;
    }

    // Get download options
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
        },
        result: undefined // Clear previous result
      }));

      const result = await instagramDownloader.mutateAsync({
        url: url.trim(),
        options,
        token: enableTurnstile ? token : "",
        onProgress: handleProgress
      });

      setDownloadState(prev => ({ ...prev, result }));

    } catch (error) {
      console.error('Download failed:', error);
      // Error is already handled by the hook with progress updates
    }
  };

  const { progress, result } = downloadState;

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={InstagramIcon}
      iconColor="text-white"
      iconBgColor="bg-linear-to-br from-purple-600 to-pink-600"
      backHref="/creator-studio"
      backLabel="Back to Creator Studio"
    >
      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                {t('form.label')}
              </label>
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder={t('form.placeholder')}
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleDownload}
                  disabled={instagramDownloader.isPending || (enableTurnstile && !token && !!TURNSFILE_API_KEY) || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all shadow-md hover:shadow-lg"
                >
                  {instagramDownloader.isPending ? t('form.processing') : t('form.button')}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground ml-1">
                {t('form.note')}
              </p>

              <div className="flex justify-center mt-4">
                <TurnstileWidget onVerify={setToken} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Display */}
        {progress && !result && (
          <ProgressCard
            status={(progress.status === 'pending' || progress.status === 'paused') ? 'processing' : (progress.status as ProgressCardProps['status'])}
            progress={progress.progress}
            error={progress.error}
            details={{
              bytesDownloaded: progress.bytesDownloaded,
              totalBytes: progress.totalBytes,
              speed: progress.speed,
              eta: progress.eta
            }}
          />
        )}

        {/* Result Display */}
        {result && (
          <ResultCard result={result} />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <FeatureCard
            features={[
              t('features.download_photos'),
              t('features.save_reels'),
              t('features.high_quality'),
              t('features.no_watermark'),
              t('features.fast_secure'),
              t('features.no_login')
            ]}
          />
          <InstructionCard platform="Instagram" />
        </div>

        <FAQCard platform="Instagram" />
      </div>
    </ToolLayout>
  );
}