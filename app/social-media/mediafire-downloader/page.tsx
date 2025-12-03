"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ProgressCard } from "@/components/social-media/progress-card";
import { ResultCard } from "@/components/social-media/result-card";
import { InstructionCard } from "@/components/social-media/instruction-card";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FAQCard } from "@/components/social-media/faq-card";

// Mock types
interface MediaFireResult {
  url: string;
  thumbnail: string;
  title: string;
  duration: string;
  filename: string;
  mediaType: string;
  quality: string;
  message: string;
}

export default function MediaFireDownloaderPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MediaFireResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter a MediaFire URL");
      return;
    }

    setLoading(true);
    setResult(null);
    setError("");
    setProgress(0);

    // Mock progress simulation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearInterval(interval);
      setProgress(100);

      setResult({
        url: "#", // Placeholder
        thumbnail: "https://via.placeholder.com/400x400?text=MediaFire+File",
        title: "MediaFire Document.pdf",
        duration: "25.4 MB", // Reusing duration field for size in this context
        filename: "document.pdf",
        mediaType: "file",
        quality: "Original",
        message: "File processed successfully!"
      });
    } catch (err) {
      setError("Failed to process file. Please check the URL and try again.");
    } finally {
      setLoading(false);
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
          <div className="p-3 bg-orange-500 rounded-2xl shadow-lg">
            <FolderOpen className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            MediaFire Downloader
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Download files from MediaFire directly without waiting.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8 mb-16">
        <Card className="border-2 shadow-xl">
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              <label className="text-sm font-medium text-foreground ml-1">
                Paste MediaFire Link Here
              </label>
              <div className="flex flex-col md:flex-row gap-3">
                <Input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.mediafire.com/file/..."
                  className="flex-1 h-12 text-lg"
                />
                <Button
                  onClick={handleDownload}
                  disabled={loading || !url}
                  size="lg"
                  className="h-12 px-8 text-lg font-semibold bg-orange-600 hover:bg-orange-700 transition-all shadow-md hover:shadow-lg"
                >
                  {loading ? "Processing..." : "Generate"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Progress Display */}
        {loading && (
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
          <ResultCard result={result} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <InstructionCard platform="MediaFire" />
        <FeatureCard 
          features={[
            "Direct Download Link",
            "No Waiting Time",
            "Fast Speed",
            "No Login Required",
            "Secure & Private",
            "Resume Capability"
          ]}
        />
      </div>

      <FAQCard platform="MediaFire" />
    </div>
  );
}