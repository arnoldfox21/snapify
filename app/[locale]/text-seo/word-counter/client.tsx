"use client";

import { useState, useEffect } from "react";
import { FileText, Clock, Hash, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";

interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  readingTime: number;
  speakingTime: number;
}

export default function WordCounterPage() {
  const [text, setText] = useState("");
  const [stats, setStats] = useState<TextStats>({
    characters: 0,
    charactersNoSpaces: 0,
    words: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: 0,
    speakingTime: 0,
  });
  const { downloadFile, isDownloading } = useFileDownloader();

  useEffect(() => {
    const calculateStats = () => {
      if (!text.trim()) {
        setStats({
          characters: 0,
          charactersNoSpaces: 0,
          words: 0,
          sentences: 0,
          paragraphs: 0,
          readingTime: 0,
          speakingTime: 0,
        });
        return;
      }

      const characters = text.length;
      const charactersNoSpaces = text.replace(/\s/g, "").length;
      const words = text.trim().split(/\s+/).filter(word => word.length > 0).length;
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
      const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0).length;

      // Average reading speed: 200 words per minute
      // Average speaking speed: 150 words per minute
      const readingTime = Math.ceil(words / 200);
      const speakingTime = Math.ceil(words / 150);

      setStats({
        characters,
        charactersNoSpaces,
        words,
        sentences,
        paragraphs,
        readingTime,
        speakingTime,
      });
    };

    calculateStats();
  }, [text]);

  const handleCopyStats = () => {
    const statsText = `Word Count Analysis:
Characters: ${stats.characters}
Characters (no spaces): ${stats.charactersNoSpaces}
Words: ${stats.words}
Sentences: ${stats.sentences}
Paragraphs: ${stats.paragraphs}
Reading time: ${stats.readingTime} min
Speaking time: ${stats.speakingTime} min`;

    navigator.clipboard.writeText(statsText);
  };

  const handleExport = async () => {
    const exportData = {
      text: text,
      stats: stats,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    await downloadFile(url, "word-count-analysis.json");
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout
      title="Word Counter"
      description="Analyze your text with comprehensive statistics including word count, character count, reading time, and more."
      icon={FileText}
      backHref="/text-seo"
      backLabel="Back to Text & SEO Tools"

    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Text Input
            </CardTitle>
            <CardDescription>
              Type or paste your text below to get real-time statistics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Start typing or paste your text here to see real-time statistics..."
              className="min-h-[300px] resize-none"
            />
            <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
              <span>{text.length} characters typed</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setText("")}
              >
                Clear Text
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-card rounded-lg border">
                  <span className="font-medium">Characters</span>
                  <span className="text-lg font-bold text-blue-600">{stats.characters}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-card rounded-lg border">
                  <span className="font-medium">Characters (no spaces)</span>
                  <span className="text-lg font-bold text-blue-600">{stats.charactersNoSpaces}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-card rounded-lg border">
                  <span className="font-medium">Words</span>
                  <span className="text-lg font-bold text-green-600">{stats.words}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-card rounded-lg border">
                  <span className="font-medium">Sentences</span>
                  <span className="text-lg font-bold text-purple-600">{stats.sentences}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-card rounded-lg border">
                  <span className="font-medium">Paragraphs</span>
                  <span className="text-lg font-bold text-orange-600">{stats.paragraphs}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Time Estimates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium">Reading Time</div>
                      <div className="text-sm text-muted-foreground">~200 words/min</div>
                    </div>
                    <span className="text-lg font-bold text-blue-600">{stats.readingTime} min</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <div className="font-medium">Speaking Time</div>
                      <div className="text-sm text-muted-foreground">~150 words/min</div>
                    </div>
                    <span className="text-lg font-bold text-green-600">{stats.speakingTime} min</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reading Levels</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Elementary</span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        {stats.words <= 100 ? "✓" : "○"}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">High School</span>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {stats.words <= 500 ? "✓" : "○"}
                      </span>
                    </div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">College</span>
                      <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                        {stats.words <= 1000 ? "✓" : "○"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleCopyStats}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Stats
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleExport}
                    disabled={!text || isDownloading}
                  >
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? "Downloading..." : "Export Analysis"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Real-time Word Counting",
              "Character Analysis",
              "Reading Time Estimation",
              "Speaking Time Calculation",
              "Readability Scores",
              "Export Detailed Stats"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}