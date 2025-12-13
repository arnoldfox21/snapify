'use client';

import { useState } from "react";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { FileCode, FileImage, Upload, Download, Copy, RefreshCw, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Image from "next/image";
import { generateFileName } from "@/lib/utils";

export default function ImageBase64Client() {
  const [base64, setBase64] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"image-to-base64" | "base64-to-image">("image-to-base64");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File seems too large. 5MB limit recommended.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setBase64(result);
      setImagePreview(result);
      toast.success("Image converted to Base64!");
    };
    reader.onerror = () => {
      toast.error("Failed to read file");
    };
    reader.readAsDataURL(file);
  };

  const handleBase64Input = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setBase64(value);

    if (value.startsWith('data:image')) {
      setImagePreview(value);
    } else {
      setImagePreview(null);
    }
  };

  const copyToClipboard = () => {
    if (!base64) return;
    navigator.clipboard.writeText(base64);
    toast.success("Base64 copied to clipboard");
  };

  const downloadBase64 = () => {
    if (!base64) return;
    const blob = new Blob([base64], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = generateFileName("base64-image", "txt");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Downloaded as .txt");
  };

  const clearAll = () => {
    setBase64("");
    setImagePreview(null);
    toast.info("Cleared");
  };

  return (
    <ToolLayout
      title="Image to Base64"
      description="Convert images to Base64 strings and vice versa. Support for PNG, JPG, GIF, WEBP."
      icon={FileCode}
      iconBgColor="bg-blue-100 dark:bg-blue-900/20"
      iconColor="text-blue-600 dark:text-blue-400"
      backHref="/file-tools"
      backLabel="Back to File Tools"
    >
      <div className="space-y-8">

        {/* Tabs */}
        <div className="flex p-1 bg-muted/50 rounded-xl w-fit mx-auto">
          <button
            onClick={() => setActiveTab("image-to-base64")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "image-to-base64"
                ? "bg-background shadow-2xs text-primary"
                : "text-muted-foreground hover:text-foreground"
              }`}
          >
            Image to Base64
          </button>
          <button
            onClick={() => setActiveTab("base64-to-image")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === "base64-to-image"
                ? "bg-background shadow-2xs text-primary"
                : "text-muted-foreground hover:text-foreground"
              }`}
          >
            Base64 to Image
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column: Input */}
          <Card className="h-full">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <Label className="text-lg font-semibold">
                  {activeTab === "image-to-base64" ? "Upload Image" : "Paste Base64"}
                </Label>
                {base64 && (
                  <Button variant="ghost" size="sm" onClick={clearAll} className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>

              {activeTab === "image-to-base64" ? (
                <div className="border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors rounded-xl p-8 text-center bg-muted/50 hover:bg-muted group cursor-pointer relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-4 rounded-full bg-background shadow-xs group-hover:scale-110 transition-transform duration-300">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Click or drag image here</h3>
                      <p className="text-sm text-muted-foreground">Supports JPG, PNG, WEBP, GIF (Max 5MB)</p>
                    </div>
                  </div>
                </div>
              ) : (
                <Textarea
                  placeholder="Paste your Base64 string here (data:image/...)"
                  value={base64}
                  onChange={handleBase64Input}
                  className="min-h-[300px] font-mono text-xs resize-none p-4"
                />
              )}
            </CardContent>
          </Card>

          {/* Right Column: Result */}
          <Card className="h-full">
            <CardContent className="p-6 space-y-6">
              <Label className="text-lg font-semibold">Result Preview</Label>

              {imagePreview ? (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="relative aspect-video rounded-xl border bg-muted/20 overflow-hidden flex items-center justify-center">
                    <Image
                      src={imagePreview}
                      alt="Preview"
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-mono text-muted-foreground ml-1">
                        Base64 String ({base64.length.toLocaleString()} chars)
                      </Label>
                      <div className="relative">
                        <Textarea
                          readOnly
                          value={base64}
                          className="font-mono text-xs h-[100px] pr-24 resize-none bg-muted/30"
                        />
                        <div className="absolute top-2 right-2 flex flex-col gap-2">
                          <Button size="sm" variant="secondary" onClick={copyToClipboard}>
                            <Copy className="w-3 h-3 mr-2" /> Copy
                          </Button>
                          <Button size="sm" variant="outline" onClick={downloadBase64}>
                            <Download className="w-3 h-3 mr-2" /> TXT
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-[300px] flex flex-col items-center justify-center text-muted-foreground border rounded-xl bg-muted/20 border-dashed">
                  <FileImage className="w-12 h-12 mb-4 opacity-20" />
                  <p>No image to preview</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Instant Conversion",
              "Client-side Processing",
              "Privacy Focused",
              "Support All Image Formats",
              "Mobile Friendly",
              "Formatted Output"
            ]}
          />
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-2">About Base64 Images</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Base64 encoding schemes are commonly used when there is a need to encode binary data that needs to be stored and transferred over media that are designed to deal with textual data. This is to ensure that the data remains intact without modification during transport.
              </p>
            </CardContent>
          </Card>
        </div>

      </div>
    </ToolLayout>
  );
}
