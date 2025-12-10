"use client";

import { useState, useMemo } from "react";
import { Key, Copy, RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { Base64 } from 'js-base64';
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";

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