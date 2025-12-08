"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminConfig, useAdminAiModels } from "@/hooks/use-admin";
import { Bot, Save, RefreshCw, Trash2, Plus } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function AiConfigurationPage() {
  const { data: config, isLoading: isLoadingConfig, updateConfig, isUpdating } = useAdminConfig();
  const { models, isLoading: isLoadingModels, createModel, deleteModel, isCreating, isDeleting } = useAdminAiModels();

  const [model, setModel] = useState("");
  const [newModel, setNewModel] = useState({ label: "", value: "" });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Sync state when data is loaded
  useEffect(() => {
    if (config && config.ai_settings) {
      setModel(config.ai_settings.model || "amazon/nova-2-lite-v1:free");
    }
  }, [config]);

  const handleSave = () => {
    const updates = {
      ai_settings: {
        model: model
      }
    };
    updateConfig(updates);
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

  if (isLoadingConfig || isLoadingModels) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Configuration</h1>
          <p className="text-muted-foreground mt-1">Configure AI model settings and manage available models.</p>
        </div>
        <Button onClick={handleSave} disabled={isUpdating} size="lg" className="shadow-sm">
          {isUpdating ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {isUpdating ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      <div className="grid gap-6">
        {/* Model Selection Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <CardTitle>Active Model</CardTitle>
            </div>
            <CardDescription>Select the active AI model for the application.</CardDescription>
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
              <p className="text-xs text-muted-foreground">
                Current active model ID. You can manually edit this or pick from the list above.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Model Management Card */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Manage Models</CardTitle>
              <CardDescription className="mt-1">Add or remove models from the quick select list.</CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Model
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Model</DialogTitle>
                  <DialogDescription>
                    Add a new AI model to the preset list.
                  </DialogDescription>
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
                  <Button onClick={handleAddModel} disabled={isCreating}>
                    {isCreating ? "Adding..." : "Add Model"}
                  </Button>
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
                    <TableHead>Model ID</TableHead>
                    <TableHead className="w-[100px]">Status</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {models.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center h-24 text-muted-foreground">
                        No models found. Add one to get started.
                      </TableCell>
                    </TableRow>
                  ) : (
                    models.map((m: any) => {
                      const isActive = m.value === model;
                      return (
                        <TableRow key={m.id} className={isActive ? "bg-muted/50" : ""}>
                          <TableCell className="font-medium">
                            {m.label}
                            {isActive && <span className="ml-2 text-xs text-green-600 font-bold">(Current)</span>}
                          </TableCell>
                          <TableCell className="font-mono text-xs">{m.value}</TableCell>
                          <TableCell>
                            {isActive ? (
                              <Button size="sm" variant="secondary" disabled className="h-7 text-xs bg-green-100 text-green-800 hover:bg-green-100 opacity-100">
                                Active
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="default" // Primary action
                                className="h-7 text-xs"
                                disabled={isUpdating}
                                onClick={() => {
                                  setModel(m.value);
                                  const updates = { ai_settings: { model: m.value } };
                                  updateConfig(updates);
                                }}
                              >
                                Set Active
                              </Button>
                            )}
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
