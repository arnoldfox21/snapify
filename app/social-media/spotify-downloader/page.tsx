"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Music, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDownloadButton } from "@/components/ui/file-download-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function SpotifyDownloaderPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter a Spotify URL");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      setResult({
        thumbnail: "https://via.placeholder.com/400x400?text=Spotify+Track",
        title: "Spotify Track",
        artist: "Artist Name",
        duration: "3:45",
        downloads: ["MP3 (320kbps)", "MP3 (128kbps)"]
      });
    } catch (err) {
      setError("Failed to download track. Please check the URL and try again.");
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
          <div className="p-3 bg-green-50 rounded-lg">
            <Music className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Spotify Music Downloader</h1>
            <p className="text-muted-foreground">Download music from Spotify in MP3 format</p>
          </div>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download Spotify Music
          </CardTitle>
          <CardDescription>
            Enter the URL of the Spotify track you want to download
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">Spotify URL</Label>
            <Input
              id="url"
              placeholder="https://open.spotify.com/track/..."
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
                Download Music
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
            <CardDescription>Your music has been processed successfully</CardDescription>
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
                <p className="text-muted-foreground">Artist: {result.artist}</p>
                <p className="text-sm text-muted-foreground">Duration: {result.duration}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.downloads.map((quality: string, index: number) => (
                  <FileDownloadButton 
                    key={index}
                    url="#" // Replace with actual URL when API is ready
                    filename={`spotify-track-${index}.mp3`}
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
              <li>1. Copy Spotify track URL</li>
              <li>2. Paste it in the input field above</li>
              <li>3. Click "Download Music" button</li>
              <li>4. Choose your preferred quality</li>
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
                High quality MP3
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Multiple bitrates
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Metadata included
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Fast processing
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
              Please respect copyright and only download music that you have permission to access.
              This tool is provided for personal use and educational purposes only.
              Support artists by using official streaming services when possible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}