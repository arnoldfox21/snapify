"use client";

import { Button } from "@/components/ui/button";
import { Copy, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { marked } from "marked";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import ToolLayout from "@/components/tool-layout";

import { LucideIcon } from "lucide-react";
import { TURNSFILE_API_KEY } from "@/lib/constants";

interface AiToolLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  iconColor?: string;
  iconBgColor?: string;
  inputComponent: React.ReactNode;
  onGenerate: (token: string) => void;
  result?: string | string[];
  isLoading: boolean;
  isError: boolean;
  error?: unknown;
  resultTitle?: string;
  copyable?: boolean;
}

export default function AiToolLayout({
  title,
  description,
  icon: Icon,
  iconColor = "text-primary",
  iconBgColor = "bg-primary/10",
  inputComponent,
  onGenerate,
  result,
  isLoading,
  isError,
  error,
  resultTitle = "Generated Content",
  copyable = true,
}: AiToolLayoutProps) {
  const [token, setToken] = useState<string>("");
  const [turnstileKey, setTurnstileKey] = useState(0);

  const handleGenerate = () => {
    onGenerate(token);
    setToken(""); // Clear token
    setTurnstileKey(prev => prev + 1); // Force reset widget
  };

  useEffect(() => {
    if (isError && error) {
      toast.error("Failed to generate content. Please try again.");
      console.error(error);
    }
  }, [isError, error]);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  // Configure marked options once
  // Use async: false to ensure synchronous return
  const parseMarkdown = (text: string) => {
    try {
      return marked.parse(text, { async: false, breaks: true, gfm: true }) as string;
    } catch (e) {
      console.error("Markdown parsing error:", e);
      return text; // Fallback to raw text
    }
  };

  const getDisabledState = () => {
    if (isLoading) return true;
    if (!token && TURNSFILE_API_KEY) return true;

    return false;
  };

  return (
    <ToolLayout
      title={title}
      description={description}
      icon={Icon}
      iconColor={iconColor}
      iconBgColor={iconBgColor}
      backHref="/social-media"
      backLabel="Back to Social Media Tools"
    >
      <Card className="border-0 shadow-lg ring-1 ring-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
        <div className="h-1 w-full bg-linear-to-r from-primary via-purple-500 to-primary/50" />
        <CardHeader className="bg-muted/10 pb-8 border-b">
          <CardTitle className="text-2xl">Input Details</CardTitle>
          <CardDescription className="text-base">Provide information to guide the AI generation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8 p-6 md:p-8">
          {inputComponent}

          <div className="flex justify-center">
            <TurnstileWidget key={turnstileKey} onVerify={setToken} />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={getDisabledState()}
            className="w-full text-lg h-14 font-semibold shadow-lg transition-all hover:scale-[1.01] hover:shadow-xl bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white border-0"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating Magic...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-5 w-5" />
                Generate Content
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <Card className="border-0 shadow-xl ring-1 ring-border/50 overflow-hidden animate-in fade-in slide-in-from-bottom duration-700">
          <div className="h-1 w-full bg-linear-to-r from-green-400 via-emerald-500 to-teal-500" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b bg-muted/20">
            <CardTitle className="text-xl flex items-center gap-2">
              <span className="text-2xl">✨</span> {resultTitle}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2 md:p-4 bg-muted/10 overflow-x-auto w-full">
            {Array.isArray(result) ? (
              <div className="gap-4">
                {result.map((item, index) => (
                  <div key={index} className="bg-background">
                    <div
                      className="p-4 pr-12 md:p-6 md:pr-14 text-sm md:text-lg leading-relaxed text-foreground/90 font-medium prose dark:prose-invert max-w-none [&>h1]:text-lg md:[&>h1]:text-xl [&>h1]:font-bold [&>h1]:mb-2 [&>p]:mb-2 [&>ul]:list-disc [&>ul]:pl-4 md:[&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-4 md:[&>ol]:pl-5 [&>li]:mb-1 [&>strong]:text-primary"
                      dangerouslySetInnerHTML={{ __html: parseMarkdown(item) }}
                    />
                    {copyable && (
                      <div className="absolute top-2 right-2 flex gap-2">
                        <Button
                          size="icon"
                          variant="secondary"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
                          onClick={() => handleCopy(item)}
                          title="Copy to clipboard"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="relative group bg-background overflow-hidden transition-all">
                <div
                  className="p-4 text-sm md:text-lg leading-relaxed text-foreground/90 font-medium prose dark:prose-invert max-w-none [&>h1]:text-lg md:[&>h1]:text-xl [&>h1]:font-bold [&>h1]:mb-2 [&>p]:mb-2 [&>ul]:list-disc [&>ul]:pl-4 md:[&>ul]:pl-5 [&>ol]:list-decimal [&>ol]:pl-4 md:[&>ol]:pl-5 [&>li]:mb-1 [&>strong]:text-primary"
                  dangerouslySetInnerHTML={{ __html: parseMarkdown(result) }}
                />
                {copyable && (
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-0 right-2 hover:bg-gray-200 transition-all duration-200 shadow-sm"
                    onClick={() => handleCopy(result)}
                    title="Copy to clipboard"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Mobile/Tablet Ad (Shown below content primarily or if needed) 
          UnifiedToolLayout has a sidebar AdSlot, but maybe we want mobile AdSlot too? 
          UnifiedToolLayout logic handles Sidebar. What about Mobile?
          UnifiedToolLayout doesn't explicitly put a mobile AdSlot below content?
          Wait, I implemented UnifiedToolLayout to ONLY have sidebar adslot.
          Checking UnifiedToolLayout implementation... it has one AdSlot in sidebar.
          If I want mobile ad, I might need to add it here or in UnifiedToolLayout.
          For now, I'll add the mobile one here below main content if needed, OR just trust UnifiedToolLayout.
          Let's stick to UnifiedToolLayout's structure for now.
      */}
    </ToolLayout>
  );
}
