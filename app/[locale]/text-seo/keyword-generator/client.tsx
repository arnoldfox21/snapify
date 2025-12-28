"use client";

import { useState } from "react";
import { Hash, Search, Copy, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { toast } from "sonner";
import { useGenerateKeywords } from "@/hooks/use-seo";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";
import { useConfig } from "@/components/providers/config-provider";
import { TURNSFILE_API_KEY } from "@/lib/constants";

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
  const [turnstileKey, setTurnstileKey] = useState(0);

  const { config } = useConfig();
  const enableTurnstile = config.features?.enable_turnstile !== false;

  const handleGenerate = () => {
    if (!seedKeyword.trim()) return;

    setGeneratedKeywords([]);

    generateKeywords(
      { seedKeyword, token: enableTurnstile ? token : "" },
      {
        onSuccess: (data) => {
          setGeneratedKeywords(data.keywords);
          setToken("");
          setTurnstileKey(prev => prev + 1);
        },
        onError: () => {
          setToken("");
          setTurnstileKey(prev => prev + 1);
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

  const getDisabledState = () => {
    if (!seedKeyword.trim() || isGenerating) return true;
    if (enableTurnstile && !token && TURNSFILE_API_KEY) return true;
    return false;
  };

  return (
    <ToolLayout
      title="Keyword Generator"
      description="Generate relevant, high-traffic keywords for your content and SEO strategy using advanced AI algorithms."
      icon={Search}
      backHref="/text-seo"
      backLabel="Back to Text & SEO Tools"

    >
      <div className="space-y-8">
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

            <TurnstileWidget key={turnstileKey} onVerify={setToken} />

            <Button onClick={handleGenerate} disabled={getDisabledState()}>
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

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "AI-Powered Suggestions",
              "SEO Optimized Results",
              "Real-time Generation",
              "Copy & Download Support",
              "Competitor Analysis",
              "Long-tail Keywords"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}