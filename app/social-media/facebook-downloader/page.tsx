"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFacebookDownloader, FacebookDownloadResult } from "@/hooks/social-media/use-facebook-downloader";
import { ProgressCard } from "@/components/social-media/progress-card";
import { ResultCard } from "@/components/social-media/result-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";

export default function FacebookDownloaderPage() {
  const { mutate: downloadVideo, isPending } = useFacebookDownloader();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<FacebookDownloadResult | null>(null);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);

  const handleDownload = () => {
    if (!url) {
      setError("Please enter a Facebook URL");
      return;
    }

    setError("");
    setResult(null);
    setProgress(10); // Start progress

    // Simulate progress since the hook might not provide granular progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return 90;
        return prev + 5;
      });
    }, 500);

    downloadVideo(
      { url },
      {
        onSuccess: (data) => {
          clearInterval(interval);
          setProgress(100);
          setResult(data);
        },
        onError: (err) => {
          clearInterval(interval);
          setProgress(0);
          setError(err.message || "Failed to download video");
        },
      }
    );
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
          <div className="p-3 bg-blue-600 rounded-2xl shadow-lg">
            <Video className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Facebook Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Download Facebook videos in high quality (HD/SD). Fast, free, and secure.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste Facebook Video Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.facebook.com/watch?v=..."
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleDownload}
                  disabled={isPending || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                >
                  {isPending ? "Processing..." : "Generate"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Display */}
        {isPending && (
          <ProgressCard 
            status="processing"
            progress={progress}
            details={{
              bytesDownloaded: 0,
              totalBytes: 0,
              speed: 0,
              eta: 0
            }}
          />
        )}

        {/* Error Display */}
        {error && (
          <ProgressCard 
            status="error"
            progress={0}
            error={error}
          />
        )}

        {/* Result Display */}
        {result && (
          <ResultCard 
            result={{
              url: result.url,
              thumbnail: result.thumbnail,
              filename: result.filename || "facebook-video.mp4",
              mediaType: "video",
              quality: result.quality || "HD",
              size: result.size,
              message: "Facebook video processed successfully!"
            }} 
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="Facebook" />
        <FeatureCard 
          features={[
            "Download HD Videos",
            "Save to Gallery",
            "No Watermark",
            "Fast Processing",
            "Secure & Private",
            "Unlimited Downloads"
          ]}
        />
      </div>

      <FAQCard platform="Facebook" />
    </div>
  );
}