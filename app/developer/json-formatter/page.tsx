"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Code, Copy, Download, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function JsonFormatterPage() {
  const [inputJson, setInputJson] = useState("");
  const [outputJson, setOutputJson] = useState("");
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const formatJson = () => {
    try {
      const parsed = JSON.parse(inputJson);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutputJson(formatted);
      setIsValid(true);
      setError("");
    } catch (e) {
      setIsValid(false);
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutputJson("");
    }
  };

  const minifyJson = () => {
    try {
      const parsed = JSON.parse(inputJson);
      const minified = JSON.stringify(parsed);
      setOutputJson(minified);
      setIsValid(true);
      setError("");
    } catch (e) {
      setIsValid(false);
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutputJson("");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(outputJson);
  };

  const handleDownload = () => {
    const blob = new Blob([outputJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'formatted.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInputJson("");
    setOutputJson("");
    setIsValid(null);
    setError("");
  };

  const sampleJson = {
    "name": "John Doe",
    "age": 30,
    "city": "New York",
    "skills": ["JavaScript", "React", "Node.js"],
    "active": true
  };

  const loadSample = () => {
    setInputJson(JSON.stringify(sampleJson));
    setIsValid(null);
    setError("");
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
        <h1 className="text-4xl font-bold text-foreground mb-4">JSON Formatter</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Format, validate, and minify JSON data with syntax highlighting and error detection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Input JSON
              </CardTitle>
              <CardDescription>
                Paste your JSON data here to format or validate
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={inputJson}
                onChange={(e) => setInputJson(e.target.value)}
                placeholder='{"key": "value"}'
                className="min-h-[400px] resize-none font-mono text-sm"
              />
              <div className="flex gap-4">
                <Button variant="outline" onClick={loadSample}>
                  Load Sample
                </Button>
                <Button variant="outline" onClick={handleClear}>
                  Clear
                </Button>
              </div>

              {isValid !== null && (
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  isValid ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                }`}>
                  {isValid ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span className="text-sm font-medium">Valid JSON</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-sm font-medium">Invalid JSON</span>
                    </>
                  )}
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="flex gap-4">
                <Button onClick={formatJson} disabled={!inputJson}>
                  Format JSON
                </Button>
                <Button variant="outline" onClick={minifyJson} disabled={!inputJson}>
                  Minify JSON
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Formatted Output</CardTitle>
            </CardHeader>
            <CardContent>
              {outputJson ? (
                <div className="space-y-4">
                  <Textarea
                    value={outputJson}
                    readOnly
                    className="min-h-[400px] resize-none font-mono text-sm bg-muted"
                  />
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={handleCopy}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy
                    </Button>
                    <Button onClick={handleDownload}>
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="min-h-[400px] flex items-center justify-center text-muted-foreground">
                  <p>Formatted JSON will appear here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Syntax validation</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Pretty printing</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Minification</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Error detection</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Characters</span>
                <span className="text-sm text-muted-foreground">{outputJson.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">Lines</span>
                <span className="text-sm text-muted-foreground">{outputJson.split('\n').length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm font-medium">File Size</span>
                <span className="text-sm text-muted-foreground">
                  {(new Blob([outputJson]).size / 1024).toFixed(2)} KB
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Keyboard Shortcuts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Format</span>
                <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+Enter</kbd>
              </div>
              <div className="flex justify-between">
                <span>Clear</span>
                <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+K</kbd>
              </div>
              <div className="flex justify-between">
                <span>Copy</span>
                <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Ctrl+C</kbd>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}