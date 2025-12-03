"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FolderOpen, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FileDownloadButton } from "@/components/ui/file-download-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function MediaFireDownloaderPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDownload = async () => {
    if (!url) {
      setError("Please enter a MediaFire URL");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Simulate API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 2000));

      setResult({
        fileName: "document.pdf",
        fileSize: "25.4 MB",
        fileType: "PDF Document",
        directDownload: true
      });
    } catch (err) {
      setError("Failed to process file. Please check the URL and try again.");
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
          <div className="p-3 bg-orange-50 rounded-lg">
            <FolderOpen className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">MediaFire Downloader</h1>
            <p className="text-muted-foreground">Download files from MediaFire without delays</p>
          </div>
        </div>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download MediaFire File
          </CardTitle>
          <CardDescription>
            Enter the URL of the MediaFire file you want to download
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="url">MediaFire File URL</Label>
            <Input
              id="url"
              placeholder="https://www.mediafire.com/file/..."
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
                Generate Download Link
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
              File Ready for Download
            </CardTitle>
            <CardDescription>Direct download link generated successfully</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FolderOpen className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{result.fileName}</h3>
                    <p className="text-muted-foreground">{result.fileType}</p>
                    <p className="text-sm text-muted-foreground">Size: {result.fileSize}</p>
                  </div>
                </div>

                <FileDownloadButton 
                  url="#" // Replace with actual URL when API is ready
                  filename={result.fileName}
                  label="Download File"
                  className="w-full"
                  disabled={true} // Disabled since it's mock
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
              <li>1. Copy MediaFire file URL</li>
              <li>2. Paste it in the input field above</li>
              <li>3. Click "Generate Download Link"</li>
              <li>4. Wait for processing to complete</li>
              <li>5. Click download to save the file</li>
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
                No waiting time
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Direct download links
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                No speed limits
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                Multiple file formats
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
              Please only download files that you have permission to access.
              This tool is provided for personal use and educational purposes only.
              Respect copyright and intellectual property rights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}