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
    >
      <div className="space-y-8">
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