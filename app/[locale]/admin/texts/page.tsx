"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useAdminTexts } from "@/hooks/use-admin";
import { Copy, Save, Type, RotateCcw } from "lucide-react";
import { toast } from "sonner";

interface WebsiteText {
  key: string;
  content: string;
  description?: string;
}

export default function TextsPage() {
  const { data: texts = [], isLoading, updateTexts, isUpdating } = useAdminTexts();
  const [edits, setEdits] = useState<Record<string, string>>({});

  useEffect(() => {
    if (texts.length > 0) {
      const initialEdits: Record<string, string> = {};
      texts.forEach((t: WebsiteText) => {
        initialEdits[t.key] = t.content;
      });
      setEdits(initialEdits);
    }
  }, [texts]);

  const handleSave = () => {
    updateTexts(edits);
  };

  const handleReset = (key: string, originalContent: string) => {
    setEdits(prev => ({ ...prev, [key]: originalContent }));
    toast.info(`Reset changes for ${key}`);
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    toast.success("Copied to clipboard");
  };

  if (isLoading) {
    return (
       <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Website Texts</h1>
          <p className="text-muted-foreground mt-1">Manage static text content across your landing pages.</p>
        </div>
        <Button onClick={handleSave} disabled={isUpdating} size="lg" className="min-w-[140px]">
           {isUpdating ? "Saving..." : <><Save className="mr-2 h-4 w-4" /> Save All Changes</>}
        </Button>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2">
        {texts.map((item: WebsiteText) => {
           const hasChanges = edits[item.key] !== item.content;
           
           return (
            <Card key={item.key} className={`flex flex-col transition-all ${hasChanges ? "border-primary/50 shadow-md bg-primary/5" : ""}`}>
              <CardHeader className="pb-3 bg-muted/20">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-base font-mono bg-muted px-2 py-0.5 rounded w-fit text-primary">{item.key}</CardTitle>
                    {item.description && (
                      <CardDescription className="text-sm mt-1">{item.description}</CardDescription>
                    )}
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleCopy(edits[item.key] || "")}
                    title="Copy content"
                    className="h-8 w-8"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 pt-4">
                <Label className="sr-only" htmlFor={item.key}>Content</Label>
                <Textarea 
                  id={item.key} 
                  value={edits[item.key] || ""} 
                  onChange={(e) => setEdits(prev => ({ ...prev, [item.key]: e.target.value }))}
                  className="min-h-[120px] font-medium resize-y"
                />
              </CardContent>
              {hasChanges && (
                 <CardFooter className="py-2 px-6 bg-muted/20 justify-between">
                    <span className="text-xs text-muted-foreground italic">Unsaved changes</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleReset(item.key, item.content)}
                      className="h-7 text-xs"
                    >
                      <RotateCcw className="mr-1.5 h-3 w-3" /> Reset
                    </Button>
                 </CardFooter>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
