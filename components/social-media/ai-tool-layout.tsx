"use client";

import { Button } from "@/components/ui/button";
import { Copy, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { marked } from "marked";
import { AdSlot } from "@/components/ads/AdSlot";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";

import { LucideIcon } from "lucide-react";

interface AiToolLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  iconColor?: string;
  iconBgColor?: string;
  inputComponent: React.ReactNode;
  onGenerate: (token: string) => void;
  result?: string | string[] | null;
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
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

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen bg-transparent">
      {/* Header Section with subtle gradient */}
      <div className="relative mb-12 text-center max-w-4xl mx-auto space-y-4">
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary/5 via-purple-500/5 to-primary/5 blur-3xl opacity-50 rounded-[3rem]" />

        <div className={`inline-flex p-4 rounded-2xl mb-4 ${iconBgColor} shadow-sm ring-1 ring-black/5`}>
          <Icon className={`h-10 w-10 ${iconColor}`} />
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {/* Main Content - Takes up 3 columns */}
        <div className="lg:col-span-3 space-y-8">
          <Card className="border-0 shadow-lg ring-1 ring-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="h-1 w-full bg-linear-to-r from-primary via-purple-500 to-primary/50" />
            <CardHeader className="bg-muted/10 pb-8 border-b">
              <CardTitle className="text-2xl">Input Details</CardTitle>
              <CardDescription className="text-base">Provide information to guide the AI generation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8 p-6 md:p-8">
              {inputComponent}

              <div className="flex justify-center">
                <TurnstileWidget onVerify={setToken} />
              </div>

              <Button
                onClick={() => onGenerate(token)}
                disabled={isLoading || !token}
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
        </div>

        {/* Right Sidebar - Ad Column - Takes up 1 column */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border shadow-sm text-center">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Advertisement</span>
            </div>
            <AdSlot placementKey="vertical" type="vertical" className="mx-auto shadow-md rounded-lg overflow-hidden" />
          </div>
        </div>

        {/* Mobile/Tablet Ad (Shown below content primarily or if needed) */}
        <div className="lg:hidden">
          <AdSlot placementKey="square" type="square" className="mx-auto shadow-md rounded-lg overflow-hidden" />
        </div>
      </div>
    </div>
  );
}
