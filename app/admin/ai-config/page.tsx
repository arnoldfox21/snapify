"use client";

import { useState, useMemo } from "react";
import { Key, Copy, RefreshCw, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { Base64 } from 'js-base64';
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";

export default function Base64Page() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");

  const { downloadFile, isDownloading } = useFileDownloader();

  const detectedMimeType = useMemo(() => {
    // Check output first (for Encode flow)
    if (outputText.trim().startsWith('data:')) {
      const match = outputText.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
      return match ? match[1] : null;
    }
    // Check input (for Decode flow)
    if (inputText.trim().startsWith('data:')) {
      const match = inputText.match(/data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+).*,.*/);
      return match ? match[1] : null;
    }
    return null;
  }, [outputText, inputText]);

  const handleConvert = (action: 'encode' | 'decode') => {
    try {
      let result = '';
      if (action === 'encode') {
        result = Base64.encode(inputText);
      } else {
        // Remove whitespace and newlines
        let cleanInput = inputText.trim().replace(/[\n\r\s]/g, '');

        // Remove data: prefix if present
        if (cleanInput.startsWith('data:')) {
          const commaIndex = cleanInput.indexOf(',');
          if (commaIndex !== -1) {
            cleanInput = cleanInput.substring(commaIndex + 1);
          }
        }

        if (!Base64.isValid(cleanInput)) {
          throw new Error("Invalid Base64 string");
        }

        try {
          result = Base64.decode(cleanInput);
        } catch {
          // Fallback for binary data that might not be valid UTF-8 string
          // js-base64 tries to decode to string, if that fails we might have binary
          result = `[Binary Data detected]\n\nThis content contains binary data and might not be displayable as plain text.\n\nYou can Preview it above or Download it below.`;
        }
      }
      setOutputText(result);
    } catch {
      setOutputText(action === 'encode' ? "Error: Unable to encode text" : "Error: Invalid Base64 string");
    }
  };

  const encodeBase64 = () => handleConvert('encode');
  const decodeBase64 = () => handleConvert('decode');

  const handleCopy = () => {
    navigator.clipboard.writeText(outputText);
  };

  const handleSwap = () => {
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleClear = () => {
    setInputText("");
    setOutputText("");
  };

  const handleDownload = async () => {
    // If preview available, download that source
    if (detectedMimeType) {
      const source = outputText.startsWith('data:') ? outputText : inputText;
      if (source.startsWith('data:')) {
        const extMatch = detectedMimeType.split('/')[1];
        let extension = "txt";
        if (extMatch) extension = extMatch.split('+')[0];
        await downloadFile(source, `decoded_file.${extension}`);
        return;
      }
    }

    // Fallback text download
    if (!outputText) return; // Only download if there's output text
    const blob = new Blob([outputText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    await downloadFile(url, "decoded_text.txt");
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout
      title="Base64 Converter"
      description="Encode and decode Base64 strings safely in your browser. Supports text, images, and files with instant preview."
      icon={Key}
      backHref="/developer"
      backLabel="Back to Developer Tools"
    >
      <div className="space-y-8">

        <div className="max-w-4xl mx-auto space-y-8">
          <FeatureCard
            features={[
              "Secure Client-side Processing",
              "UTF-8 Encoding/Decoding Support",
              "Instant Base64 Verification",
              "Media Preview (Images, Audio, Video)",
              "One-click Copy & Download",
              "Handles Large Strings",
              "Format Detection"
            ]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}      modelsData={modelsQuery}
      providersData={providersQuery}
      aiConfigData={aiConfigQuery}
      updateConfig={configQuery.updateConfig}
      refetchConfig={configQuery.refetch}
    />
  );
}

interface ProviderDraft {
  api_key: string;
  base_url: string;
  model: string;
  is_active: boolean;
}

function AiConfigContent({
  config,
  modelsData,
  providersData,
  aiConfigData,
  updateConfig,
  refetchConfig
}: {
  config: any,
  modelsData: any,
  providersData: any,
  aiConfigData: any,
  updateConfig: (data: any) => Promise<any>,
  refetchConfig: () => void
}) {
  const { models } = modelsData;
  const { providers, updateProvider, setActiveProvider } = providersData;
  const { testConnection, isTesting } = aiConfigData;

  const aiProviderConfigs = useMemo(() => config.ai_provider_config || {}, [config]);

  const activeProviderInDb = useMemo(() => providers.find((p: any) => p.is_active), [providers]);
  const [viewedProviderId, setViewedProviderId] = useState<string>("");

  useEffect(() => {
    if (!viewedProviderId && providers.length > 0) {
      setViewedProviderId(activeProviderInDb?.id || providers[0].id);
    }
  }, [providers, activeProviderInDb, viewedProviderId]);

  const [drafts, setDrafts] = useState<Record<string, ProviderDraft>>({});

  useEffect(() => {
    if (providers.length > 0) {
      setDrafts(prev => {
        const next = { ...prev };
        providers.forEach((p: any) => {
          if (!next[p.id]) {
            next[p.id] = {
              api_key: p.api_key || "",
              base_url: p.base_url || "",
              model: aiProviderConfigs[p.id]?.model || "",
              is_active: p.is_active || false
            };
          }
        });
        return next;
      });
    }
  }, [providers, aiProviderConfigs]);

  const currentDraft = drafts[viewedProviderId];

  const updateDraft = (key: keyof ProviderDraft, value: any) => {
    setDrafts(prev => ({
      ...prev,
      [viewedProviderId]: { ...prev[viewedProviderId], [key]: value }
    }));
  };

  const [showApiKey, setShowApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState("settings");

  const [testPrompt, setTestPrompt] = useState("Hello! Can you hear me?");
  const [testResult, setTestResult] = useState<any>(null);

  const viewedProvider = providers.find((p: any) => p.id === viewedProviderId);
  const filteredModels = models?.filter((m: any) => m.provider_id === viewedProviderId) || [];

  const handleSave = async () => {
    if (!currentDraft || !viewedProvider) return;
    try {
      await updateProvider({
        id: viewedProviderId,
        data: {
          api_key: currentDraft.api_key,
          base_url: currentDraft.base_url
        }
      });

      if (currentDraft.is_active && !viewedProvider.is_active) {
        await setActiveProvider(viewedProviderId);
      } else if (!currentDraft.is_active && viewedProvider.is_active) {
        await updateProvider({
          id: viewedProviderId,
          data: { is_active: false }
        });
      }

      await updateConfig({
        ai_provider_config: {
          ...aiProviderConfigs,
          [viewedProviderId]: { model: currentDraft.model }
        }
      });

      toast.success("Settings saved successfully");
      refetchConfig();
    } catch (e: any) {
      toast.error("Failed to save settings: " + (e.message || "Unknown error"));
    }
  };

  const handleTest = async () => {
    if (!currentDraft) return;
    setTestResult(null);
    try {
      const result = await testConnection({
        apiKey: currentDraft.api_key,
        baseUrl: currentDraft.base_url,
        model: currentDraft.model
      } as any);
      setTestResult(result);
    } catch (e: any) {
      setTestResult({ success: false, message: e.message || "Test call failed" });
    }
  };

  if (!viewedProvider) return null;

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[calc(100vh-100px)] gap-4 md:gap-6">
      <div className="w-full md:w-64 flex-shrink-0 flex flex-col gap-2 border-b md:border-b-0 md:border-r pb-4 md:pb-0 pr-0 md:pr-6">
        <div className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-primary" /> Providers
        </div>
        {providers.map((p: any) => (
          <button
            key={p.id}
            onClick={() => setViewedProviderId(p.id)}
            className={`flex items-center justify-between p-3 rounded-lg border text-sm transition-all text-left ${
              viewedProviderId === p.id
                ? "bg-primary/10 border-primary ring-1 ring-primary/20"
                : "hover:bg-muted bg-card border-transparent"
            }`}
          >
            <span className="font-medium truncate">{p.name}</span>
            {p.is_active && (
              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200 text-[10px] px-1 py-0 h-5">
                Active
              </Badge>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Bot className="w-8 h-8 text-primary" />
              {viewedProvider.name}
            </h2>
            <p className="text-muted-foreground text-sm">Configure connection and model settings</p>
          </div>
          <div className="flex items-center gap-3 bg-card p-3 rounded-lg border shadow-sm">
            <div className="flex flex-col items-end mr-1">
              <span className="text-sm font-medium">Enable AI Service</span>
              <span className="text-xs text-muted-foreground">{currentDraft?.is_active ? "Currently Active" : "Currently Inactive"}</span>
            </div>
            <Switch checked={currentDraft?.is_active} onCheckedChange={(val) => updateDraft("is_active", val)} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 md:inline-flex w-full md:w-auto mb-6">
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings2 className="w-4 h-4" /> Configuration
              </TabsTrigger>
              <TabsTrigger value="test" className="flex items-center gap-2">
                <Zap className="w-4 h-4" /> Test Playground
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Settings</CardTitle>
                  <CardDescription>Enter your API credentials. These are stored securely.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Base URL</Label>
                    <Input
                      value={currentDraft?.base_url || ""}
                      onChange={(e) => updateDraft("base_url", e.target.value)}
                      className="font-mono"
                      placeholder="https://api.example.com/v1"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>API Key</Label>
                    <div className="relative">
                      <Input
                        type={showApiKey ? "text" : "password"}
                        value={currentDraft?.api_key || ""}
                        onChange={(e) => updateDraft("api_key", e.target.value)}
                        className="font-mono pr-10"
                        placeholder="sk-..."
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      See{" "}
                      <a href={viewedProvider.info_url || "#"} target="_blank" className="text-primary hover:underline">
                        provider documentation
                      </a>{" "}
                      for keys.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Model Selection</CardTitle>
                      <CardDescription>Choose the default model to use for this provider.</CardDescription>
                    </div>
                    <ManageModelsDialog
                      providerId={viewedProviderId}
                      providerName={viewedProvider.name}
                      models={models || []}
                      onCreateModel={modelsData.createModel}
                      onDeleteModel={modelsData.deleteModel}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2">
                    <Label>Selected Model</Label>
                    <Select value={currentDraft?.model || ""} onValueChange={(val) => updateDraft("model", val)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model..." />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredModels.map((m: any) => (
                          <SelectItem key={m.id} value={m.value}>
                            <span className="font-medium">{m.label}</span>
                            <span className="ml-2 text-muted-foreground text-xs">({m.value})</span>
                          </SelectItem>
                        ))}
                        {filteredModels.length === 0 && (
                          <div className="p-2 text-sm text-muted-foreground text-center">No models configured</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="test" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Test</CardTitle>
                  <CardDescription>Validate your settings before saving.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Test Prompt</Label>
                    <Textarea
                      value={testPrompt}
                      onChange={(e) => setTestPrompt(e.target.value)}
                      placeholder="Type something to send..."
                      rows={3}
                    />
                  </div>

                  {testResult && (
                    <div
                      className={`p-4 rounded-lg border ${
                        testResult.success ? "bg-green-500/10 border-green-200" : "bg-red-500/10 border-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        {testResult.success ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        <span className={testResult.success ? "text-green-700" : "text-red-700"}>
                          {testResult.success ? "Connection Successful" : "Connection Failed"}
                        </span>
                      </div>
                      {testResult.message && <p className="text-sm text-muted-foreground mb-2">{testResult.message}</p>}
                      {testResult.response && (
                        <div className="bg-background/50 p-3 rounded border text-xs font-mono whitespace-pre-wrap">
                          {testResult.response}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button onClick={handleTest} disabled={isTesting || !currentDraft?.api_key}>
                    {isTesting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Testing...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" /> Run Test
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-4 pt-4 border-t flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            {currentDraft?.is_active !== viewedProvider.is_active && (
              <span className="flex items-center gap-1 text-amber-600">
                <AlertCircle className="w-4 h-4" /> Activation state changed
              </span>
            )}
          </div>
          <Button onClick={handleSave} size="lg" className="min-w-[150px] self-end md:self-auto">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}      modelsData={modelsQuery}
      providersData={providersQuery}
      aiConfigData={aiConfigQuery}
      updateConfig={configQuery.updateConfig}
      refetchConfig={configQuery.refetch}
    />
  );
}

interface ProviderDraft {
  api_key: string;
  base_url: string;
  model: string;
  is_active: boolean;
}

function AiConfigContent({
  config,
  modelsData,
  providersData,
  aiConfigData,
  updateConfig,
  refetchConfig
}: {
  config: any,
  modelsData: any,
  providersData: any,
  aiConfigData: any,
  updateConfig: (data: any) => Promise<any>,
  refetchConfig: () => void
}) {
  const { models } = modelsData;
  const { providers, updateProvider, setActiveProvider } = providersData;
  const { testConnection, isTesting } = aiConfigData;

  const aiProviderConfigs = useMemo(() => {
    try {
      return config.ai_provider_config || {};
    } catch {
      return {};
    }
  }, [config]);

  const activeProviderInDb = useMemo(() => providers.find((p: any) => p.is_active), [providers]);
  const [viewedProviderId, setViewedProviderId] = useState<string>("");

  useEffect(() => {
    if (!viewedProviderId && providers.length > 0) {
      setViewedProviderId(activeProviderInDb?.id || providers[0].id);
    }
  }, [providers, activeProviderInDb, viewedProviderId]);

  const [drafts, setDrafts] = useState<Record<string, ProviderDraft>>({});

  useEffect(() => {
    if (providers.length > 0) {
      setDrafts(prev => {
        const next = { ...prev };
        providers.forEach((p: any) => {
          if (!next[p.id]) {
            const savedModel = aiProviderConfigs[p.id]?.model || "";
            next[p.id] = {
              api_key: p.api_key || "",
              base_url: p.base_url || "",
              model: savedModel,
              is_active: p.is_active || false
            };
          }
        });
        return next;
      });
    }
  }, [providers, aiProviderConfigs]);

  const currentDraft = drafts[viewedProviderId];
  const updateDraft = (key: keyof ProviderDraft, value: any) => {
    setDrafts(prev => ({
      ...prev,
      [viewedProviderId]: { ...prev[viewedProviderId], [key]: value }
    }));
  };

  const [showApiKey, setShowApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState("settings");

  const [testPrompt, setTestPrompt] = useState("Hello! Can you hear me?");
  const [testResult, setTestResult] = useState<any>(null);

  const viewedProvider = providers.find((p: any) => p.id === viewedProviderId);
  const filteredModels = models?.filter((m: any) => m.provider_id === viewedProviderId) || [];

  const handleSave = async () => {
    if (!currentDraft || !viewedProvider) return;

    try {
      await updateProvider({
        id: viewedProviderId,
        data: {
          api_key: currentDraft.api_key,
          base_url: currentDraft.base_url
        }
      });

      if (currentDraft.is_active && !viewedProvider.is_active) {
        await setActiveProvider(viewedProviderId);
      } else if (!currentDraft.is_active && viewedProvider.is_active) {
        await updateProvider({
          id: viewedProviderId,
          data: { is_active: false }
        });
      }

      const nextProviderConfig = {
        ...aiProviderConfigs,
        [viewedProviderId]: { model: currentDraft.model }
      };

      await updateConfig({
        ai_provider_config: nextProviderConfig
      });

      toast.success("Settings saved successfully");
      refetchConfig();
    } catch (e: any) {
      toast.error("Failed to save settings: " + (e.message || "Unknown error"));
    }
  };

  const handleTest = async () => {
    if (!currentDraft) return;
    setTestResult(null);
    try {
      const result = await testConnection({
        apiKey: currentDraft.api_key,
        baseUrl: currentDraft.base_url,
        model: currentDraft.model
      } as any);
      setTestResult(result);
    } catch (e: any) {
      setTestResult({ success: false, message: e.message || "Test call failed" });
    }
  };

  if (!viewedProvider) return null;

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[calc(100vh-100px)] gap-4 md:gap-6">
      <div className="w-full md:w-64 flex-shrink-0 flex flex-col gap-2 border-b md:border-b-0 md:border-r pb-4 md:pb-0 pr-0 md:pr-6">
        <div className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-primary" /> Providers
        </div>
        {providers.map((p: any) => (
          <button
            key={p.id}
            onClick={() => setViewedProviderId(p.id)}
            className={`flex items-center justify-between p-3 rounded-lg border text-sm transition-all text-left ${viewedProviderId === p.id
              ? 'bg-primary/10 border-primary ring-1 ring-primary/20'
              : 'hover:bg-muted bg-card border-transparent'
              }`}
          >
            <span className="font-medium truncate">{p.name}</span>
            {p.is_active && (
              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200 text-[10px] px-1 py-0 h-5">
                Active
              </Badge>
            )}
          </button>
        ))}
      </div>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Bot className="w-8 h-8 text-primary" />
              {viewedProvider.name}
            </h2>
            <p className="text-muted-foreground text-sm">Configure connection and model settings</p>
          </div>
          <div className="flex items-center gap-3 bg-card p-3 rounded-lg border shadow-sm">
            <div className="flex flex-col items-end mr-1">
              <span className="text-sm font-medium">Enable AI Service</span>
              <span className="text-xs text-muted-foreground">{currentDraft?.is_active ? "Currently Active" : "Currently Inactive"}</span>
            </div>
            <Switch
              checked={currentDraft?.is_active}
              onCheckedChange={(val) => updateDraft('is_active', val)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-2 md:inline-flex w-full md:w-auto mb-6">
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings2 className="w-4 h-4" /> Configuration
              </TabsTrigger>
              <TabsTrigger value="test" className="flex items-center gap-2">
                <Zap className="w-4 h-4" /> Test Playground
              </TabsTrigger>
            </TabsList>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Settings</CardTitle>
                  <CardDescription>Enter your API credentials. These are stored securely.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Base URL</Label>
                    <Input
                      value={currentDraft?.base_url || ""}
                      onChange={(e) => updateDraft('base_url', e.target.value)}
                      className="font-mono"
                      placeholder="https://api.example.com/v1"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>API Key</Label>
                    <div className="relative">
                      <Input
                        type={showApiKey ? "text" : "password"}
                        value={currentDraft?.api_key || ""}
                        onChange={(e) => updateDraft('api_key', e.target.value)}
                        className="font-mono pr-10"
                        placeholder="sk-..."
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      See <a href={viewedProvider.info_url || "#"} target="_blank" className="text-primary hover:underline">provider documentation</a> for keys.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Model Selection</CardTitle>
                      <CardDescription>Choose the default model to use for this provider.</CardDescription>
                    </div>
                    <ManageModelsDialog
                      providerId={viewedProviderId}
                      providerName={viewedProvider.name}
                      models={models || []}
                      onCreateModel={modelsData.createModel}
                      onDeleteModel={modelsData.deleteModel}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2">
                    <Label>Selected Model</Label>
                    <Select
                      value={currentDraft?.model || ""}
                      onValueChange={(val) => updateDraft('model', val)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model..." />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredModels.map((m: any) => (
                          <SelectItem key={m.id} value={m.value}>
                            <span className="font-medium">{m.label}</span>
                            <span className="ml-2 text-muted-foreground text-xs">({m.value})</span>
                          </SelectItem>
                        ))}
                        {filteredModels.length === 0 && (
                          <div className="p-2 text-sm text-muted-foreground text-center">No models configured</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="test" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Test</CardTitle>
                  <CardDescription>Validate your settings before saving.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Test Prompt</Label>
                    <Textarea
                      value={testPrompt}
                      onChange={(e) => setTestPrompt(e.target.value)}
                      placeholder="Type something to send..."
                      rows={3}
                    />
                  </div>

                  {testResult && (
                    <div className={`p-4 rounded-lg border ${testResult.success ? 'bg-green-500/10 border-green-200' : 'bg-red-500/10 border-red-200'}`}>
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        {testResult.success ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        <span className={testResult.success ? 'text-green-700' : 'text-red-700'}>
                          {testResult.success ? 'Connection Successful' : 'Connection Failed'}
                        </span>
                      </div>
                      {testResult.message && <p className="text-sm text-muted-foreground mb-2">{testResult.message}</p>}
                      {testResult.response && (
                        <div className="bg-background/50 p-3 rounded border text-xs font-mono whitespace-pre-wrap">
                          {testResult.response}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button onClick={handleTest} disabled={isTesting || !currentDraft?.api_key}>
                    {isTesting ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Testing...</>
                    ) : (
                      <><Play className="w-4 h-4 mr-2" /> Run Test</>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-4 pt-4 border-t flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-sm text-muted-foreground">
            {currentDraft?.is_active !== viewedProvider.is_active && (
              <span className="flex items-center gap-1 text-amber-600">
                <AlertCircle className="w-4 h-4" /> Activation state changed
              </span>
            )}
          </div>
          <Button onClick={handleSave} size="lg" className="min-w-[150px] self-end md:self-auto">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
        }      config={configQuery.data}
      modelsData={modelsQuery}
      providersData={providersQuery}
      aiConfigData={aiConfigQuery}
      updateConfig={configQuery.updateConfig}
      refetchConfig={configQuery.refetch}
    />
  );
}

interface ProviderDraft {
  api_key: string;
  base_url: string;
  model: string;
  is_active: boolean;
}

function AiConfigContent({
  config,
  modelsData,
  providersData,
  aiConfigData,
  updateConfig,
  refetchConfig
}: {
  config: any,
  modelsData: any,
  providersData: any,
  aiConfigData: any,
  updateConfig: (data: any) => Promise<any>,
  refetchConfig: () => void
}) {
  const { models } = modelsData;
  const { providers, updateProvider, setActiveProvider } = providersData;
  const { testConnection, isTesting } = aiConfigData;

  // Global Config Key for Per-Provider Models
  // Structure: { [providerId]: { model: "..." } }
  const aiProviderConfigs = useMemo(() => {
    try {
      return config.ai_provider_config || {};
    } catch {
      return {};
    }
  }, [config]);

  // View State
  // Default to the active provider, or the first one
  const activeProviderInDb = useMemo(() => providers.find((p: any) => p.is_active), [providers]);
  const [viewedProviderId, setViewedProviderId] = useState<string>("");

  useEffect(() => {
    if (!viewedProviderId && providers.length > 0) {
      setViewedProviderId(activeProviderInDb?.id || providers[0].id);
    }
  }, [providers, activeProviderInDb, viewedProviderId]);

  // Draft State: Map of providerId -> Settings
  const [drafts, setDrafts] = useState<Record<string, ProviderDraft>>({});

  // Initialize Drafts when providers change (only for missing ones to preserve edits)
  useEffect(() => {
    if (providers.length > 0) {
      setDrafts(prev => {
        const next = { ...prev };
        providers.forEach((p: any) => {
          if (!next[p.id]) {
            const savedModel = aiProviderConfigs[p.id]?.model || "";
            next[p.id] = {
              api_key: p.api_key || "",
              base_url: p.base_url || "",
              model: savedModel,
              is_active: p.is_active || false
            };
          }
        });
        return next;
      });
    }
  }, [providers, aiProviderConfigs]);

  const currentDraft = drafts[viewedProviderId];
  const updateDraft = (key: keyof ProviderDraft, value: any) => {
    setDrafts(prev => ({
      ...prev,
      [viewedProviderId]: { ...prev[viewedProviderId], [key]: value }
    }));
  };

  // UI State
  const [showApiKey, setShowApiKey] = useState(false);
  const [activeTab, setActiveTab] = useState("settings");

  // Test State
  const [testPrompt, setTestPrompt] = useState("Hello! Can you hear me?");
  const [testResult, setTestResult] = useState<any>(null);

  // Computed
  const viewedProvider = providers.find((p: any) => p.id === viewedProviderId);
  const filteredModels = models?.filter((m: any) => m.provider_id === viewedProviderId) || [];

  const handleSave = async () => {
    if (!currentDraft || !viewedProvider) return;

    try {
      // 1. Update Provider Basic Info
      await updateProvider({
        id: viewedProviderId,
        data: {
          api_key: currentDraft.api_key,
          base_url: currentDraft.base_url
        }
      });

      // 2. Handle Activation Logic
      if (currentDraft.is_active && !viewedProvider.is_active) {
        // User wants to enable this provider
        await setActiveProvider(viewedProviderId);
      } else if (!currentDraft.is_active && viewedProvider.is_active) {
        // User wants to disable the currently active provider
        await updateProvider({
          id: viewedProviderId,
          data: { is_active: false }
        });
      }

      // 3. Save Per-Provider Model Choice
      const nextProviderConfig = {
        ...aiProviderConfigs,
        [viewedProviderId]: { model: currentDraft.model }
      };

      await updateConfig({
        ai_provider_config: nextProviderConfig
      });

      toast.success("Settings saved successfully");
      refetchConfig(); // Refresh global config to sync new saved models
    } catch (e: any) {
      console.error(e);
      toast.error("Failed to save settings: " + (e.message || "Unknown error"));
    }
  };

  const handleTest = async () => {
    if (!currentDraft) return;
    setTestResult(null);
    try {
      const result = await testConnection({
        api_key: currentDraft.api_key, // Passed as snake_case in interface but mapped in hook/backend?
        // Wait, hook logic: mutationFn takes { api_key ... }
        // Backend controller: req.body -> settings
        // Service: settings.apiKey (CAMEL CASE expected!)

        // We must map it here to be safe if backend service expects camelCase apiKey
        // Actually, let's look at use-admin.ts hook I wrote:
        // mutationFn: async (settings: { api_key: string ... }) => post(..., settings)
        // So I send snake_case to backend.
        // Backend controller receives snake_case.
        // Service expects camelCase apiKey (this._getClient({ apiKey: ... }))

        // So I need to send camelCase 'apiKey' to backend or service must handle snake_case.
        // EASIEST FIX: Send 'apiKey' (camelCase) from here, and update hook type definition if needed or just cast.
        // Let's send both to be safe or just apiKey.

        apiKey: currentDraft.api_key, // Send camelCase for Service compatibility
        baseUrl: currentDraft.base_url, // Send camelCase for Service compatibility
        model: currentDraft.model
      } as any);
      setTestResult(result);
    } catch (e: any) {
      setTestResult({ success: false, message: e.message || "Test call failed" });
    }
  };

  if (!viewedProvider) return null;

  return (
    <div className="flex flex-col md:flex-row h-auto md:h-[calc(100vh-100px)] gap-6">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 flex flex-col gap-2 border-b md:border-b-0 md:border-r pb-6 md:pb-0 pr-0 md:pr-6">
        <div className="font-semibold text-lg mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-primary" /> Providers
        </div>
        {providers.map((p: any) => (
          <button
            key={p.id}
            onClick={() => setViewedProviderId(p.id)}
            className={`flex items-center justify-between p-3 rounded-lg border text-sm transition-all text-left ${viewedProviderId === p.id
              ? 'bg-primary/10 border-primary ring-1 ring-primary/20'
              : 'hover:bg-muted bg-card border-transparent'
              }`}
          >
            <span className="font-medium truncate">{p.name}</span>
            {p.is_active && (
              <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200 text-[10px] px-1 py-0 h-5">
                Active
              </Badge>
            )}
          </button>
        ))}
        {providers.length === 0 && (
          <div className="text-muted-foreground text-sm italic p-2">No providers found</div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-visible md:overflow-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Bot className="w-8 h-8 text-primary" />
              {viewedProvider.name}
            </h2>
            <p className="text-muted-foreground text-sm">Configure connection and model settings</p>
          </div>
          <div className="flex items-center justify-between w-full sm:w-auto gap-3 bg-card p-3 rounded-lg border shadow-sm">
            <div className="flex flex-col items-end mr-1">
              <span className="text-sm font-medium">Enable AI Service</span>
              <span className="text-xs text-muted-foreground">{currentDraft?.is_active ? "Currently Active" : "Currently Inactive"}</span>
            </div>
            <Switch
              checked={currentDraft?.is_active}
              onCheckedChange={(val) => updateDraft('is_active', val)}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-visible md:overflow-y-auto pr-0 md:pr-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings2 className="w-4 h-4" /> Configuration
              </TabsTrigger>
              <TabsTrigger value="test" className="flex items-center gap-2">
                <Zap className="w-4 h-4" /> Test Playground
              </TabsTrigger>
            </TabsList>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Settings</CardTitle>
                  <CardDescription>
                    Enter your API credentials. These are stored securely.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Base URL</Label>
                    <Input
                      value={currentDraft?.base_url || ""}
                      onChange={(e) => updateDraft('base_url', e.target.value)}
                      className="font-mono"
                      placeholder="https://api.example.com/v1"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label>API Key</Label>
                    <div className="relative">
                      <Input
                        type={showApiKey ? "text" : "password"}
                        value={currentDraft?.api_key || ""}
                        onChange={(e) => updateDraft('api_key', e.target.value)}
                        className="font-mono pr-10"
                        placeholder="sk-..."
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      See <a href={viewedProvider.info_url || "#"} target="_blank" className="text-primary hover:underline">provider documentation</a> for keys.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Model Selection</CardTitle>
                      <CardDescription>
                        Choose the default model to use for this provider.
                      </CardDescription>
                    </div>
                    <ManageModelsDialog
                      providerId={viewedProviderId}
                      providerName={viewedProvider.name}
                      models={models || []}
                      onCreateModel={modelsData.createModel}
                      onDeleteModel={modelsData.deleteModel}
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2">
                    <Label>Selected Model</Label>
                    <Select
                      value={currentDraft?.model || ""}
                      onValueChange={(val) => updateDraft('model', val)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model..." />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredModels.map((m: any) => (
                          <SelectItem key={m.id} value={m.value}>
                            <span className="font-medium">{m.label}</span>
                            <span className="ml-2 text-muted-foreground text-xs">({m.value})</span>
                          </SelectItem>
                        ))}
                        {filteredModels.length === 0 && (
                          <div className="p-2 text-sm text-muted-foreground text-center">No models configured</div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Test Tab */}
            <TabsContent value="test" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Connection Test</CardTitle>
                  <CardDescription>Validate your settings before saving.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Test Prompt</Label>
                    <Textarea
                      value={testPrompt}
                      onChange={(e) => setTestPrompt(e.target.value)}
                      placeholder="Type something to send..."
                      rows={3}
                    />
                  </div>

                  {testResult && (
                    <div className={`p-4 rounded-lg border ${testResult.success ? 'bg-green-500/10 border-green-200' : 'bg-red-500/10 border-red-200'}`}>
                      <div className="flex items-center gap-2 font-semibold mb-1">
                        {testResult.success ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        )}
                        <span className={testResult.success ? 'text-green-700' : 'text-red-700'}>
                          {testResult.success ? 'Connection Successful' : 'Connection Failed'}
                        </span>
                      </div>
                      {testResult.message && <p className="text-sm text-muted-foreground mb-2">{testResult.message}</p>}
                      {testResult.response && (
                        <div className="bg-background/50 p-3 rounded border text-xs font-mono whitespace-pre-wrap">
                          {testResult.response}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
                <CardFooter>
                  <Button onClick={handleTest} disabled={isTesting || !currentDraft?.api_key}>
                    {isTesting ? (
                      <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Testing...</>
                    ) : (
                      <><Play className="w-4 h-4 mr-2" /> Run Test</>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Global Action Bar */}
        <div className="mt-4 pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground w-full sm:w-auto text-center sm:text-left">
            {currentDraft?.is_active !== viewedProvider.is_active && (
              <span className="flex items-center justify-center sm:justify-start gap-1 text-amber-600">
                <AlertCircle className="w-4 h-4" /> Activation state changed
              </span>
            )}
          </div>
          <Button onClick={handleSave} size="lg" className="w-full sm:w-auto min-w-[150px]">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}
