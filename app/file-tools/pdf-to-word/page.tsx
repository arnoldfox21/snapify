"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, FileText, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { pdfApi, formatFileSize } from "@/lib/api";

export default function PdfToWordPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [operationId, setOperationId] = useState<string | null>(null);
  const [pdfPreview, setPdfPreview] = useState<string | null>(null);
  const [convertedFile, setConvertedFile] = useState<{
    filename: string;
    downloadUrl: string;
    size: number;
  } | null>(null);

  const handleConvert = async (file: File) => {
    setError(null);
    setOperationId(null);

    try {
      // Show loading state without progress tracking
      setOperationId('loading');

      // Direct conversion - no operation ID tracking needed
      const result = await pdfApi.convertToWord(file);

      if (result.success && result.blob) {
        // Create blob URL for download
        const downloadUrl = URL.createObjectURL(result.blob);

        setConvertedFile({
          filename: result.filename,
          downloadUrl: downloadUrl,
          size: result.size
        });
        setOperationId('completed'); // Show completed state
      } else {
        throw new Error('Conversion failed');
      }
    } catch (err) {
      setOperationId(null); // Clear loading state
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred during conversion');
      }
    }
  };

  const handleDownload = () => {
    if (convertedFile && convertedFile.downloadUrl) {
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = convertedFile.downloadUrl;
      link.download = convertedFile.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      setError(null);
      setOperationId(null);
      setPdfPreview(null);
      setConvertedFile(null);

      // Create PDF preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPdfPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  
  const handleReset = () => {
    setSelectedFile(null);
    setError(null);
    setOperationId(null);
  };

  
  // Arrow functions for conditional rendering
  const getButtonContent = () => {
    if (operationId === 'loading') {
      return (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Converting...
        </>
      );
    }
    if (operationId === 'completed') {
      return (
        <>
          <FileText className="mr-2 h-4 w-4" />
          Upload to API
        </>
      );
    }
    return "Convert to Word";
  };

  const renderFileUploadArea = () => {
    if (!selectedFile) {
      return (
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
          <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">
            Drop your PDF file here or click to browse
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Maximum file size: 20MB
          </p>
          <Input
            type="file"
            accept=".pdf"
            onChange={handleFileSelect}
            className="max-w-xs mx-auto"
          />
        </div>
      );
    }

    // Show file preview and actions when file is selected
    return (
      <div className="space-y-4">
        {/* PDF Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-600" />
              PDF Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            {pdfPreview ? (
              <div className="border rounded-lg overflow-hidden">
                <iframe
                  src={pdfPreview}
                  className="w-full h-96"
                  title="PDF Preview"
                />
              </div>
            ) : (
              <div className="border rounded-lg p-8 text-center">
                <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-500">PDF preview loading...</p>
              </div>
            )}
            <div className="mt-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-foreground">{selectedFile.name}</p>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(selectedFile.size)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleReset}>
                  Remove
                </Button>
                <Button
                  size="lg"
                  onClick={() => handleConvert(selectedFile)}
                  disabled={!!operationId}
                  className="min-w-[200px]"
                >
                  {getButtonContent()}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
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
        <h1 className="text-4xl font-bold text-foreground mb-4">PDF to Word Converter</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Convert your PDF documents to editable Word format while preserving formatting and layout.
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
                Select a PDF file to convert to Word format
              </CardDescription>
            </CardHeader>
            <CardContent>
              {renderFileUploadArea()}
            </CardContent>
          </Card>

          
          {/* Simple Loading Indicator */}
          {operationId === 'loading' && (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                  <span className="text-sm text-foreground">Converting PDF to Word...</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Converted File Display */}
          {convertedFile && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-600" />
                  Conversion Complete
                </CardTitle>
                <CardDescription>
                  Your PDF has been successfully converted to Word format
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                        <FileText className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{convertedFile.filename}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatFileSize(convertedFile.size)}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleReset}>
                        Start Over
                      </Button>
                      <Button onClick={handleDownload}>
                        Download DOCX
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error Display */}
          {error && (
            <Card>
              <CardContent className="p-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 font-medium">❌ Error</p>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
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