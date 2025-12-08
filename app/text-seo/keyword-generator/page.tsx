"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Hash, Search, Copy, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { toast } from "sonner";
import { useGenerateKeywords } from "@/hooks/use-seo";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { AdSlot } from "@/components/ads/AdSlot";

const keywordSuggestions = [
  "web development", "frontend tools", "online converter", "file processor",
  "text analyzer", "SEO optimization", "productivity tools", "document management",
  "content creation", "digital tools", "automation", "workflow efficiency"
];

export default function KeywordGeneratorPage() {
  const [seedKeyword, setSeedKeyword] = useState("");
  const [generatedKeywords, setGeneratedKeywords] = useState<string[]>([]);
  const { downloadFile, isDownloading } = useFileDownloader();
  const { mutate: generateKeywords, isPending: isGenerating } = useGenerateKeywords();

  const [token, setToken] = useState<string>("");

  const handleGenerate = () => {
    if (!seedKeyword.trim()) return;

    // Clear previous results while generating new ones
    setGeneratedKeywords([]);

    generateKeywords(
      { seedKeyword, token },
      {
        onSuccess: (data) => {
          setGeneratedKeywords(data.keywords);
          setToken(""); // Reset token after use
        },
        onError: () => {
          setToken(""); // Reset token on error too
        }
      }
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedKeywords.join('\n'));
    toast.success("Keywords copied to clipboard!");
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
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Keyword Generator</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl">
          Generate relevant keywords for your content and SEO strategy.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <AdSlot placementKey="landscape" type="landscape" className="w-full bg-gray-50 flex justify-center py-4 rounded-lg" />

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
                onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              />
            </div>

            <TurnstileWidget onVerify={setToken} />

            <Button onClick={handleGenerate} disabled={!seedKeyword.trim() || isGenerating}>
              {isGenerating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Hash className="mr-2 h-4 w-4" />
              )}
              {isGenerating ? "Generating..." : "Generate Keywords"}
            </Button>

            {generatedKeywords.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium">Generated Keywords ({generatedKeywords.length})</h3>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {generatedKeywords.map((keyword, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-background text-foreground">
                      {keyword}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <AdSlot placementKey="landscape" type="landscape" className="w-full bg-gray-50 flex justify-center py-4 rounded-lg" />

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