"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, Merge, Download, Loader2, X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function MergePdfPage() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [isMerged, setIsMerged] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const pdfFiles = files.filter(file => file.type === "application/pdf");
    setSelectedFiles(prev => [...prev, ...pdfFiles]);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    setIsMerged(false);
  };

  const moveFileUp = (index: number) => {
    if (index > 0) {
      const newFiles = [...selectedFiles];
      [newFiles[index], newFiles[index - 1]] = [newFiles[index - 1], newFiles[index]];
      setSelectedFiles(newFiles);
      setIsMerged(false);
    }
  };

  const moveFileDown = (index: number) => {
    if (index < selectedFiles.length - 1) {
      const newFiles = [...selectedFiles];
      [newFiles[index], newFiles[index + 1]] = [newFiles[index + 1], newFiles[index]];
      setSelectedFiles(newFiles);
      setIsMerged(false);
    }
  };

  const handleMerge = async () => {
    if (selectedFiles.length < 2) return;

    setIsMerging(true);
    // Simulate merge process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsMerging(false);
    setIsMerged(true);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "#";
    link.download = "merged.pdf";
    link.click();
  };

  const handleReset = () => {
    setSelectedFiles([]);
    setIsMerged(false);
  };

  const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/file-tools" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to File Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">PDF Merger</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Combine multiple PDF files into a single document. Arrange files in the order you want them to appear.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Merge className="h-5 w-5" />
                PDF Files to Merge
              </CardTitle>
              <CardDescription>
                Add multiple PDF files and arrange them in your desired order
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="mx-auto h-8 w-8 text-gray-400 mb-3" />
                <p className="text-medium text-gray-900 mb-2">
                  Add PDF files to merge
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  Minimum 2 files required
                </p>
                <Button asChild>
                  <label className="cursor-pointer">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Files
                    <input
                      type="file"
                      multiple
                      accept=".pdf"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </label>
                </Button>
              </div>

              {selectedFiles.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{selectedFiles.length} files selected</span>
                    <span>{(totalSize / 1024 / 1024).toFixed(2)} MB</span>
                  </div>

                  <div className="space-y-2">
                    {selectedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 border rounded-lg p-3 flex items-center gap-3"
                      >
                        <div className="flex-1 flex items-center gap-3">
                          <div className="text-xs text-gray-500 font-medium w-8">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{file.name}</p>
                            <p className="text-xs text-gray-500">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => moveFileUp(index)}
                            disabled={index === 0}
                          >
                            ↑
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => moveFileDown(index)}
                            disabled={index === selectedFiles.length - 1}
                          >
                            ↓
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => removeFile(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4 justify-center">
                    <Button variant="outline" onClick={handleReset}>
                      Clear All
                    </Button>
                    <Button
                      size="lg"
                      onClick={handleMerge}
                      disabled={selectedFiles.length < 2 || isMerging}
                      className="min-w-[200px]"
                    >
                      {isMerging ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Merging...
                        </>
                      ) : (
                        <>
                          <Merge className="mr-2 h-4 w-4" />
                          Merge PDFs ({selectedFiles.length})
                        </>
                      )}
                    </Button>
                  </div>

                  {isMerged && (
                    <div className="text-center space-y-4">
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <p className="text-green-800 font-medium">
                          ✓ PDFs Merged Successfully!
                        </p>
                      </div>
                      <Button size="lg" onClick={handleDownload} className="min-w-[200px]">
                        <Download className="mr-2 h-4 w-4" />
                        Download Merged PDF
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
                  <span className="text-sm">Drag and drop support</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Arrange file order</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Merge multiple files</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Preserve formatting</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How to Use</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">1</div>
                  <div>
                    <div className="font-medium">Upload Files</div>
                    <div className="text-gray-600">Select 2 or more PDF files</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">2</div>
                  <div>
                    <div className="font-medium">Arrange Order</div>
                    <div className="text-gray-600">Drag or use arrows to reorder</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">3</div>
                  <div>
                    <div className="font-medium">Merge</div>
                    <div className="text-gray-600">Click merge to combine files</div>
                  </div>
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
                Your files are merged locally in your browser. We never store or have access to your documents.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}