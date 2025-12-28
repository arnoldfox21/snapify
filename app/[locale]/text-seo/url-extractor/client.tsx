"use client";

import { useState } from "react";
import { Link as LinkIcon, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";

export default function UrlExtractorPage() {
  const [inputText, setInputText] = useState("");
  const [extractedUrls, setExtractedUrls] = useState<string[]>([]);
  const { downloadFile, isDownloading } = useFileDownloader();

  const extractUrls = () => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const urls = inputText.match(urlRegex) || [];
    setExtractedUrls([...new Set(urls)]); // Remove duplicates
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(extractedUrls.join('\n'));
  };

  const handleDownload = async () => {
    const blob = new Blob([extractedUrls.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, 'extracted-urls.txt');
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInputText("");
    setExtractedUrls([]);
  };

  return (
    <ToolLayout
      title="URL Extractor"
      description="Extract and validate URLs from any text content instantly. Automatically removes duplicates."
      icon={LinkIcon}
      backHref="/text-seo"
      backLabel="Back to Text & SEO Tools"

    >
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LinkIcon className="h-5 w-5" />
              URL Extraction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Input Text
              </label>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste your text containing URLs here..."
                className="min-h-[200px] resize-none"
              />
            </div>

            <div className="flex gap-4">
              <Button onClick={extractUrls} disabled={!inputText}>
                Extract URLs
              </Button>
              <Button variant="outline" onClick={handleClear}>
                Clear
              </Button>
            </div>

            {extractedUrls.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">
                    Extracted URLs ({extractedUrls.length})
                  </h3>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleCopy}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy All
                    </Button>
                    <Button onClick={handleDownload} disabled={isDownloading}>
                      <Download className="mr-2 h-4 w-4" />
                      {isDownloading ? "Downloading..." : "Download"}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  {extractedUrls.map((url, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-gray-50 font-mono text-sm break-all">
                      {url}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Extract URLs from Text",
              "Auto-Remove Duplicates",
              "Bulk Extraction",
              "Valid URL Detection",
              "Copy All Links",
              "Download URL List"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}