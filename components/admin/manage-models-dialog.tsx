"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Plus, Settings } from "lucide-react";

interface Model {
  id: string;
  provider_id: string;
  label: string;
  value: string;
}

interface ManageModelsDialogProps {
  providerId: string;
  providerName: string;
  models: Model[];
  onCreateModel: (model: { provider_id: string; label: string; value: string }) => Promise<any>;
  onDeleteModel: (id: string) => Promise<any>;
}

export function ManageModelsDialog({
  providerId,
  providerName,
  models,
  onCreateModel,
  onDeleteModel
}: ManageModelsDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  // Filter models for this provider only
  const providerModels = models.filter(m => m.provider_id === providerId);

  const handleAdd = async () => {
    if (!newLabel || !newValue) return;
    setIsAdding(true);
    try {
      await onCreateModel({
        provider_id: providerId,
        label: newLabel,
        value: newValue
      });
      setNewLabel("");
      setNewValue("");
    } catch (e) {
      console.error(e);
    } finally {
      setIsAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this model?")) {
      await onDeleteModel(id);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Settings className="w-4 h-4" />
          Manage Models
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Manage Models for {providerName}</DialogTitle>
          <DialogDescription>
            Add or remove custom models for this provider.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <Label>Add New Model</Label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                placeholder="Label (e.g. GPT-4)"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
              />
              <Input
                placeholder="Value (e.g. gpt-4)"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
              />
            </div>
            <Button onClick={handleAdd} disabled={!newLabel || !newValue || isAdding} className="w-full">
              {isAdding ? "Adding..." : <><Plus className="w-4 h-4 mr-2" /> Add Model</>}
            </Button>
          </div>

          <div className="border-t pt-4">
            <Label className="mb-2 block">Existing Models</Label>
            <div className="max-h-[300px] overflow-y-auto space-y-2 pr-1">
              {providerModels.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No models found.</p>
              ) : (
                providerModels.map(model => (
                  <div key={model.id} className="flex items-center justify-between p-2 rounded-md border bg-muted/20">
                    <div className="flex flex-col text-sm">
                      <span className="font-medium">{model.label}</span>
                      <span className="text-muted-foreground text-xs">{model.value}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(model.id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
