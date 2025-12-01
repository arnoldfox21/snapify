"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, File, Download, Loader2, Gauge } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACCEPT_ATTRIBUTES } from "@/lib/constants";
import { usePdfCompression } from "@/hooks/file-tools/use-pdf-compression";
import { useFileSaver } from "@/hooks/file-tools/use-file-saver";

export default function CompressPdfPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [compressionLevel, setCompressionLevel] = useState("medium");

  const compressMutation = usePdfCompression();
  const { saveFile } = useFileSaver();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setSelectedFile(file);
      compressMutation.reset();
    }
  };

  const handleCompress = () => {
    if (!selectedFile) return;

    compressMutation.mutate({ file: selectedFile, quality: compressionLevel });
  };

  const handleDownload = () => {
    if (!compressMutation.data) {
      return;
    }

    try {
      // Use the blob data directly from compression result
      saveFile(compressMutation.data.data, {
        filename: compressMutation.data.filename,
        contentType: 'application/pdf'
      });
    } catch (error) {
      console.error('❌ Download error:', error);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    compressMutation.reset();
  };

  const compressionLevels = [
    { value: "low", label: "Low Compression", size: "80% of original", color: "text-green-600" },
    { value: "medium", label: "Medium Compression", size: "50% of original", color: "text-yellow-600" },
    { value: "high", label: "High Compression", size: "30% of original", color: "text-red-600" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/file-tools" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to File Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">PDF Compressor</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Reduce PDF file size without compromising quality. Choose compression levels to balance size and clarity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <File className="h-5 w-5" />
                Upload PDF File
              </CardTitle>
              <CardDescription>
                Select a PDF file to compress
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
                    Maximum file size: 20MB
                  </p>
                  <Input
                    type="file"
                    accept={ACCEPT_ATTRIBUTES.pdf}
                    onChange={handleFileSelect}
                    className="max-w-xs mx-auto"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <File className="h-8 w-8 text-blue-600" />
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

                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Compression Level
                    </label>
                    <Select value={compressionLevel} onValueChange={setCompressionLevel}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {compressionLevels.map((level) => (
                          <SelectItem key={level.value} value={level.value}>
                            <div>
                              <div className="font-medium">{level.label}</div>
                              <div className={`text-sm ${level.color}`}>{level.size}</div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {!compressMutation.data ? (
                    <div className="flex justify-center">
                      <Button
                        size="lg"
                        onClick={handleCompress}
                        disabled={compressMutation.isPending}
                        className="min-w-[200px]"
                      >
                        {compressMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Compressing...
                          </>
                        ) : (
                          <>
                            <Gauge className="mr-2 h-4 w-4" />
                            Compress PDF
                          </>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-green-800 font-medium">
                          ✓ Compression Complete!
                        </p>
                        {compressMutation.data && (
                          <div className="text-sm text-green-700 mt-2">
                            <p>Original size: {(compressMutation.data.originalSize / 1024 / 1024).toFixed(2)} MB</p>
                            <p>Compressed size: {(compressMutation.data.compressedSize / 1024 / 1024).toFixed(2)} MB</p>
                            <p className="font-semibold">
                              Size reduction: {compressMutation.data.compressionRatio}%
                            </p>
                          </div>
                        )}
                      </div>
                      <Button size="lg" onClick={handleDownload} className="min-w-[200px]">
                        <Download className="mr-2 h-4 w-4" />
                        Download Compressed PDF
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
              <CardTitle>Compression Options</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Preserve image quality</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Remove unused objects</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Optimize embedded fonts</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Compress metadata</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compression Levels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {compressionLevels.map((level) => (
                  <div key={level.value} className={`p-3 rounded-lg border ${level.value === compressionLevel ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                    <div className="font-medium text-sm">{level.label}</div>
                    <div className={`text-xs ${level.color}`}>{level.size}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Privacy & Security</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">
                Your files are compressed locally in your browser. We never store or have access to your documents.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}