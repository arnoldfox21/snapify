"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Key, Copy, RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";


import { useFileDownloader } from "@/hooks/use-file-downloader";
import { Base64 } from 'js-base64';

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
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/developer" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Developer Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Base64 Converter</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Encode and decode Base64 strings correctly (UTF-8 support). Preview images, video, and audio directly from Base64 inputs.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Converter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Input (Text or Base64)
              </label>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter text to encode or Base64 to decode..."
                className="min-h-[200px] max-h-[400px] resize-none font-mono text-sm"
              />
            </div>

            <div className="flex gap-4 justify-center">
              <Button onClick={encodeBase64} disabled={!inputText}>
                Encode to Base64
              </Button>
              <Button onClick={decodeBase64} disabled={!inputText}>
                Decode from Base64
              </Button>
              <Button variant="outline" onClick={handleSwap} disabled={!outputText}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Swap
              </Button>
              <Button variant="outline" onClick={handleClear} disabled={!inputText && !outputText}>
                Clear
              </Button>
            </div>

            {detectedMimeType && (
                <div className="mb-4 p-4 border rounded bg-gray-50 flex flex-col items-center">
                    <p className="text-sm font-medium mb-2 text-gray-700">Media Preview ({detectedMimeType})</p>
                    
                    {/* Source can be input or output depending on flow */}
                    {detectedMimeType.startsWith('image/') && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img 
                            src={outputText.startsWith('data:') ? outputText : inputText} 
                            alt="Preview" 
                            className="max-w-full h-auto max-h-[400px] object-contain" 
                        />
                    )}
                    {detectedMimeType.startsWith('video/') && (
                         <video 
                            src={outputText.startsWith('data:') ? outputText : inputText} 
                            controls 
                            className="max-w-full h-auto max-h-[400px]" 
                        />
                    )}
                    {detectedMimeType.startsWith('audio/') && (
                         <audio 
                            src={outputText.startsWith('data:') ? outputText : inputText} 
                            controls 
                            className="w-full" 
                        />
                    )}
                     {!detectedMimeType.startsWith('image/') && !detectedMimeType.startsWith('video/') && !detectedMimeType.startsWith('audio/') && (
                         <div className="text-sm text-gray-500 italic">
                            Preview not available for {detectedMimeType}. Please download the file.
                         </div>
                     )}
                </div>
            )}

            {outputText && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Output
                  </label>
                  <div className="flex gap-2">
                     <Button variant="outline" size="sm" onClick={handleDownload} disabled={isDownloading}>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                     <Button variant="outline" size="sm" onClick={handleCopy}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                  </div>
                </div>
                
                <Textarea
                    value={outputText}
                    readOnly
                    placeholder="Result will appear here..."
                    className="min-h-[200px] max-h-[400px] resize-none font-mono text-sm bg-muted"
                  />
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
}