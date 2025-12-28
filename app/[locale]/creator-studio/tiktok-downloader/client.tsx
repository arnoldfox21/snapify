"use client";
import { useTranslation } from "react-i18next";

import { useState } from "react";
import { TikTokIcon } from "@/components/icons/tiktok-icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTikTokDownloader, TikTokDownloadResult } from "@/hooks/creator-studio/use-tiktok-downloader";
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
  result?: TikTokDownloadResult;
  progress?: DownloadItem;
}

export default function TikTokDownloaderPage() {
  const { t } = useTranslation('tiktok-downloader');
  const [url, setUrl] = useState<string>("");
  const [downloadState, setDownloadState] = useState<DownloadState>({});

  const tiktokDownloader = useTikTokDownloader();

  const handleProgress = (progress: DownloadItem) => {
    setDownloadState(prev => ({ ...prev, progress }));
  };

  const [token, setToken] = useState<string>("");


  const { config } = useConfig();
  const enableTurnstile = config.features?.enable_turnstile !== false;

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

    if (enableTurnstile && !token && TURNSFILE_API_KEY) {
      // Should be blocked by disabled button, but double check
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
        token: enableTurnstile ? token : "",
        onProgress: handleProgress
      });

      setDownloadState(prev => ({ ...prev, result }));

    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={TikTokIcon}
      iconColor="text-white"
      iconBgColor="bg-linear-to-br from-black to-gray-800"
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
                  disabled={tiktokDownloader.isPending || (enableTurnstile && !token && !!TURNSFILE_API_KEY) || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-linear-to-r from-cyan-400 to-pink-500 text-white transition-all shadow-md hover:shadow-lg"
                >
                  {tiktokDownloader.isPending ? t('form.processing') : t('form.button')}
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
            status={(downloadState.progress.status === 'pending' || downloadState.progress.status === 'paused') ? 'processing' : (downloadState.progress.status as ProgressCardProps['status'])}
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
        <FeatureCard
          features={[
            t('features.no_watermark'),
            t('features.original_quality'),
            t('features.fast_server'),
            t('features.mp4_format'),
            t('features.unlimited'),
            t('features.user_friendly')
          ]}
        />
        <InstructionCard platform="TikTok" />
      </div>

      <FAQCard platform="TikTok" />
    </ToolLayout>
  );
}
