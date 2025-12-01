"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, FileText, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function PdfToWordPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [isConverted, setIsConverted] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setIsConverted(false);
    }
  };

  const handleConvert = async () => {
    if (!selectedFile) return;

    setIsConverting(true);
    // Simulate conversion process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsConverting(false);
    setIsConverted(true);
  };

  const handleDownload = () => {
    // Simulate download
    const link = document.createElement("a");
    link.href = "#";
    link.download = "converted.docx";
    link.click();
  };

  const handleReset = () => {
    setSelectedFile(null);
    setIsConverted(false);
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
        <h1 className="text-4xl font-bold text-gray-900 mb-4">PDF to Word Converter</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Convert your PDF documents to editable Word format while preserving formatting and layout.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Upload PDF File
              </CardTitle>
              <CardDescription>
                Select a PDF file to convert to Word format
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

                  {!isConverted ? (
                    <div className="flex justify-center">
                      <Button
                        size="lg"
                        onClick={handleConvert}
                        disabled={isConverting}
                        className="min-w-[200px]"
                      >
                        {isConverting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Converting...
                          </>
                        ) : (
                          "Convert to Word"
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-green-800 font-medium">✓ Conversion Complete!</p>
                      </div>
                      <Button size="lg" onClick={handleDownload} className="min-w-[200px]">
                        <Download className="mr-2 h-4 w-4" />
                        Download Word File
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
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
                  <span className="text-sm">Preserve original formatting</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Maintain text layout</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Extract images and tables</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Support for scanned PDFs</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Fast processing</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Supported Formats</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="font-medium">Input:</span>
                  <span className="text-sm text-gray-600">PDF</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">Output:</span>
                  <span className="text-sm text-gray-600">DOCX</span>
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