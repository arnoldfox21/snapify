"use client";

import { useState } from "react";
import { Shield, Copy, AlertCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/creator-studio/feature-card";

export default function JwtDecoderPage() {
  const [jwtInput, setJwtInput] = useState("");
  const [decodedHeader, setDecodedHeader] = useState<Record<string, unknown> | null>(null);
  const [decodedPayload, setDecodedPayload] = useState<Record<string, unknown> | null>(null);
  const [isValid, setIsValid] = useState<boolean | null>(null);
  const [error, setError] = useState("");

  const decodeJWT = () => {
    try {
      if (!jwtInput) return;

      const parts = jwtInput.split('.');
      if (parts.length !== 3) {
        throw new Error("Invalid JWT format: Token must have 3 parts");
      }

      const decodePart = (part: string) => {
        const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
      };

      const header = decodePart(parts[0]);
      const payload = decodePart(parts[1]);

      setDecodedHeader(header);
      setDecodedPayload(payload);
      setIsValid(true);
      setError("");

    } catch (e) {
      setIsValid(false);
      setError(e instanceof Error ? e.message : "Failed to decode JWT");
      setDecodedHeader(null);
      setDecodedPayload(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const clearAll = () => {
    setJwtInput("");
    setDecodedHeader(null);
    setDecodedPayload(null);
    setIsValid(null);
    setError("");
  };

  const loadSample = () => {
    setJwtInput("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c");
  };

  return (
    <ToolLayout
      title="JWT Decoder"
      description="Decode and inspect JSON Web Tokens (JWT) instantly. View header and payload data without sending tokens to any server."
      icon={Shield}
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <div className="space-y-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                JWT Input
              </CardTitle>
              <CardDescription>
                Enter a JWT token to decode and inspect its contents
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  JWT Token
                </label>
                <Input
                  value={jwtInput}
                  onChange={(e) => setJwtInput(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  className="font-mono"
                />
              </div>

              <div className="flex gap-4">
                <Button onClick={decodeJWT} disabled={!jwtInput}>
                  Decode JWT
                </Button>
                <Button variant="outline" onClick={loadSample}>
                  Load Sample
                </Button>
                <Button variant="outline" onClick={clearAll}>
                  Clear
                </Button>
              </div>

              {isValid !== null && (
                <div className={`flex items-center gap-2 p-3 rounded-lg ${isValid ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
                  }`}>
                  {isValid ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span className="text-sm font-medium">Valid JWT Format</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4" />
                      <span className="text-sm font-medium">Invalid JWT Format</span>
                    </>
                  )}
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg">
                  <p className="text-sm">{error}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {decodedHeader && decodedPayload && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Header</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">
                    {JSON.stringify(decodedHeader, null, 2)}
                  </pre>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(JSON.stringify(decodedHeader, null, 2))}
                    className="mt-4"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Header
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Payload</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-gray-50 p-4 rounded-lg text-sm overflow-x-auto">
                    {JSON.stringify(decodedPayload, null, 2)}
                  </pre>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(JSON.stringify(decodedPayload, null, 2))}
                    className="mt-4"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Payload
                  </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Decode JWT Header & Payload",
              "Secure Client-side Processing",
              "No Server Uploads",
              "Syntax Highlighting",
              "Instant Validation",
              "One-click Copy Data"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}