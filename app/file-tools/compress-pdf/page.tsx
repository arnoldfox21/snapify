"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Upload, File, Download, Loader2, Gauge, CheckCircle2, Shield, Zap, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ACCEPT_ATTRIBUTES } from "@/lib/constants";
import { usePdfCompression } from "@/hooks/file-tools/use-pdf-compression";
import { useFileSaver } from "@/hooks/file-tools/use-file-saver";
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

export default function CompressPdfPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [compressionLevel, setCompressionLevel] = useState("medium");
  const [token, setToken] = useState<string>("");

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
    compressMutation.mutate({ file: selectedFile, quality: compressionLevel, token });
  };

  const handleDownload = () => {
    if (!compressMutation.data) return;

    try {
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
    { value: "low", label: "Low Compression", size: "~80% size", desc: "Best quality", color: "text-green-600" },
    { value: "medium", label: "Medium Compression", size: "~50% size", desc: "Balanced", color: "text-yellow-600" },
    { value: "high", label: "High Compression", size: "~30% size", desc: "Smallest size", color: "text-red-600" }
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-cyan-600">
            PDF Compressor
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Optimize your PDF files instantly. Reduce file size while maintaining document quality.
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
                      <File className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    Upload PDF
                  </CardTitle>
                  <CardDescription className="text-base">
                    Select a PDF file to compress (Max 20MB)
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
                            accept={ACCEPT_ATTRIBUTES.pdf}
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
                              <File className="h-8 w-8 text-blue-600 dark:text-blue-400" />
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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground flex items-center gap-2">
                              <Settings className="h-4 w-4" />
                              Compression Level
                            </label>
                            <Select value={compressionLevel} onValueChange={setCompressionLevel}>
                              <SelectTrigger className="h-12">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {compressionLevels.map((level) => (
                                  <SelectItem key={level.value} value={level.value}>
                                    <div className="flex items-center justify-between w-full gap-4">
                                      <span className="font-medium">{level.label}</span>
                                      <span className={`text-xs ${level.color} font-mono`}>{level.size}</span>
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                        </div>

                        <div className="flex justify-center my-4">
                          <TurnstileWidget onVerify={setToken} />
                        </div>

                        <div className="flex items-end">
                          {!compressMutation.data ? (
                            <Button
                              size="lg"
                              onClick={handleCompress}
                              disabled={compressMutation.isPending || !token}
                              className="w-full h-12 text-lg font-medium bg-linear-to-r from-blue-600 to-cyan-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              {compressMutation.isPending ? (
                                <>
                                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                  Compressing...
                                </>
                              ) : (
                                <>
                                  <Gauge className="mr-2 h-5 w-5" />
                                  Compress PDF
                                </>
                              )}
                            </Button>
                          ) : (
                            <Button
                              size="lg"
                              onClick={handleDownload}
                              className="w-full h-12 text-lg font-medium bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              <Download className="mr-2 h-5 w-5" />
                              Download Compressed
                            </Button>
                          )}
                        </div>

                        {compressMutation.data && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6"
                          >
                            <div className="flex items-start gap-4">
                              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-green-800 dark:text-green-300 text-lg mb-2">
                                  Compression Successful!
                                </h3>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                                  <div className="bg-background/50 p-3 rounded-lg">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">Original</p>
                                    <p className="font-mono font-medium">{(compressMutation.data.originalSize / 1024 / 1024).toFixed(2)} MB</p>
                                  </div>
                                  <div className="bg-background/50 p-3 rounded-lg">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">Compressed</p>
                                    <p className="font-mono font-medium">{(compressMutation.data.compressedSize / 1024 / 1024).toFixed(2)} MB</p>
                                  </div>
                                  <div className="bg-background/50 p-3 rounded-lg">
                                    <p className="text-muted-foreground text-xs uppercase tracking-wider">Saved</p>
                                    <p className="font-mono font-medium text-green-600">{compressMutation.data.compressionRatio}%</p>
                                  </div>
                                </div>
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

            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">Fast Processing</h3>
                <p className="text-sm text-muted-foreground">Advanced algorithms compress files in seconds</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-cyan-100 dark:bg-cyan-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="font-semibold mb-2">Secure</h3>
                <p className="text-sm text-muted-foreground">Files are processed locally and never stored</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-indigo-100 dark:bg-indigo-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="font-semibold mb-2">High Quality</h3>
                <p className="text-sm text-muted-foreground">Smart compression maintains document clarity</p>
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
                  <CardTitle className="text-lg">Compression Levels</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {compressionLevels.map((level) => (
                      <div key={level.value} className="p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-sm">{level.label}</span>
                          <span className={`text-xs font-bold ${level.color}`}>{level.size}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">{level.desc}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card className="border shadow-md bg-linear-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
                <CardHeader>
                  <CardTitle className="text-lg">Pro Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></div>
                      <span>Use <strong>High Compression</strong> for web sharing</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></div>
                      <span><strong>Low Compression</strong> is best for printing</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></div>
                      <span>Text-heavy PDFs compress better than scanned images</span>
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