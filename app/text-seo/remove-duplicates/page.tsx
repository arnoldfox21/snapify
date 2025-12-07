"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, TextCursor, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFileDownloader } from "@/hooks/use-file-downloader";

export default function RemoveDuplicatesPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [preserveOrder, setPreserveOrder] = useState(true);
  const { downloadFile, isDownloading } = useFileDownloader();

  const handleRemoveDuplicates = () => {
    const lines = inputText.split('\n');
    let uniqueLines: string[];

    if (preserveOrder) {
      uniqueLines = [];
      const seen = new Set<string>();
      for (const line of lines) {
        const key = caseSensitive ? line : line.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          uniqueLines.push(line);
        }
      }
    } else {
      const uniqueSet = new Set<string>();
      lines.forEach(line => {
        const key = caseSensitive ? line : line.toLowerCase();
        uniqueSet.add(key);
      });
      uniqueLines = Array.from(uniqueSet);
    }

    setOutputText(uniqueLines.join('\n'));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
  };

  const handleDownload = async () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, 'removed-duplicates.txt');
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/text-seo" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Text & SEO Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Remove Duplicate Lines</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Remove duplicate lines from your text while preserving order or sorting the result.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TextCursor className="h-5 w-5" />
                Remove Duplicates
              </CardTitle>
              <CardDescription>
                Paste your text and remove duplicate lines
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Input Text
                </label>
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Enter your text with duplicate lines here..."
                  className="min-h-[200px] resize-none"
                />
              </div>

              <div className="space-y-4">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={caseSensitive}
                    onChange={(e) => setCaseSensitive(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm">Case sensitive</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={preserveOrder}
                    onChange={(e) => setPreserveOrder(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <span className="text-sm">Preserve order</span>
                </label>
              </div>

              <div className="flex gap-4 justify-center">
                <Button variant="outline" onClick={handleClear}>
                  Clear
                </Button>
                <Button onClick={handleRemoveDuplicates} disabled={!inputText}>
                  Remove Duplicates
                </Button>
              </div>

              {outputText && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Result ({outputText.split('\n').length} unique lines)
                  </label>
                  <Textarea
                    value={outputText}
                    readOnly
                    className="min-h-[200px] resize-none bg-gray-50"
                  />
                  <div className="mt-4 flex gap-4 justify-center">
                    <Button variant="outline" onClick={handleCopy}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                    <Button onClick={handleDownload} disabled={isDownloading}>
                      <Download className="mr-2 h-4 w-4" />
                      {isDownloading ? "Downloading..." : "Download"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}