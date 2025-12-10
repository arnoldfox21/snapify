"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminConfig, useAdminAiModels, useAdminAiConfig, useAdminAiProviders } from "@/hooks/use-admin";
import { Save, Trash2, Plus, CloudCog, Server, Eye, EyeOff } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

export default function AiConfigurationPage() {
  const configQuery = useAdminConfig();
  const modelsQuery = useAdminAiModels();
  const providersQuery = useAdminAiProviders();
  const aiConfigQuery = useAdminAiConfig();

  const isLoading = configQuery.isLoading || providersQuery.isLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <AiConfigContent
      config={configQuery.data}
      modelsData={modelsQuery}
      providersData={providersQuery}
      aiConfigData={aiConfigQuery}
    />
  );
}

function AiConfigContent({
  config,
  modelsData,
  providersData,
  aiConfigData
}: {
  config: any,
  modelsData: any,
  providersData: any,
  aiConfigData: any
}) {
  const { models, createModel, deleteModel, isCreating: isCreatingModel } = modelsData;
  const { providers, createProvider, updateProvider, deleteProvider, setActiveProvider, isCreating: isCreatingProvider } = providersData;
  const { updateSettings, isUpdating: isUpdatingSettings } = aiConfigData;

  // Initialize state from props - safe because this component is only mounted after data is loaded
  const active = providers.find((p: any) => p.is_active);
  const [activeProviderId, setActiveProviderId] = useState<string>(active?.id || "");
  const [apiKey, setApiKey] = useState(active?.api_key || "");
  const [baseUrl, setBaseUrl] = useState(active?.base_url || "");
  const [model, setModel] = useState(config?.ai_settings?.model || "amazon/nova-2-lite-v1:free");

  // Provider Form State
  const [isAddProviderOpen, setIsAddProviderOpen] = useState(false);
  const [newProvider, setNewProvider] = useState({ name: "", base_url: "", api_key: "", info_url: "" });
  const [showApiKey, setShowApiKey] = useState(false);

  // Model Form State
  const [newModel, setNewModel] = useState({ label: "", value: "" });
  const [isAddModelOpen, setIsAddModelOpen] = useState(false);

  // Derived state
  const activeProvider = providers?.find((p: any) => p.id === activeProviderId);
  const filteredModels = models?.filter((m: any) => m.provider_id === activeProviderId) || [];

  const handleProviderChange = async (providerId: string) => {
    await setActiveProvider(providerId);
    setActiveProviderId(providerId);

    // Update local inputs
    const provider = providers.find((p: any) => p.id === providerId);
    if (provider) {
      setApiKey(provider.api_key || "");
      setBaseUrl(provider.base_url || "");
    }
  };

  const handleSaveSettings = async () => {
    if (!activeProviderId) return;
    await updateProvider({
      id: activeProviderId,
      data: { api_key: apiKey, base_url: baseUrl }
    });
    // Also update global selected model if needed
    await updateSettings({ model });
  };

  const handleAddProvider = async () => {
    if (!newProvider.name || !newProvider.base_url) return;
    await createProvider(newProvider);
    setNewProvider({ name: "", base_url: "", api_key: "", info_url: "" });
    setIsAddProviderOpen(false);
  };

  const handleDeleteProvider = async (id: string) => {
    if (confirm("Are you sure? This will delete all associated models.")) {
      await deleteProvider(id);
      if (activeProviderId === id) setActiveProviderId("");
    }
  };

  const handleAddModel = async () => {
    if (!newModel.label || !newModel.value || !activeProviderId) return;
    await createModel({ ...newModel, provider_id: activeProviderId });
    setNewModel({ label: "", value: "" });
    setIsAddModelOpen(false);
  };

  const handleDeleteModel = async (id: string) => {
    if (confirm("Delete this model?")) {
      await deleteModel(id);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Service Configuration</h1>
          <p className="text-muted-foreground mt-1">Manage AI providers, API keys, and models.</p>
        </div>
        <Dialog open={isAddProviderOpen} onOpenChange={setIsAddProviderOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Provider
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New AI Provider</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Provider Name</Label>
                <Input value={newProvider.name} onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })} placeholder="e.g. My Custom LLM" />
              </div>
              <div className="grid gap-2">
                <Label>Base URL</Label>
                <Input value={newProvider.base_url} onChange={(e) => setNewProvider({ ...newProvider, base_url: e.target.value })} placeholder="https://api.example.com/v1" />
              </div>
              <div className="grid gap-2">
                <Label>API Key (Optional)</Label>
                <Input type="password" value={newProvider.api_key} onChange={(e) => setNewProvider({ ...newProvider, api_key: e.target.value })} />
              </div>
              <div className="grid gap-2">
                <Label>Info URL (Optional)</Label>
                <Input value={newProvider.info_url} onChange={(e) => setNewProvider({ ...newProvider, info_url: e.target.value })} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddProviderOpen(false)}>Cancel</Button>
              <Button onClick={handleAddProvider} disabled={isCreatingProvider}>Add Provider</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Provider List Sidebar */}
        <div className="md:col-span-4 lg:col-span-3 space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Server className="w-5 h-5" /> Providers
          </h3>
          <div className="space-y-2">
            {providers?.map((provider: any) => (
              <div
                key={provider.id}
                onClick={() => handleProviderChange(provider.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-all flex items-center justify-between group ${activeProviderId === provider.id
                  ? 'bg-primary/5 border-primary shadow-sm'
                  : 'bg-card hover:bg-muted/50'
                  }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className={`w-2 h-2 rounded-full ${provider.is_active ? 'bg-green-500' : 'bg-muted-foreground/30'}`} />
                  <span className="font-medium truncate">{provider.name}</span>
                </div>
                {activeProviderId !== provider.id && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                    onClick={(e) => { e.stopPropagation(); handleDeleteProvider(provider.id); }}
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                )}
              </div>
            ))}
            {providers.length === 0 && (
              <div className="text-center p-4 text-muted-foreground text-sm border border-dashed rounded-lg">
                No providers found.
              </div>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="md:col-span-8 lg:col-span-9 space-y-6">
          {activeProvider ? (
            <>
              {/* Active Provider Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2"><CloudCog className="w-5 h-5 text-primary" /> Provider Settings</span>
                    {activeProvider.is_active && <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-200">Active Service</Badge>}
                  </CardTitle>
                  <CardDescription>Configure connection details for {activeProvider.name}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Base URL</Label>
                    <Input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} className="font-mono" />
                  </div>
                  <div className="grid gap-2">
                    <Label>API Key</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          type={showApiKey ? "text" : "password"}
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          className="font-mono pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(!showApiKey)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                      <Button onClick={handleSaveSettings} disabled={isUpdatingSettings}>
                        <Save className="w-4 h-4 mr-2" /> Save
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Key info: <a href={activeProvider.info_url} target="_blank" className="text-primary hover:underline">{activeProvider.info_url || 'N/A'}</a>
                    </p>
                  </div>
                  {/* Selected Model for Global Use */}
                  <div className="grid gap-2 pt-2">
                    <Label>Default Generation Model</Label>
                    <Select value={model} onValueChange={(val) => { setModel(val); handleSaveSettings(); }}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a model..." />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredModels.map((m: any) => (
                          <SelectItem key={m.id} value={m.value}>{m.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">This model will be used for AI features powered by this provider.</p>
                  </div>
                </CardContent>
              </Card>

              {/* Models Table */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Provider Models</CardTitle>
                    <CardDescription>Manage available models for {activeProvider.name}</CardDescription>
                  </div>
                  <Dialog open={isAddModelOpen} onOpenChange={setIsAddModelOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm"><Plus className="w-4 h-4 mr-2" /> Add Model</Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Model to {activeProvider.name}</DialogTitle>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label>Friendly Name</Label>
                          <Input value={newModel.label} onChange={(e) => setNewModel({ ...newModel, label: e.target.value })} placeholder="e.g. GPT-4o" />
                        </div>
                        <div className="grid gap-2">
                          <Label>Model ID</Label>
                          <Input value={newModel.value} onChange={(e) => setNewModel({ ...newModel, value: e.target.value })} placeholder="model-id-string" />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button onClick={handleAddModel} disabled={isCreatingModel}>Add</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Label</TableHead>
                        <TableHead>Model ID</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredModels.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center h-24 text-muted-foreground">No models configured for this provider.</TableCell>
                        </TableRow>
                      ) : (
                        filteredModels.map((m: any) => (
                          <TableRow key={m.id}>
                            <TableCell className="font-medium">{m.label}</TableCell>
                            <TableCell className="font-mono text-xs text-muted-foreground">{m.value}</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon" className="hover:text-destructive" onClick={() => handleDeleteModel(m.id)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-[400px] border-2 border-dashed rounded-xl text-muted-foreground">
              <Server className="w-12 h-12 mb-4 opacity-20" />
              <p>Select a provider to configure settings</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
