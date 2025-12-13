"use client";

import { useState } from "react";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { ArrowLeft, Code, Copy, Download, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function JsonFormatterPage() {
  const [inputJson, setInputJson] = useState("");
  const [outputJson, setOutputJson] = useState("");
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const handleProcess = (type: 'format' | 'minify') => {
    try {
      if (!inputJson.trim()) return;

      const parsed = JSON.parse(inputJson);
      let result = '';

      if (type === 'format') {
        result = JSON.stringify(parsed, null, 2);
      } else {
        result = JSON.stringify(parsed);
      }

      setOutputJson(result);
      setIsValid(true);
      setError("");
    } catch (e) {
      setIsValid(false);
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutputJson("");
    }
  };

  const formatJson = () => handleProcess('format');
  const minifyJson = () => handleProcess('minify');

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
    <ToolLayout
      title="JSON Formatter"
      description="Format, validate, and minify JSON data with syntax highlighting and error detection."
      icon={Code}
      iconBgColor="bg-blue-100 dark:bg-blue-900/20"
      iconColor="text-blue-600 dark:text-blue-400"
      backHref="/developer"
      backLabel="Back to Developer Tools"

    >
      <div className="space-y-8">
        <Card className="h-full">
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
              className="min-h-[300px] resize-none font-mono text-sm"
            />
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" onClick={loadSample}>
                Load Sample
              </Button>
              <Button variant="outline" onClick={handleClear}>
                Clear
              </Button>
              <div className="flex-1" />
              <Button variant="outline" onClick={minifyJson} disabled={!inputJson}>
                Minify JSON
              </Button>
              <Button onClick={formatJson} disabled={!inputJson}>
                Format JSON
              </Button>
            </div>

            {isValid !== null && (
              <div className={`flex items-center gap-2 p-3 rounded-lg ${isValid ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300' : 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300'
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
              <div className="bg-red-50 border border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300 p-3 rounded-lg">
                <p className="text-sm">{error}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="h-full">
          <CardHeader>
            <CardTitle>Formatted Output</CardTitle>
          </CardHeader>
          <CardContent>
            {outputJson ? (
              <div className="space-y-4">
                <Textarea
                  value={outputJson}
                  readOnly
                  className="min-h-[300px] resize-none font-mono text-sm bg-muted"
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
              <div className="min-h-[300px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                <p>Formatted JSON will appear here</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Syntax Validation",
              "Pretty Printing",
              "Minification",
              "Error Detection",
              "File Size Stats",
              "Copy & Download"
            ]}
          />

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
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Ctrl+Enter</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Clear</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Ctrl+K</kbd>
                </div>
                <div className="flex justify-between">
                  <span>Copy</span>
                  <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-xs">Ctrl+C</kbd>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}