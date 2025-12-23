"use client";

import { Button } from "@/components/ui/button";
import { Copy, Loader2, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useState, useEffect } from "react";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import ToolLayout from "@/components/tool-layout";
import { useConfig } from "@/components/providers/config-provider";
import { MarkdownRenderer } from "@/components/ui/markdown-renderer";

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
    setToken("");
    setTurnstileKey(prev => prev + 1);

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




  const { config } = useConfig();
  const enableTurnstile = config.features?.enable_turnstile !== false;

  const getDisabledState = () => {
    if (isLoading) return true;
    if (enableTurnstile && !token && TURNSFILE_API_KEY) return true;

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
              <div className="gap-4 grid">
                {result.map((item, index) => (
                  <div key={index} className="bg-background relative group rounded-xl border border-border/50 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
                    <div className="p-5 md:p-6 pr-12">
                      <MarkdownRenderer content={item} className="text-sm md:text-base" />
                    </div>

                    {copyable && (
                      <div className="absolute top-2 right-2 flex gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-all duration-200"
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
              <div className="relative group bg-background rounded-xl border border-border/50 shadow-sm overflow-hidden">
                <div className="p-5 md:p-6 md:pr-14">
                  <MarkdownRenderer content={result as string} className="text-sm md:text-base" />
                </div>
                {copyable && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-3 right-3 hover:bg-muted transition-all duration-200"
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
      )
      }
    </ToolLayout >
  );
}
