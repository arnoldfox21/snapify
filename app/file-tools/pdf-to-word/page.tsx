"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, FileText, Loader2, CheckCircle2, Shield, Zap, FileType } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { pdfApi, formatFileSize } from "@/lib/api";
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
  const [token, setToken] = useState<string>("");

  const handleConvert = async (file: File) => {
    setError(null);
    setOperationId(null);

    try {
      setOperationId('loading');
      const result = await pdfApi.convertToWord(file, token);

      if (result.success && result.blob) {
        const downloadUrl = URL.createObjectURL(result.blob);
        setConvertedFile({
          filename: result.filename,
          downloadUrl: downloadUrl,
          size: result.size
        });
        setOperationId('completed');
      } else {
        throw new Error('Conversion failed');
      }
    } catch (err) {
      setOperationId(null);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred during conversion');
      }
    }
  };

  const handleDownload = () => {
    if (convertedFile && convertedFile.downloadUrl) {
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
    setPdfPreview(null);
    setConvertedFile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/50">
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
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            PDF to Word Converter
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Convert your PDF documents to editable Word format while preserving formatting and layout.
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
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    Upload PDF
                  </CardTitle>
                  <CardDescription className="text-base">
                    Select a PDF file to convert to Word format (Max 20MB)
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
                            accept=".pdf"
                            onChange={handleFileSelect}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                        </div>
                        <div className="bg-blue-100 dark:bg-blue-900/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                          <Upload className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                        </div>
                        <p className="text-xl font-semibold text-foreground mb-2">
                          Drop PDF file here
                        </p>
                        <p className="text-muted-foreground mb-4">
                          or click to browse files
                        </p>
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
                            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                              <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                              <p className="font-semibold text-lg text-foreground truncate max-w-[200px] sm:max-w-xs">
                                {selectedFile.name}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {formatFileSize(selectedFile.size)}
                              </p>
                            </div>
                          </div>
                          <Button variant="ghost" onClick={handleReset} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                            Remove File
                          </Button>
                        </div>

                        {/* PDF Preview */}
                        {pdfPreview && (
                          <div className="border rounded-xl overflow-hidden shadow-sm bg-muted/20">
                            <div className="h-64 sm:h-96 w-full flex items-center justify-center bg-muted/10">
                              <iframe
                                src={pdfPreview}
                                className="w-full h-full"
                                title="PDF Preview"
                              />
                            </div>
                          </div>
                        )}

                        <div className="flex justify-center pt-4 flex-col items-center">
                          <div className="mb-4">
                            <TurnstileWidget onVerify={setToken} />
                          </div>
                          {!convertedFile ? (
                            <Button
                              size="lg"
                              onClick={() => handleConvert(selectedFile)}
                              disabled={!!operationId || !token}
                              className="w-full sm:w-auto min-w-[200px] h-12 text-lg font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              {operationId === 'loading' ? (
                                <>
                                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                  Converting...
                                </>
                              ) : (
                                <>
                                  <FileType className="mr-2 h-5 w-5" />
                                  Convert to Word
                                </>
                              )}
                            </Button>
                          ) : (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="w-full space-y-4"
                            >
                              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-center gap-3">
                                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                                </div>
                                <div>
                                  <p className="font-medium text-green-800 dark:text-green-300">
                                    Conversion Successful!
                                  </p>
                                  <p className="text-sm text-green-700 dark:text-green-400">
                                    Your Word document is ready.
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="lg"
                                onClick={handleDownload}
                                className="w-full h-12 text-lg font-medium bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                              >
                                <FileText className="mr-2 h-5 w-5" />
                                Download Word Document
                              </Button>
                            </motion.div>
                          )}
                        </div>

                        {/* Error Message */}
                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 text-red-800 dark:text-red-300"
                          >
                            <p className="font-medium flex items-center gap-2">
                              <span className="text-xl">⚠️</span> Error
                            </p>
                            <p className="text-sm mt-1">{error}</p>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Fast Conversion</h3>
                <p className="text-sm text-muted-foreground">Convert documents in seconds with high accuracy</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-indigo-100 dark:bg-indigo-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="font-semibold mb-2">Secure</h3>
                <p className="text-sm text-muted-foreground">Files are processed locally and never stored</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-cyan-100 dark:bg-cyan-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="font-semibold mb-2">Editable</h3>
                <p className="text-sm text-muted-foreground">Fully editable Word documents with preserved layout</p>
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
                  <CardTitle className="text-lg">Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                      <span className="text-sm">Preserve original formatting</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                      <span className="text-sm">Maintain text layout</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                      <span className="text-sm">Extract images and tables</span>
                    </li>
                    <li className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></div>
                      <span className="text-sm">Support for scanned PDFs</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="border shadow-md bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
                <CardHeader>
                  <CardTitle className="text-lg">Supported Formats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg border">
                      <span className="font-medium text-sm">Input</span>
                      <span className="text-xs font-mono bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded">.PDF</span>
                    </div>
                    <div className="flex justify-center">
                      <ArrowLeft className="h-4 w-4 rotate-[-90deg] text-muted-foreground" />
                    </div>
                    <div className="flex justify-between items-center p-3 bg-background/50 rounded-lg border">
                      <span className="font-medium text-sm">Output</span>
                      <span className="text-xs font-mono bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded">.DOCX</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}