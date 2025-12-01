"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Key, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function Base64Page() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");

  const encodeBase64 = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(inputText)));
      setOutputText(encoded);
    } catch (error) {
      setOutputText("Error: Unable to encode text");
    }
  };

  const decodeBase64 = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(inputText)));
      setOutputText(decoded);
    } catch (error) {
      setOutputText("Error: Invalid Base64 string");
    }
  };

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

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/developer" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Developer Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Base64 Encode/Decode</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Encode and decode text using Base64 encoding.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              Base64 Converter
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
                placeholder="Enter text to encode or Base64 to decode..."
                className="min-h-[200px] resize-none"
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
            </div>

            {outputText && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Output
                  </label>
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </Button>
                </div>
                <Textarea
                  value={outputText}
                  readOnly
                  className="min-h-[200px] resize-none bg-gray-50"
                />
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={handleClear}>
                Clear All
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}