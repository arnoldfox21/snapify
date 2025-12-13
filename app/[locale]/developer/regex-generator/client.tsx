'use client';

import { useState } from "react";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { Code, Copy, Zap, Check, AlertCircle, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { TURNSFILE_API_KEY } from "@/lib/constants";

interface RegexResult {
  pattern: string;
  flags?: string;
  explanation?: string;
  examples?: { text: string; match: boolean }[];
}

export default function RegexGeneratorPage() {
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [explanationLanguage, setExplanationLanguage] = useState("English");
  const [token, setToken] = useState<string>("");
  const [turnstileKey, setTurnstileKey] = useState(0);

  // Test Area State
  const [testString, setTestString] = useState("");
  const [testMatch, setTestMatch] = useState<boolean | null>(null);

  const { mutate, isPending, data: result } = useMutation({
    mutationFn: (data: { description: string; language: string; explanationLanguage: string; token: string }) =>
      aiService.generateRegex(data),
    onSuccess: () => {
      setToken("");
      setTurnstileKey(prev => prev + 1);
      setTestMatch(null); // Reset test match on new result
    },
    onError: (err: unknown) => {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("Failed to generate regex");
      }
      setToken("");
      setTurnstileKey(prev => prev + 1);
    }
  });

  const handleGenerate = () => {
    if (!description.trim()) return;
    setTestMatch(null);
    mutate({ description, language, explanationLanguage, token });
  };

  const handleCopy = () => {
    const safeResult = result as RegexResult;
    if (safeResult?.pattern) {
      navigator.clipboard.writeText(safeResult.pattern);
      toast.success("Regex copied to clipboard");
    }
  };

  const handleTest = () => {
    const safeResult = result as RegexResult;
    if (!safeResult?.pattern || !testString) return;

    try {
      // Only JS matching works client-side reliably for "JavaScript" language
      // For others, valid regex syntax might differ (e.g. named groups in Python vs JS)
      // We'll try to use JS RegExp for basic matching
      const regex = new RegExp(safeResult.pattern, safeResult.flags || '');
      setTestMatch(regex.test(testString));
    } catch (e: unknown) {
      console.error("Test error:", e);
      toast.error("Invalid regex for browser testing");
      setTestMatch(null);
    }
  };

  const getDisabledState = () => {
    if (isPending || !description) return true;
    if (!token && TURNSFILE_API_KEY) return true;

    return false;
  };

  const safeResult = result as RegexResult;

  return (
    <ToolLayout
      title="AI Regex Generator"
      description="Generate complex regular expressions instantly using AI. Describe what you want to match in any language."
      icon={Code}
      iconBgColor="bg-purple-100 dark:bg-purple-900/20"
      iconColor="text-purple-600 dark:text-purple-400"
      backHref="/developer"
      backLabel="Back to Developer Tools"

    >
      <div className="space-y-8">

        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              Describe Pattern
            </CardTitle>
            <CardDescription>
              Explain what text you want to match. You can use any language (English, Indonesia, etc).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="e.g. Cocokkan format tanggal Indonesia (DD-MM-YYYY)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-[100px]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Target Language</Label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="JavaScript">JavaScript</SelectItem>
                    <SelectItem value="Python">Python</SelectItem>
                    <SelectItem value="PHP">PHP</SelectItem>
                    <SelectItem value="Java">Java</SelectItem>
                    <SelectItem value="Go">Go</SelectItem>
                    <SelectItem value="Rust">Rust</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Explanation Language</Label>
                <Select value={explanationLanguage} onValueChange={setExplanationLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Indonesian">Indonesian</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                    <SelectItem value="German">German</SelectItem>
                    <SelectItem value="Japanese">Japanese</SelectItem>
                    <SelectItem value="Chinese">Chinese</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-center my-4">
              <TurnstileWidget key={turnstileKey} onVerify={setToken} />
            </div>

            <Button
              onClick={handleGenerate}
              disabled={getDisabledState()}
              className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all font-semibold h-12"
            >
              {isPending ? "Generating Pattern..." : "Generate Regex"}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        {safeResult && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="border-primary/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Result</span>
                  <Badge variant="outline">{language}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">

                {/* Pattern Display */}
                <div className="relative group">
                  <div className="absolute top-0 right-2">
                    <Button size="icon" variant="ghost" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <pre className="bg-muted p-4 pr-12 rounded-lg font-mono text-lg overflow-x-auto border-2 border-primary/10">
                    <code>{safeResult.pattern}</code>
                    {safeResult.flags && <span className="text-muted-foreground opacity-50 ml-1">{safeResult.flags}</span>}
                  </pre>
                </div>

                {/* Explanation */}
                {safeResult.explanation && (
                  <div className="bg-blue-50 dark:bg-blue-900/10 p-4 rounded-lg text-sm text-blue-900 dark:text-blue-200">
                    <p className="font-semibold mb-2">Explanation:</p>
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {safeResult.explanation}
                    </div>
                  </div>
                )}

                {/* Examples */}
                {safeResult.examples && safeResult.examples.length > 0 && (
                  <div className="space-y-2">
                    <Label>Generated Examples</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {safeResult.examples.map((ex: any, i: number) => (
                        <div key={i} className={`flex items-center gap-2 px-3 py-2 rounded border text-sm ${ex.match ? 'border-green-200 bg-green-50 dark:bg-green-900/10' : 'border-red-200 bg-red-50 dark:bg-red-900/10'}`}>
                          {ex.match ? <Check className="w-4 h-4 text-green-600" /> : <AlertCircle className="w-4 h-4 text-red-600" />}
                          <span className="truncate">{ex.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Interactive Tester (JS Only) */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Play className="h-4 w-4" /> Live Test
                </CardTitle>
              </CardHeader>
              <CardContent className="flex gap-4">
                <Input
                  placeholder="Type text to test pattern..."
                  value={testString}
                  onChange={(e) => {
                    setTestString(e.target.value);
                    setTestMatch(null);
                  }}
                />
                <Button onClick={handleTest} variant="secondary">Check</Button>
                {testMatch !== null && (
                  <div className={`flex items-center text-xs text-nowrap px-4 rounded font-medium ${testMatch ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {testMatch ? "Match" : "No Match"}
                  </div>
                )}
              </CardContent>
            </Card>

          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Natural Language Input",
              "Multi-language Support",
              "Instant Explanations",
              "Automatic Test Cases",
              "Copy & Paste Ready",
              "Pattern Validation"
            ]}
          />
          <Card>
            <CardHeader>
              <CardTitle>Tips</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>• Be specific about what to include AND exclude.</p>
              <p>• Mention if you need case-sensitivity.</p>
              <p>• specify formats (e.g. YYYY-MM-DD vs MM/DD/YYYY).</p>
            </CardContent>
          </Card>
        </div>

      </div>
    </ToolLayout>
  );
}
