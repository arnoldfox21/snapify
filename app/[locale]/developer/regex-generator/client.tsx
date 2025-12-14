'use client';

import { useState } from "react";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { ArrowLeft, Wand2, Copy, Check, X, Play, Terminal, BookOpen, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";

export default function RegexGeneratorPage() {
  const { t } = useTranslation('regex-generator');
  const { t: tCommon } = useTranslation('common');
  const [description, setDescription] = useState("");
  const [regex, setRegex] = useState("");
  const [explanation, setExplanation] = useState("");
  const [testString, setTestString] = useState("");
  const [isMatch, setIsMatch] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState<string>("");

  const handleGenerate = async () => {
    if (!description.trim() || !token) return;

    setLoading(true);
    setRegex("");
    setExplanation("");

    try {
      const response = await fetch('/api/developer/generate-regex', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description,
          token
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || t('error.generation_failed'));
      }

      setRegex(data.regex);
      setExplanation(data.explanation);
    } catch (error) {
      console.error('Generation error:', error);
      toast.error(error instanceof Error ? error.message : t('error.generation_failed'));
    } finally {
      setLoading(false);
    }
  };

  const handleTest = () => {
    try {
      // Remove slashes from start and end if present, and flags
      const cleanRegex = regex.replace(/^\/|\/[gimuy]*$/g, '');
      const flags = regex.match(/\/[gimuy]*$/)?.[0]?.replace('/', '') || '';

      const re = new RegExp(cleanRegex, flags);
      setIsMatch(re.test(testString));
    } catch (e) {
      setIsMatch(false);
      toast.error(t('error.test_error'));
    }
  };

  const handleCopyExplanation = () => {
    navigator.clipboard.writeText(explanation);
    toast.success(tCommon('toasts.copied') || "Copied to clipboard");
  };

  const handleCopyRegex = () => {
    navigator.clipboard.writeText(regex);
    toast.success(tCommon('toasts.copied') || "Copied to clipboard");
  };

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={Wand2}
      iconBgColor="bg-purple-100 dark:bg-purple-900/20"
      iconColor="text-purple-600 dark:text-purple-400"
      backHref="/developer"
      backLabel={tCommon('nav.developer')}
    >
      <div className="space-y-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>{t('form.title')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>{t('description')}</Label>
                  <Textarea
                    placeholder={t('form.placeholder')}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="min-h-[100px]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>{t('form.target_language')}</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="php">PHP</option>
                      <option value="java">Java</option>
                      <option value="golang">Go</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>{t('form.explanation_language')}</Label>
                    <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                      <option value="english">English</option>
                      <option value="indonesia">Bahasa Indonesia</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <TurnstileWidget onVerify={setToken} />
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!description || loading || !token}
                  className="w-full bg-linear-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      {t('form.generating')}
                    </>
                  ) : (
                    <>
                      <Wand2 className="mr-2 h-4 w-4" />
                      {t('form.generate_button')}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {regex && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="border-purple-200 dark:border-purple-900 bg-purple-50/50 dark:bg-purple-900/10">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {t('result.title')}
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={handleCopyRegex}>
                          <Copy className="h-4 w-4 mr-2" />
                          {tCommon('actions.copy') || "Copy"}
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="font-mono bg-background p-4 rounded-lg border text-lg break-all">
                      {regex}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {t('result.explanation')}
                      <Button variant="ghost" size="sm" onClick={handleCopyExplanation}>
                        <Copy className="h-4 w-4 mr-2" />
                        {t('result.copy_explanation')}
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose dark:prose-invert max-w-none">
                      <p className="whitespace-pre-line">{explanation}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Play className="h-5 w-5" />
                      {t('test.title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-4">
                      <Input
                        value={testString}
                        onChange={(e) => setTestString(e.target.value)}
                        placeholder={t('test.placeholder')}
                      />
                      <Button onClick={handleTest} variant="secondary">
                        {t('test.check_button')}
                      </Button>
                    </div>
                    {isMatch !== null && (
                      <div className={`flex items-center gap-2 p-3 rounded-lg ${isMatch ? 'bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                          : 'bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                        }`}>
                        {isMatch ? (
                          <>
                            <Check className="h-4 w-4" />
                            <span className="font-medium">{t('test.match')}</span>
                          </>
                        ) : (
                          <>
                            <X className="h-4 w-4" />
                            <span className="font-medium">{t('test.no_match')}</span>
                          </>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            <FeatureCard
              features={tCommon('tool_details.regex_generator.features', { returnObjects: true }) as string[]}
            />
          </div>

          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {t('cheatsheet.title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1 w-1 bg-purple-500 rounded-full" />
                    {t('cheatsheet.anchors')}
                  </h3>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">^</span>
                      <span className="text-muted-foreground">Start of string</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">$</span>
                      <span className="text-muted-foreground">End of string</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">\b</span>
                      <span className="text-muted-foreground">Word boundary</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1 w-1 bg-purple-500 rounded-full" />
                    {t('cheatsheet.quantifiers')}
                  </h3>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">*</span>
                      <span className="text-muted-foreground">0 or more</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">+</span>
                      <span className="text-muted-foreground">1 or more</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">?</span>
                      <span className="text-muted-foreground">0 or 1</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1 w-1 bg-purple-500 rounded-full" />
                    {t('cheatsheet.classes')}
                  </h3>
                  <div className="space-y-2 font-mono text-sm">
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">\d</span>
                      <span className="text-muted-foreground">Digit</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">\w</span>
                      <span className="text-muted-foreground">Word char</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">\s</span>
                      <span className="text-muted-foreground">Whitespace</span>
                    </div>
                    <div className="flex justify-between items-center bg-muted/50 p-2 rounded">
                      <span className="text-purple-600 dark:text-purple-400">.</span>
                      <span className="text-muted-foreground">Any char</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
