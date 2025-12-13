"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash, Plus } from "lucide-react";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import adminApi from "@/lib/admin-api";

export default function TagsPage() {
  const queryClient = useQueryClient();
  const { data: tags = [], isLoading } = useQuery({
    queryKey: ['admin', 'tags'],
    queryFn: async () => {
      const { data } = await adminApi.get("/tags");
      return data;
    }
  });

  const createMutation = useMutation({
    mutationFn: async (tags: any[]) => {
      await adminApi.post("/tags", tags);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'tags'] });
      toast.success("Tags created");
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`/tags/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'tags'] });
      toast.success("Tag deleted");
    }
  });

  const [inputName, setInputName] = useState("");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputName) return;

    const names = inputName.split(',').map(n => n.trim()).filter(n => n.length > 0);
    if (names.length === 0) return;

    const tagsToCreate = names.map(name => ({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    }));

    createMutation.mutate(tagsToCreate);
    setInputName("");
  };

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading tags...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tags</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add Tags</CardTitle>
          <p className="text-sm text-muted-foreground">Separate multiple tags with commas (e.g. &quot;tech, news, ai&quot;)</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="flex gap-4 items-end">
            <div className="space-y-2 flex-1">
              <Label>Tag Names</Label>
              <Input
                value={inputName}
                onChange={e => setInputName(e.target.value)}
                placeholder="e.g. Technology, Coding, NextJS"
              />
            </div>
            {/* Slug input removed as requested */}
            <Button type="submit"><Plus className="w-4 h-4 mr-2" /> Add</Button>
          </form>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag: any) => (
          <div key={tag.id} className="bg-secondary text-secondary-foreground pl-3 pr-1 py-1 rounded-full flex items-center gap-1 group">
            <div className="flex flex-col leading-none py-1">
              <span className="font-medium">{tag.name}</span>
              <span className="text-[10px] text-muted-foreground opacity-50">{tag.slug}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 rounded-full hover:bg-destructive/20 hover:text-destructive"
              onClick={() => { if (confirm("Delete?")) deleteMutation.mutate(tag.id) }}
            >
              <Trash className="w-3 h-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
