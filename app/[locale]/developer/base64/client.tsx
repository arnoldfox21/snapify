"use client";

import { useState, useMemo } from "react";
import { Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

import { useFileDownloader } from "@/hooks/use-file-downloader";
import { Base64 } from 'js-base64';
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";

export default function Base64Page() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");

  const { downloadFile, isDownloading } = useFileDownloader();

  const detectedMimeType = useMemo(() => {
    // Check output first (for Encode flow)
    if (outputText.trim().startsWith('data:')) {
      const match = outputText.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
      return match ? match[1] : null;
    }
    // Check input (for Decode flow)
    if (inputText.trim().startsWith('data:')) {
      const match = inputText.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
      return match ? match[1] : null;
    }
    return null;
  }, [outputText, inputText]);

  const handleConvert = (action: 'encode' | 'decode') => {
    try {
      let result = '';
      if (action === 'encode') {
        result = Base64.encode(inputText);
      } else {
        // Remove whitespace and newlines
        let cleanInput = inputText.trim().replace(/[\n\r\s]/g, '');

        // Remove data: prefix if present
        if (cleanInput.startsWith('data:')) {
          const commaIndex = cleanInput.indexOf(',');
          if (commaIndex !== -1) {
            cleanInput = cleanInput.substring(commaIndex + 1);
          }
        }

        if (!Base64.isValid(cleanInput)) {
          throw new Error("Invalid Base64 string");
        }

        try {
          result = Base64.decode(cleanInput);
        } catch {
          // Fallback for binary data that might not be valid UTF-8 string
          // js-base64 tries to decode to string, if that fails we might have binary
          result = `[Binary Data detected]\n\nThis content contains binary data and might not be displayable as plain text.\n\nYou can Preview it above or Download it below.`;
        }
      }
      setOutputText(result);
    } catch {
      setOutputText(action === 'encode' ? "Error: Unable to encode text" : "Error: Invalid Base64 string");
    }
  };

  const encodeBase64 = () => handleConvert('encode');
  const decodeBase64 = () => handleConvert('decode');

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
    toast.success("Result copied to clipboard");
  };

  const handleSwap = () => {
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
  };

  const handleDownload = async () => {
    // If preview available, download that source
    if (detectedMimeType) {
      const source = outputText.startsWith('data:') ? outputText : inputText;
      if (source.startsWith('data:')) {
        const extMatch = detectedMimeType.split('/')[1];
        let extension = "txt";
        if (extMatch) extension = extMatch.split('+')[0];
        await downloadFile(source, `decoded_file.${extension}`);
        return;
      }
    }

    // Fallback text download
    if (!outputText) return; // Only download if there's output text
    const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, "decoded_text.txt");
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout
      title="Base64 Converter"
      description="Encode and decode Base64 strings safely in your browser. Supports text, images, and files with instant preview."
      icon={Key}
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <div className="space-y-8">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Converter</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 min-w-0">
                <label className="text-sm font-medium">Input</label>
                <textarea
                  className="w-full h-64 p-4 rounded-lg bg-background border border-border focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all font-mono text-sm resize-none whitespace-pre-wrap break-all"
                  placeholder="Type or paste content here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
                <div className="flex gap-2">
                  <span className="text-xs text-muted-foreground">{inputText.length} chars</span>
                </div>
              </div>

              <div className="space-y-2 min-w-0">
                <label className="text-sm font-medium">Output</label>
                <textarea
                  className="w-full h-64 p-4 rounded-lg bg-muted/50 border border-border font-mono text-sm resize-none whitespace-pre-wrap break-all"
                  placeholder="Result will appear here..."
                  value={outputText}
                  readOnly
                />
                <div className="flex gap-2 justify-between">
                  <span className="text-xs text-muted-foreground">{outputText.length} chars</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 items-center justify-center p-4 bg-muted/30 rounded-lg border border-border/50">
              <Button onClick={encodeBase64} className="bg-green-600 hover:bg-green-700 min-w-[100px]">
                Encode
              </Button>
              <Button onClick={decodeBase64} variant="secondary" className="min-w-[100px]">
                Decode
              </Button>
              <div className="w-px h-8 bg-border mx-2 hidden sm:block" />
              <Button onClick={handleSwap} variant="ghost" size="icon" title="Swap input/output">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                </svg>
              </Button>
              <Button onClick={handleClear} variant="ghost" size="icon" title="Clear all">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4"
                >
                  <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </Button>
              <div className="w-px h-8 bg-border mx-2 hidden sm:block" />
              <Button onClick={handleCopy} variant="outline" disabled={!outputText}>
                Copy Result
              </Button>
              <Button onClick={handleDownload} variant="outline" disabled={!outputText || isDownloading}>
                {isDownloading ? "Downloading..." : "Download"}
              </Button>
            </div>

            {detectedMimeType && (
              <div className="mt-6 p-4 rounded-lg border border-border/50 bg-background">
                <h3 className="text-sm font-medium mb-3">Preview ({detectedMimeType})</h3>
                <div className="flex justify-center p-4 bg-muted/20 rounded-md overflow-hidden">
                  {detectedMimeType.startsWith('image/') ? (
                    <img src={outputText.startsWith('data:') ? outputText : inputText} alt="Base64 Preview" className="max-w-full h-auto max-h-[400px] object-contain" />
                  ) : detectedMimeType.startsWith('audio/') ? (
                    <audio controls src={outputText.startsWith('data:') ? outputText : inputText} className="w-full" />
                  ) : detectedMimeType.startsWith('video/') ? (
                    <video controls src={outputText.startsWith('data:') ? outputText : inputText} className="max-w-full max-h-[400px]" />
                  ) : (
                    <div className="text-sm text-muted-foreground p-4 text-center">
                      Preview not available for this file type
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto space-y-8">
          <FeatureCard
            features={[
              "Secure Client-side Processing",
              "UTF-8 Encoding/Decoding Support",
              "Instant Base64 Verification",
              "Media Preview (Images, Audio, Video)",
              "One-click Copy & Download",
              "Handles Large Strings",
              "Format Detection"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}