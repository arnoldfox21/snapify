"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Hash, Copy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function UuidGeneratorPage() {
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const generateSingle = () => {
    const newUuid = generateUUID();
    setUuids([newUuid]);
  };

  const generateMultiple = (count: number) => {
    const newUuids = Array.from({ length: count }, () => generateUUID());
    setUuids(newUuids);
  };

  const copyToClipboard = (uuid: string) => {
    navigator.clipboard.writeText(uuid);
  };

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/developer" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Developer Tools
          </Link>
        </Button>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">UUID Generator</h1>
        <p className="text-xl text-gray-600 max-w-3xl">
          Generate unique UUIDs for your applications.
        </p>
      </div>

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
                    <div key={index} className="flex items-center gap-2 p-3 border rounded-lg bg-gray-50">
                      <code className="flex-1 font-mono text-sm">{uuid}</code>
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
  );
}