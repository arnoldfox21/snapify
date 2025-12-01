"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, FileText, Download, Loader2, Copy, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ExtractTextPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [isExtracted, setIsExtracted] = useState(false);
  const [outputFormat, setOutputFormat] = useState("text");

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setExtractedText("");
      setIsExtracted(false);
    }
  };

  const handleExtract = async () => {
    if (!selectedFile) return;

    setIsExtracting(true);
    // Simulate text extraction process
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Simulate extracted text
    const sampleText = `This is sample extracted text from the PDF document.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.

Key Information:
- Document Title: Sample Document
- Author: John Doe
- Created: January 1, 2024
- Pages: 5

Chapter 1: Introduction
This chapter provides an overview of the main concepts and establishes the foundation for the topics discussed throughout this document.

Important Points:
• First major point about the topic
• Second major point with additional details
• Third point supporting the previous statements

Conclusion:
The document concludes with a summary of the key findings and recommendations for further research.`;

    setExtractedText(sampleText);
    setIsExtracting(false);
    setIsExtracted(true);
  };

  const handleDownload = () => {
    let content = extractedText;
    let filename = "extracted-text";
    let mimeType = "text/plain";

    if (outputFormat === "txt") {
      filename += ".txt";
    } else if (outputFormat === "doc") {
      content = `<html><body><pre>${extractedText}</pre></body></html>`;
      filename += ".doc";
      mimeType = "application/msword";
    } else if (outputFormat === "json") {
      content = JSON.stringify({
        filename: selectedFile?.name,
        extractedText: extractedText,
        timestamp: new Date().toISOString()
      }, null, 2);
      filename += ".json";
      mimeType = "application/json";
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(extractedText);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setExtractedText("");
    setIsExtracted(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/file-tools" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to File Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Extract Text from PDF</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Extract text content from PDF documents with OCR support for scanned files.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Upload PDF File
              </CardTitle>
              <CardDescription>
                Select a PDF file to extract text content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!selectedFile ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-lg font-medium text-gray-900 mb-2">
                    Drop your PDF file here or click to browse
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Maximum file size: 50MB
                  </p>
                  <Input
                    type="file"
                    accept=".pdf"
                    onChange={handleFileSelect}
                    className="max-w-xs mx-auto"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-blue-600" />
                        <div>
                          <p className="font-medium text-gray-900">{selectedFile.name}</p>
                          <p className="text-sm text-gray-500">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button variant="outline" onClick={handleReset}>
                        Remove
                      </Button>
                    </div>
                  </div>

                  {!isExtracted ? (
                    <div className="flex justify-center">
                      <Button
                        size="lg"
                        onClick={handleExtract}
                        disabled={isExtracting}
                        className="min-w-[200px]"
                      >
                        {isExtracting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Extracting Text...
                          </>
                        ) : (
                          "Extract Text"
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-green-800 font-medium">✓ Text Extraction Complete!</p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                          Output Format
                        </label>
                        <Select value={outputFormat} onValueChange={setOutputFormat}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="text">Plain Text (.txt)</SelectItem>
                            <SelectItem value="doc">Word Document (.doc)</SelectItem>
                            <SelectItem value="json">JSON Format (.json)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex gap-4 justify-center">
                        <Button size="lg" onClick={handleDownload} className="min-w-[150px]">
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                        <Button size="lg" variant="outline" onClick={handleCopy} className="min-w-[150px]">
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Text
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {isExtracted && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Extracted Text Preview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={extractedText}
                  readOnly
                  className="min-h-[300px] resize-none"
                  placeholder="Extracted text will appear here..."
                />
                <div className="mt-4 text-sm text-gray-600 text-center">
                  {extractedText.length} characters extracted
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">OCR for scanned PDFs</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Preserve formatting</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Multiple output formats</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Quick processing</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Output Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="font-medium text-sm">Plain Text (.txt)</div>
                  <div className="text-xs text-gray-500">Simple text format</div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="font-medium text-sm">Word Document (.doc)</div>
                  <div className="text-xs text-gray-500">Formatted document</div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="font-medium text-sm">JSON Format (.json)</div>
                  <div className="text-xs text-gray-500">Structured data format</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Your files are processed locally in your browser. We never store or have access to your documents.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}