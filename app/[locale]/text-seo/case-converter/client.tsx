"use client";

import { useState } from "react";
import { CaseSensitive, Copy, Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const caseTypes = [
  { value: "uppercase", label: "UPPERCASE", description: "Convert all text to uppercase" },
  { value: "lowercase", label: "lowercase", description: "Convert all text to lowercase" },
  { value: "title", label: "Title Case", description: "Capitalize First Letter Of Each Word" },
  { value: "sentence", label: "Sentence case", description: "Capitalize first letter of sentences" },
  { value: "camel", label: "camelCase", description: "firstWordLowercase, subsequentWordsCapitalized" },
  { value: "pascal", label: "PascalCase", description: "AllWordsCapitalizedWithNoSpaces" },
  { value: "snake", label: "snake_case", description: "all_lowercase_with_underscores" },
  { value: "kebab", label: "kebab-case", description: "all-lowercase-with-hyphens" }
];

import { useFileDownloader } from "@/hooks/use-file-downloader";

export default function CaseConverterPage() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [selectedCase, setSelectedCase] = useState("uppercase");
  const { downloadFile, isDownloading } = useFileDownloader();

  const convertCase = (text: string, caseType: string): string => {
    switch (caseType) {
      case "uppercase":
        return text.toUpperCase();
      case "lowercase":
        return text.toLowerCase();
      case "title":
        return text.replace(/\w\S*/g, (txt) =>
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
      case "sentence":
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
      case "camel":
        return text
          .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
            index === 0 ? word.toLowerCase() : word.toUpperCase()
          )
          .replace(/\s+/g, '');
      case "pascal":
        return text
          .replace(/(?:^\w|[A-Z]|\b\w)/g, (word) => word.toUpperCase())
          .replace(/\s+/g, '');
      case "snake":
        return text.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '_');
      case "kebab":
        return text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '-');
      default:
        return text;
    }
  };

  const handleConvert = () => {
    const converted = convertCase(inputText, selectedCase);
    setOutputText(converted);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputText);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = async () => {
    const blob = new Blob([outputText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, `converted-text-${selectedCase}.txt`);
    URL.revokeObjectURL(url);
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
    <ToolLayout
      title="Case Converter"
      description="Convert text between different case formats including uppercase, lowercase, title case, and programming conventions."
      icon={CaseSensitive}
      backHref="/text-seo"
      backLabel="Back to Text & SEO Tools"

    >
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CaseSensitive className="h-5 w-5" />
              Text Converter
            </CardTitle>
            <CardDescription>
              Enter your text and select a case format to convert
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Input Text
              </label>
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Enter your text here to convert case..."
                className="min-h-[200px] resize-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                Case Format
              </label>
              <Select value={selectedCase} onValueChange={setSelectedCase}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {caseTypes.map((caseType) => (
                    <SelectItem key={caseType.value} value={caseType.value}>
                      <div className="py-2">
                        <div className="font-medium">{caseType.label}</div>
                        <div className="text-xs text-gray-500">{caseType.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-4 justify-center">
              <Button variant="outline" onClick={handleClear}>
                Clear All
              </Button>
              <Button
                size="lg"
                onClick={handleConvert}
                disabled={!inputText}
                className="min-w-[200px]"
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Convert Case
              </Button>
            </div>

            {outputText && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700">
                    Converted Text
                  </label>
                  <Button variant="ghost" size="sm" onClick={handleSwap}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Swap
                  </Button>
                </div>
                <Textarea
                  value={outputText}
                  readOnly
                  className="min-h-[200px] resize-none bg-gray-50"
                />
                <div className="mt-4 flex gap-4 justify-center">
                  <Button variant="outline" onClick={handleCopy}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Result
                  </Button>
                  <Button onClick={handleDownload} disabled={isDownloading}>
                    <Download className="mr-2 h-4 w-4" />
                    {isDownloading ? "Downloading..." : "Download"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "8 Case Formats Supported",
              "Programming Case Conversion",
              "Instant Live Preview",
              "Swap Input/Output",
              "Copy & Download Result",
              "Preserves Special Characters"
            ]}
          />

          <Card>
            <CardHeader>
              <CardTitle>Available Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {caseTypes.slice(0, 4).map((caseType) => (
                  <div key={caseType.value} className={`p-3 rounded-lg border ${caseType.value === selectedCase ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                    <div className="font-medium text-sm">{caseType.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{caseType.description}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Programming Cases</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {caseTypes.slice(4).map((caseType) => (
                  <div key={caseType.value} className={`p-3 rounded-lg border ${caseType.value === selectedCase ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                    <div className="font-medium text-sm font-mono">{caseType.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{caseType.description}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Example</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="p-2 bg-gray-50 rounded font-mono text-xs">
                  &quot;Hello World Example Text&quot;
                </div>
                {selectedCase && (
                  <div className="p-2 bg-blue-50 rounded font-mono text-xs text-blue-800">
                    {convertCase("Hello World Example Text", selectedCase)}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}