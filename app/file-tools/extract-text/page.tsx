"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowLeft, Upload, FileText, Download, Loader2, Copy, Eye, FileType, CheckCircle2, Shield, Zap, ScanText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTextExtract } from "@/hooks/file-tools/use-text-extract";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { motion, AnimatePresence } from "framer-motion";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function ExtractTextPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState("text");
  const [token, setToken] = useState<string>("");

  const extractMutation = useTextExtract();
  const { downloadFile, isDownloading } = useFileDownloader();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      extractMutation.reset();
    }
  };

  const handleExtract = () => {
    if (!selectedFile) return;
    extractMutation.mutate({ file: selectedFile, token });
  };

  const handleDownload = async () => {
    if (!extractMutation.data) return;

    const text = extractMutation.data.text;
    const originalName = selectedFile?.name || 'extracted';
    const baseName = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;

    try {
      let blob: Blob | null = null;
      let filename = '';

      if (outputFormat === "text") {
        blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        filename = `${baseName}.txt`;
      } else if (outputFormat === "doc") {
        const content = `<html><body><pre>${text}</pre></body></html>`;
        blob = new Blob([content], { type: 'application/msword' });
        filename = `${baseName}.doc`;
      } else if (outputFormat === "json") {
        const jsonContent = JSON.stringify({
          filename: selectedFile?.name,
          extractedText: text,
          timestamp: new Date().toISOString()
        }, null, 2);
        blob = new Blob([jsonContent], { type: "application/json;charset=utf-8" });
        filename = `${baseName}.json`;
      }

      if (blob && filename) {
        const url = URL.createObjectURL(blob);
        await downloadFile(url, filename);
        URL.revokeObjectURL(url);
        toast.success("Download started!");
      }
    } catch (error) {
      console.error("Download failed:", error);
      toast.error("Failed to download file");
    }
  };

  const handleCopy = () => {
    if (extractMutation.data?.text) {
      navigator.clipboard.writeText(extractMutation.data.text);
      toast.success("Text copied to clipboard!");
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    extractMutation.reset();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-background to-muted/50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild className="mb-4 hover:bg-primary/10">
            <Link href="/file-tools" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to File Tools
            </Link>
          </Button>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-clip-text bg-linear-to-r from-green-600 to-teal-600">
            Text Extractor
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Extract text from images and PDFs instantly using advanced OCR technology. Convert scanned documents to editable text.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-2 space-y-6"
          >
            <motion.div variants={item}>
              <Card className="border-2 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <ScanText className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    Upload Document
                  </CardTitle>
                  <CardDescription className="text-base">
                    Select a PDF or image file to extract text from (Max 20MB)
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <AnimatePresence mode="wait">
                    {!selectedFile ? (
                      <motion.div
                        key="upload"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="border-3 border-dashed border-muted-foreground/25 rounded-xl p-12 text-center hover:bg-muted/50 transition-colors cursor-pointer relative group"
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Input
                            type="file"
                            accept=".pdf,image/*"
                            onChange={handleFileSelect}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                        </div>
                        <div className="bg-green-100 dark:bg-green-900/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                          <Upload className="h-10 w-10 text-green-600 dark:text-green-400" />
                        </div>
                        <p className="text-xl font-semibold text-foreground mb-2">
                          Drop PDF or Image here
                        </p>
                        <p className="text-muted-foreground mb-4">
                          or click to browse files
                        </p>
                        <div className="flex flex-wrap justify-center gap-2">
                          <span className="px-2 py-1 bg-muted rounded text-xs font-medium text-muted-foreground">PDF</span>
                          <span className="px-2 py-1 bg-muted rounded text-xs font-medium text-muted-foreground">JPG</span>
                          <span className="px-2 py-1 bg-muted rounded text-xs font-medium text-muted-foreground">PNG</span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="selected"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="space-y-6"
                      >
                        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-green-100 dark:bg-green-900/50 rounded-xl">
                              <FileText className="h-8 w-8 text-green-600 dark:text-green-400" />
                            </div>
                            <div>
                              <p className="font-semibold text-lg text-foreground truncate max-w-[200px] sm:max-w-xs">
                                {selectedFile.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" onClick={handleReset} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            Remove File
                          </Button>
                        </div>

                        {!extractMutation.isSuccess ? (
                          <div className="flex flex-col items-center gap-4">
                            <TurnstileWidget onVerify={setToken} />
                            <Button
                              size="lg"
                              onClick={handleExtract}
                              disabled={extractMutation.isPending || !token}
                              className="w-full sm:w-auto min-w-[200px] h-12 text-lg font-medium bg-gradient-to-r from-green-600 to-teal-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              {extractMutation.isPending ? (
                                <>
                                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                  Extracting Text...
                                </>
                              ) : (
                                <>
                                  <ScanText className="mr-2 h-5 w-5" />
                                  Extract Text Now
                                </>
                              )}
                            </Button>
                          </div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="space-y-6"
                          >
                            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-center gap-3">
                              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                              </div>
                              <p className="font-medium text-green-800 dark:text-green-300">
                                Text Extracted Successfully!
                              </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                                  <FileType className="h-4 w-4" />
                                  Output Format
                                </label>
                                <Select value={outputFormat} onValueChange={setOutputFormat}>
                                  <SelectTrigger className="h-12">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="text">Plain Text (.txt)</SelectItem>
                                    <SelectItem value="doc">Word Document (.doc)</SelectItem>
                                    <SelectItem value="json">JSON Format (.json)</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>

                              <div className="flex items-end gap-3">
                                <Button
                                  size="lg"
                                  onClick={handleDownload}
                                  disabled={isDownloading}
                                  className="flex-1 h-12 bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                                >
                                  {isDownloading ? (
                                    <>
                                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                      Downloading...
                                    </>
                                  ) : (
                                    <>
                                      <Download className="mr-2 h-5 w-5" />
                                      Download
                                    </>
                                  )}
                                </Button>
                                <Button
                                  size="lg"
                                  variant="outline"
                                  onClick={handleCopy}
                                  className="h-12 px-4"
                                  title="Copy to Clipboard"
                                >
                                  <Copy className="h-5 w-5" />
                                </Button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>

            {extractMutation.data && (
              <motion.div variants={item}>
                <Card className="border shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="h-5 w-5" />
                      Extracted Text Preview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <Textarea
                        value={extractMutation.data.text}
                        readOnly
                        className="min-h-[300px] resize-none font-mono text-sm bg-muted/30 p-4 rounded-xl border-muted-foreground/20 focus:ring-0"
                        placeholder="Extracted text will appear here..."
                      />
                      <div className="absolute bottom-4 right-4 text-xs bg-background/80 backdrop-blur px-2 py-1 rounded border shadow-sm text-muted-foreground">
                        {extractMutation.data.text.length} characters
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-green-100 dark:bg-green-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold mb-2">Smart OCR</h3>
                <p className="text-sm text-muted-foreground">Intelligent text recognition for images and PDFs</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-teal-100 dark:bg-teal-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="font-semibold mb-2">Private</h3>
                <p className="text-sm text-muted-foreground">Documents are processed securely and never stored</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-emerald-100 dark:bg-emerald-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="font-semibold mb-2">Multi-Format</h3>
                <p className="text-sm text-muted-foreground">Export to TXT, DOC, or JSON formats</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6"
          >
            <motion.div variants={item}>
              <Card className="border shadow-md">
                <CardHeader>
                  <CardTitle className="text-lg">Supported Files</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="p-2 bg-red-100 dark:bg-red-900/50 rounded-lg">
                        <FileText className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">PDF Documents</div>
                        <div className="text-xs text-muted-foreground">Scanned or digital</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                        <FileType className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">Images</div>
                        <div className="text-xs text-muted-foreground">JPG, PNG, TIFF, BMP</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="border shadow-md bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950/30 dark:to-teal-950/30">
                <CardHeader>
                  <CardTitle className="text-lg">Pro Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0"></div>
                      <span>Ensure images are clear and well-lit for best results</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0"></div>
                      <span>For handwritten text, accuracy may vary</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0"></div>
                      <span>Use JSON format for programmatic access to data</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}