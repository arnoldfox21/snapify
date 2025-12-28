"use client";

import { useState } from "react";
import { Shield, Copy, Hash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";

interface HashResult {
  algorithm: string;
  hash: string;
}

import CryptoJS from "crypto-js";

export default function HashGeneratorPage() {
  const [inputText, setInputText] = useState("");
  const [hashes, setHashes] = useState<HashResult[]>([]);

  const generateHashes = () => {
    if (!inputText) return;

    try {
      const results: HashResult[] = [
        { algorithm: 'MD5', hash: CryptoJS.MD5(inputText).toString() },
        { algorithm: 'SHA1', hash: CryptoJS.SHA1(inputText).toString() },
        { algorithm: 'SHA256', hash: CryptoJS.SHA256(inputText).toString() },
        { algorithm: 'SHA512', hash: CryptoJS.SHA512(inputText).toString() },
      ];
      setHashes(results);
    } catch (error) {
      console.error('Failed to generate hashes', error);
    }
  };

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
  };

  return (
    <ToolLayout
      title="Hash Generator"
      description="Generate MD5, SHA1, SHA256, and SHA512 hashes from your text instantly and securely. Perfect for verification and security."
      icon={Hash}
      backHref="/developer"
      backLabel="Back to Developer Tools"

    >
      <div className="space-y-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Hash Generator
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
                  placeholder="Enter text to generate hash..."
                  className="min-h-[150px] resize-none"
                />
              </div>

              <Button onClick={generateHashes} disabled={!inputText}>
                Generate Hashes
              </Button>

              {hashes.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Generated Hashes</h3>
                  {hashes.map((hashResult) => (
                    <div key={hashResult.algorithm} className="p-4 border rounded-lg bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{hashResult.algorithm}</span>
                        <Button variant="ghost" size="sm" onClick={() => copyHash(hashResult.hash)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                      <code className="text-sm font-mono break-all text-gray-700">
                        {hashResult.hash}
                      </code>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Multiple Algorithms (MD5, SHA1, SHA256, SHA512)",
              "Secure Client-side Processing",
              "Instant Hash Generation",
              "One-click Copy functionality",
              "No Server Uploads Required",
              "Privacy Focused"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}