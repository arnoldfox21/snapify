"use client";

import { useState } from "react";
import { Hash, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";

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
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
  };

  return (
    <ToolLayout
      title="UUID Generator"
      description="Generate unique UUIDs (v4) instantly for your applications and databases."
      icon={Hash}
      backHref="/developer"
      backLabel="Back to Developer Tools"
      sidebarContent={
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
      }
    >
      <div className="space-y-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                Generate UUIDs
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button onClick={generateSingle}>
                  Generate 1
                </Button>
                <Button onClick={() => generateMultiple(5)}>
                  Generate 5
                </Button>
                <Button onClick={() => generateMultiple(10)}>
                  Generate 10
                </Button>
                <Button onClick={() => generateMultiple(25)}>
                  Generate 25
                </Button>
              </div>

              {uuids.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">
                      Generated UUIDs ({uuids.length})
                    </h3>
                    <Button variant="outline" onClick={copyAll}>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy All
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {uuids.map((uuid, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 border rounded-lg bg-background">
                        <code className="flex-1 font-mono text-foreground text-sm">{uuid}</code>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(uuid)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}