"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Image, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDownloadButton } from "@/components/ui/file-download-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function PinterestDownloaderPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter a Pinterest URL");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Simulate API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));

      setResult({
        thumbnail: "https://via.placeholder.com/400x400?text=Pinterest+Pin",
        title: "Pinterest Pin",
        downloads: ["PNG (HD)", "JPG (HD)", "Original Size"]
      });
    } catch (err) {
      setError("Failed to download image. Please check the URL and try again.");
    } finally {
      setLoading(false);
    }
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
          <div className="p-3 bg-red-50 rounded-lg">
            <Image className="h-6 w-6 text-red-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pinterest Image Downloader</h1>
            <p className="text-muted-foreground">Download high-quality images from Pinterest</p>
          </div>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download Pinterest Pin
          </CardTitle>
          <CardDescription>
            Enter the URL of the Pinterest pin you want to download
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Pinterest URL</Label>
            <Input
              id="url"
              placeholder="https://pinterest.com/pin/..."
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
            disabled={loading || !url}
            className="w-full"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </>
            ) : (
              <>
                <Download className="h-4 w-4 mr-2" />
                Download Image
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
            <CardDescription>Your image has been processed successfully</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={result.thumbnail}
                  alt={result.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold">{result.title}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {result.downloads.map((quality: string, index: number) => (
                  <FileDownloadButton 
                    key={index}
                    url="#" // Replace with actual URL when API is ready
                    filename={`pinterest-image-${index}.jpg`}
                    label={quality}
                    className="w-full"
                    disabled={true} // Disabled since it's mock
                  />
                ))}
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
              <li>1. Copy Pinterest pin URL</li>
              <li>2. Paste it in the input field above</li>
              <li>3. Click "Download Image" button</li>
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
                No login required
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                HD image quality
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Multiple formats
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