"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminConfig, useAdminAiModels, useAdminAiConfig } from "@/hooks/use-admin";
import { Bot, Save, RefreshCw, Trash2, Plus, CreditCard } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export default function AiConfigurationPage() {
  const { data: config, isLoading: isLoadingConfig } = useAdminConfig();
  const { models, isLoading: isLoadingModels, createModel, deleteModel, isCreating, isDeleting } = useAdminAiModels();
  const { keyInfo, isLoadingKeyInfo, updateSettings, isUpdating } = useAdminAiConfig();

  const [model, setModel] = useState("");
  const [newModel, setNewModel] = useState({ label: "", value: "" });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [apiKey, setApiKey] = useState("");

  const isInitialized = useRef(false);

  // Sync state when data is loaded
  useEffect(() => {
    if (config && config.ai_settings && !isInitialized.current) {
      setModel(config.ai_settings.model || "amazon/nova-2-lite-v1:free");
      isInitialized.current = true;
    }
  }, [config]);

  const handleSaveModel = async () => {
    await updateSettings({ model });
  };

  const handleUpdateKey = async () => {
    if (!apiKey.trim()) return;
    await updateSettings({ apiKey });
    setApiKey("");
  };

  const handlePresetChange = (value: string) => {
    setModel(value);
  };

  const handleAddModel = async () => {
    if (!newModel.label || !newModel.value) return;
    await createModel(newModel);
    setNewModel({ label: "", value: "" });
    setIsAddDialogOpen(false);
  };

  const handleDeleteModel = async (id: string) => {
    if (confirm("Are you sure you want to delete this model?")) {
      await deleteModel(id);
    }
  };

  if (isLoadingConfig || isLoadingModels || isLoadingKeyInfo) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Helper to format currency or numbers
  const formatLimit = (val: number | null) => {
    if (val === null) return "Unlimited";
    return `$${val.toFixed(2)}`;
  };

  const formatCredit = (val: number | null) => {
    if (val === null) return "0.00";
    return `$${val.toFixed(4)}`;
  };

  const keyData = keyInfo?.data;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Configuration</h1>
          <p className="text-muted-foreground mt-1">Configure AI model settings and manage OpenRouter API integration.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* API Key Status Card */}
        <Card className="md:col-span-2 border-l-4 border-l-primary shadow-lg overflow-hidden">
          <CardHeader className="bg-muted/10 pb-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              <CardTitle>OpenRouter Credit Status</CardTitle>
            </div>
            <CardDescription>Real-time usage and limit information for your OpenRouter key.</CardDescription>
          </CardHeader>
          <CardContent>
            {keyData ? (
              <div className="space-y-6">
                {/* Primary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Label</Label>
                    <p className="text-sm font-mono mt-1 truncate" title={keyData.label}>{keyData.label}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Credit Limit</Label>
                    <p className="text-2xl font-bold mt-1">{formatLimit(keyData.limit)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Remaining</Label>
                    <p className="text-2xl font-bold mt-1 text-green-600">{formatLimit(keyData.limit_remaining)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground text-xs uppercase tracking-wider">Total Usage</Label>
                    <p className="text-2xl font-bold mt-1">{formatCredit(keyData.usage)}</p>
                  </div>
                </div>

                <Separator />

                {/* Usage Breakdown */}
                <div>
                  <h4 className="text-sm font-medium mb-4">Usage Breakdown</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-muted/30 p-3 rounded-md">
                      <Label className="text-xs text-muted-foreground">Daily</Label>
                      <p className="text-lg font-semibold">{formatCredit(keyData.usage_daily)}</p>
                    </div>
                    <div className="bg-muted/30 p-3 rounded-md">
                      <Label className="text-xs text-muted-foreground">Weekly</Label>
                      <p className="text-lg font-semibold">{formatCredit(keyData.usage_weekly)}</p>
                    </div>
                    <div className="bg-muted/30 p-3 rounded-md">
                      <Label className="text-xs text-muted-foreground">Monthly</Label>
                      <p className="text-lg font-semibold">{formatCredit(keyData.usage_monthly)}</p>
                    </div>
                    <div className="bg-muted/30 p-3 rounded-md">
                      <Label className="text-xs text-muted-foreground">Is Free Tier?</Label>
                      <p className={`text-lg font-semibold ${keyData.is_free_tier ? 'text-amber-500' : 'text-blue-500'}`}>
                        {keyData.is_free_tier ? "Yes" : "No"}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Details */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Key Details</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 text-sm">
                    <div>
                      <span className="text-muted-foreground">Provisioning Key:</span>
                      <span className="ml-2 font-medium">{keyData.is_provisioning_key ? "Yes" : "No"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Include BYOK in Limit:</span>
                      <span className="ml-2 font-medium">{keyData.include_byok_in_limit ? "Yes" : "No"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Limit Reset:</span>
                      <span className="ml-2 font-medium">{keyData.limit_reset || "Never"}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expires At:</span>
                      <span className="ml-2 font-medium">{keyData.expires_at || "Never"}</span>
                    </div>
                  </div>
                </div>

                {/* Rate Limit Info (if needed/valid) */}
                {keyData.rate_limit && (
                  <div className="text-xs text-muted-foreground mt-2">
                    <p>Rate Limit: {keyData.rate_limit.requests === -1 ? "Unlimited" : keyData.rate_limit.requests} requests per {keyData.rate_limit.interval}</p>
                  </div>
                )}

              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground bg-muted/20 rounded-lg">
                Unable to fetch key status. Please check your API key.
              </div>
            )}

            <Separator className="my-6" />

            <div className="max-w-xl">
              <Label htmlFor="apiKey" className="mb-2 block">Update OpenRouter API Key</Label>
              <div className="flex gap-3">
                <Input
                  id="apiKey"
                  type="password"
                  placeholder="sk-or-..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="flex-1 font-mono"
                />
                <Button onClick={handleUpdateKey} disabled={isUpdating || !apiKey}>
                  {isUpdating ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Update Key
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                The key is stored securely in the database. Leave empty to keep the existing key.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Model Selection Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <CardTitle>Active Model</CardTitle>
            </div>
            <CardDescription>Select the active AI model for text generation.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="model-preset">Quick Select</Label>
              <Select onValueChange={handlePresetChange} value={models.some((m: any) => m.value === model) ? model : undefined}>
                <SelectTrigger id="model-preset">
                  <SelectValue placeholder="Select a model..." />
                </SelectTrigger>
                <SelectContent>
                  {models.map((m: any) => (
                    <SelectItem key={m.id} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="modelId" className="text-base font-medium">Model ID (Custom)</Label>
              <Input
                id="modelId"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="max-w-md font-mono"
                placeholder="vendor/model-name:free"
              />
            </div>

            <Button onClick={handleSaveModel} disabled={isUpdating} className="w-full mt-2">
              {isUpdating ? "Saving..." : "Save Model Settings"}
            </Button>
          </CardContent>
        </Card>

        {/* Model Management Card */}
        <Card className="row-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Manage Models</CardTitle>
              <CardDescription className="mt-1">Add or remove models from the preset list.</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Model</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Label</Label>
                    <Input
                      id="name"
                      placeholder="e.g. GPT-4o Mini"
                      value={newModel.label}
                      onChange={(e) => setNewModel({ ...newModel, label: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="value">Model ID</Label>
                    <Input
                      id="value"
                      placeholder="e.g. openai/gpt-4o-mini"
                      value={newModel.value}
                      onChange={(e) => setNewModel({ ...newModel, value: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleAddModel} disabled={isCreating}>Add Model</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Label</TableHead>
                    <TableHead className="w-[80px]">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {models.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center h-24 text-muted-foreground">
                        No models found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    models.map((m: any) => {
                      const isActive = m.value === model;
                      return (
                        <TableRow key={m.id} className={isActive ? "bg-muted/50" : ""}>
                          <TableCell className="font-medium">
                            <div className="flex flex-col">
                              <span>{m.label}</span>
                              <span className="text-[10px] text-muted-foreground font-mono">{m.value}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              onClick={() => handleDeleteModel(m.id)}
                              disabled={isDeleting}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
