"use client";

import { useState, useCallback, useRef } from "react";
import ToolLayout from "@/components/tool-layout";
import { FileCode, Upload, Copy, Download, Image as ImageIcon, X, ArrowRightLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import Image from "next/image";
import { cn, generateFileName } from "@/lib/utils";

export default function ImageBase64Page() {
  const [activeTab, setActiveTab] = useState("image-to-base64");

  // Image to Base64 State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [base64Output, setBase64Output] = useState("");
  const [fileName, setFileName] = useState("");
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Base64 to Image State
  const [base64Input, setBase64Input] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  // --- Image to Base64 Logic ---

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Invalid file type", {
        description: "Please upload an image file.",
      });
      return;
    }

    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
      setBase64Output(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) processFile(file);
  }, []);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied!", {
        description: "Base64 string copied to clipboard.",
      });
    } catch (err) {
      toast.error("Failed to copy", {
        description: "Could not copy text to clipboard.",
      });
    }
  };


  const downloadBase64 = () => {
    const blob = new Blob([base64Output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = generateFileName(fileName || "image", ".txt");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };



  const clearImage = () => {
    setSelectedImage(null);
    setBase64Output("");
    setFileName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // --- Base64 to Image Logic ---

  const handleConvert = () => {
    if (!base64Input.trim()) return;

    // Simple validation/cleanup
    let cleanBase64 = base64Input.trim();
    // If it doesn't start with data:image, try to append it (assuming jpg/png common case, or just trust the raw base64 if it works in img src)
    // Actually, img src works with just base64 sometimes if the mime type is clear? No, usually needs data URI scheme.
    // Let's try to detect if it lacks the scheme.
    if (!cleanBase64.startsWith("data:image")) {
      // Heuristic: users might paste just the raw b64. We can try to guess or just prepend generic png?
      // Let's just try using it as is first. If it fails, the image won't load.
      cleanBase64 = `data:image/png;base64,${cleanBase64}`;
    }

    setGeneratedImage(cleanBase64);
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const a = document.createElement("a");
    a.href = generatedImage;
    a.download = "converted-image.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <ToolLayout
      title="Image Base64 Converter"
      description="Convert images to Base64 strings and vice-versa instantly on your device."
      icon={FileCode}
      iconColor="text-pink-500"
      iconBgColor="bg-pink-500/10"
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <div className="max-w-4xl mx-auto">
        <Tabs defaultValue="image-to-base64" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-muted/50 p-1 rounded-xl">
            <TabsTrigger value="image-to-base64" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-300">
              Image to Base64
            </TabsTrigger>
            <TabsTrigger value="base64-to-image" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-300">
              Base64 to Image
            </TabsTrigger>
          </TabsList>

          {/* IMAGE TO BASE64 TAB */}
          <TabsContent value="image-to-base64" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-2 border-dashed border-muted-foreground/25 bg-muted/5 hover:bg-muted/10 transition-colors">
              <CardContent className="p-0">
                {!selectedImage ? (
                  <div
                    className={cn(
                      "flex flex-col items-center justify-center p-12 text-center cursor-pointer transition-all duration-300",
                      isDragOver ? "bg-primary/5 scale-[0.99]" : ""
                    )}
                    onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileSelect}
                    />
                    <div className="p-4 rounded-full bg-primary/10 mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Drop your image here</h3>
                    <p className="text-muted-foreground mb-6">or click to browse from your computer</p>
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span className="bg-background px-2 py-1 rounded-md border">PNG</span>
                      <span className="bg-background px-2 py-1 rounded-md border">JPG</span>
                      <span className="bg-background px-2 py-1 rounded-md border">WEBP</span>
                      <span className="bg-background px-2 py-1 rounded-md border">GIF</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden border bg-checkerboard">
                          <Image src={selectedImage} alt="Preview" fill className="object-contain" />
                        </div>
                        <div>
                          <h3 className="font-semibold truncate max-w-[200px]">{fileName}</h3>
                          <p className="text-sm text-muted-foreground">Ready to convert</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={clearImage} className="text-muted-foreground hover:text-destructive">
                        <X className="w-5 h-5" />
                      </Button>
                    </div>

                    <div className="space-y-4">
                      <div className="relative">
                        <Textarea
                          value={base64Output}
                          readOnly
                          className="h-[200px] font-mono text-xs resize-none bg-muted/30 focus-visible:ring-0 whitespace-pre-wrap break-all"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3 justify-end">
                        <Button className="w-full sm:w-auto" variant="outline" onClick={() => copyToClipboard(base64Output)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy to Clipboard
                        </Button>
                        <Button className="w-full sm:w-auto" onClick={downloadBase64}>
                          <Download className="w-4 h-4 mr-2" />
                          Download .txt
                        </Button>
                      </div>
                    </div>
                  </div>

                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* BASE64 TO IMAGE TAB */}
          <TabsContent value="base64-to-image" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-primary" />
                    Paste Base64 String
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => { setBase64Input(""); setGeneratedImage(null); }}>
                    Clear
                  </Button>
                </div>
                <Textarea
                  placeholder="Paste your Base64 string here (with or without 'data:image/...')..."
                  className="h-[200px] font-mono text-xs resize-none bg-muted/30 whitespace-pre-wrap break-all"
                  value={base64Input}
                  onChange={(e) => setBase64Input(e.target.value)}
                />
                <Button className="w-full" onClick={handleConvert} disabled={!base64Input}>
                  <ArrowRightLeft className="w-4 h-4 mr-2" />
                  Convert to Image
                </Button>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-primary" />
                  Image Preview
                </h3>
                <div className="h-[300px] rounded-xl border-2 border-dashed border-muted-foreground/25 bg-muted/5 flex items-center justify-center relative overflow-hidden group">
                  {generatedImage ? (
                    <>
                      <div className="absolute inset-0 bg-checkerboard opacity-50 pointer-events-none" />
                      <Image src={generatedImage} alt="Converted" fill className="object-contain relative z-10 p-4" unoptimized />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center justify-center">
                        <Button onClick={downloadImage} variant="secondary" className="scale-90 group-hover:scale-100 transition-transform">
                          <Download className="w-4 h-4 mr-2" />
                          Download Image
                        </Button>
                      </div>
                    </>
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-20" />
                      <p>Image preview will appear here</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ToolLayout >
  );
}
