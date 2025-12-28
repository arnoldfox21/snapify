"use client";

import { useState } from "react";
import { Hash, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";

export default function UuidGeneratorPage() {
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUUIDs = (count: number) => {
    try {
      const newUuids = [];
      for (let i = 0; i < count; i++) {
        newUuids.push(crypto.randomUUID());
      }
      setUuids(newUuids);
    } catch (e) {
      console.error("Failed to generate UUID", e);
    }
  };

  const generateSingle = () => generateUUIDs(1);
  const generateMultiple = (count: number) => generateUUIDs(count);

  const copyToClipboard = (uuid: string) => {
    navigator.clipboard.writeText(uuid);
    toast.success("UUID copied to clipboard");
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
    toast.success("All UUIDs copied to clipboard");
  };

  return (
    <ToolLayout
      title="UUID Generator"
      description="Generate unique UUIDs (v4) instantly for your applications and databases."
      icon={Hash}
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <div className="space-y-8">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Generate UUIDs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Button onClick={generateSingle} size="lg" className="bg-purple-600 hover:bg-purple-700">
                Generate UUID (v4)
              </Button>
              <Button onClick={() => generateMultiple(5)} variant="outline">
                Generate 5
              </Button>
              <Button onClick={() => generateMultiple(10)} variant="outline">
                Generate 10
              </Button>
            </div>

            {uuids.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Generated ({uuids.length})</span>
                  <Button variant="ghost" size="sm" onClick={copyAll} className="h-8 gap-2 text-muted-foreground hover:text-foreground">
                    <Copy className="h-3.5 w-3.5" />
                    Copy All
                  </Button>
                </div>
                <div className="bg-muted/50 rounded-lg border border-border/50 p-4 font-mono text-sm">
                  {uuids.map((uuid, i) => (
                    <div key={i} className="flex items-center justify-between py-1 group">
                      <span>{uuid}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(uuid)}
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Copy"
                      >
                        <Copy className="h-3 w-3" />
                        <span className="sr-only">Copy</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="max-w-4xl mx-auto space-y-8">
          <FeatureCard
            features={[
              "Generate UUID v4",
              "Bulk Generation Support",
              "Cryptographically Secure",
              "One-click Copy All",
              "Zero Server Latency",
              "Offline Capable"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}