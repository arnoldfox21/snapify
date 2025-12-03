"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download, Music, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useTiktokWatermarkRemover, TikTokDownloadResult } from "@/hooks/social-media/use-tiktok-watermark-remover";

import { FileDownloadButton } from "@/components/ui/file-download-button";

export default function TikTokDownloaderPage() {
  const { mutate: downloadVideo, isPending } = useTiktokWatermarkRemover();
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<TikTokDownloadResult | null>(null);
  const [error, setError] = useState("");

  const handleDownload = () => {
    if (!url) {
      setError("Please enter a TikTok URL");
      return;
    }

    setError("");
    setResult(null);

    downloadVideo(
      { url },
      {
        onSuccess: (data) => {
          setResult(data);
        },
        onError: (err) => {
          setError(err.message || "Failed to download video");
        },
      }
    );
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/social-media" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Social Media Tools
          </Link>
        </Button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <Music className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">TikTok Video Downloader</h1>
            <p className="text-muted-foreground">Download TikTok videos without watermark</p>
          </div>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Remove Watermark & Download
          </CardTitle>
          <CardDescription>
            Enter the URL of the TikTok video you want to download without watermark
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">TikTok Video URL</Label>
            <Input
              id="url"
              placeholder="https://www.tiktok.com/@username/video/..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full"
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            onClick={handleDownload}
            disabled={isPending || !url}
            className="w-full"
          >
            {isPending ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Remove Watermark & Download
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Download Ready
            </CardTitle>
            <CardDescription>Your video has been processed and watermark removed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden relative max-w-sm mx-auto">
                {result.thumbnail && (
                  <Image
                    src={result.thumbnail}
                    alt={result.filename || "Video thumbnail"}
                    className="object-cover"
                    fill
                    unoptimized
                  />
                )}
              </div>

              <div className="space-y-2 text-center">
                <h3 className="font-semibold break-all">{result.filename}</h3>
                {result.size && <p className="text-sm text-muted-foreground">Size: {result.size}</p>}
              </div>

              <div className="flex flex-col gap-3">
                 <FileDownloadButton 
                    url={result.url} 
                    filename={result.filename || "tiktok-video.mp4"}
                    label="Download Video"
                    className="w-full"
                 />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">How to Use</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-2 text-sm text-muted-foreground">
              <li>1. Copy TikTok video URL</li>
              <li>2. Paste it in the input field above</li>
              <li>3. Click `Remove Watermark & Download`</li>
              <li>4. Choose your preferred format</li>
              <li>5. Download will start automatically</li>
            </ol>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Remove TikTok watermark
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                HD video quality
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Audio extraction
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Free to use
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <span className="text-yellow-600 text-xl">⚠️</span>
          <div>
            <h3 className="font-semibold text-foreground mb-2">Important Notice</h3>
            <p className="text-sm text-foreground">
              Please respect copyright and only download content that you have permission to access.
              This tool is provided for personal use and educational purposes only.
              Always give credit to original creators and respect intellectual property rights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}