"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Shield, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import crypto from 'crypto-js';

interface HashResult {
  algorithm: string;
  hash: string;
}

export default function HashGeneratorPage() {
  const [inputText, setInputText] = useState("");
  const [hashes, setHashes] = useState<HashResult[]>([]);
  const [selectedAlgo, setSelectedAlgo] = useState("md5");

  const generateHashes = () => {
    if (!inputText) return;

    const results: HashResult[] = [
      { algorithm: 'MD5', hash: crypto.MD5(inputText).toString() },
      { algorithm: 'SHA1', hash: crypto.SHA1(inputText).toString() },
      { algorithm: 'SHA256', hash: crypto.SHA256(inputText).toString() },
      { algorithm: 'SHA512', hash: crypto.SHA512(inputText).toString() },
    ];

    setHashes(results);
  };

  const copyHash = (hash: string) => {
    navigator.clipboard.writeText(hash);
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Hash Generator</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Generate MD5, SHA256, and other hash values from text.
        </p>
      </div>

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
    </div>
  );
}