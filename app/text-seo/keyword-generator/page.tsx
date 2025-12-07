"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Hash, Search, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFileDownloader } from "@/hooks/use-file-downloader";

const keywordSuggestions = [
  "web development", "frontend tools", "online converter", "file processor",
  "text analyzer", "SEO optimization", "productivity tools", "document management",
  "content creation", "digital tools", "automation", "workflow efficiency"
];

export default function KeywordGeneratorPage() {
  const [seedKeyword, setSeedKeyword] = useState("");
  const [generatedKeywords, setGeneratedKeywords] = useState<string[]>([]);
  const { downloadFile, isDownloading } = useFileDownloader();

  const generateKeywords = () => {
    if (!seedKeyword.trim()) return;

    const keywords = [
      seedKeyword,
      `${seedKeyword} tools`,
      `best ${seedKeyword}`,
      `${seedKeyword} online`,
      `free ${seedKeyword}`,
      `${seedKeyword} software`,
      `${seedKeyword} generator`,
      `${seedKeyword} analyzer`,
      `${seedKeyword} converter`,
      `${seedKeyword} processor`
    ];

    setGeneratedKeywords(keywords);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedKeywords.join('\n'));
  };

  const handleDownload = async () => {
    const blob = new Blob([generatedKeywords.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, `keywords-${seedKeyword.replace(/\s+/g, '-')}.txt`);
    URL.revokeObjectURL(url);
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Keyword Generator</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Generate relevant keywords for your content and SEO strategy.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Keyword Generation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Seed Keyword
              </label>
              <Input
                value={seedKeyword}
                onChange={(e) => setSeedKeyword(e.target.value)}
                placeholder="Enter a keyword to generate related terms..."
                className="max-w-md"
              />
            </div>

            <Button onClick={generateKeywords} disabled={!seedKeyword.trim()}>
              <Hash className="mr-2 h-4 w-4" />
              Generate Keywords
            </Button>

            {generatedKeywords.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Generated Keywords ({generatedKeywords.length})</h3>
                  <Button variant="outline" onClick={handleCopy}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy All
                  </Button>
                  <Button onClick={handleDownload} disabled={isDownloading}>
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? "Downloading..." : "Download"}
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {generatedKeywords.map((keyword, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-gray-50">
                      {keyword}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popular Keyword Ideas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {keywordSuggestions.map((keyword, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setSeedKeyword(keyword)}
                >
                  {keyword}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}