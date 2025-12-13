"use client";

import { useAdminBlog } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash, Plus } from "lucide-react";
import { useState } from "react";

export default function CategoriesPage() {
  const { categories, createCategory, deleteCategory, isLoadingCategories } = useAdminBlog();
  const [newCat, setNewCat] = useState({ name: "", slug: "", description: "" });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCat.name) return;

    // Auto-slug if empty
    const slug = newCat.slug || newCat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    await createCategory({ ...newCat, slug });
    setNewCat({ name: "", slug: "", description: "" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    await deleteCategory(id);
  };

  if (isLoadingCategories) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Categories</h1>

      <Card>
        <CardHeader>
          <CardTitle>Add New Category</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={newCat.name}
                  onChange={e => setNewCat({ ...newCat, name: e.target.value })}
                  placeholder="e.g. Technology"
                />
              </div>
              <div className="space-y-2">
                <Label>Slug</Label>
                <Input
                  value={newCat.slug}
                  onChange={e => setNewCat({ ...newCat, slug: e.target.value })}
                  placeholder="e.g. technology"
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input
                  value={newCat.description}
                  onChange={e => setNewCat({ ...newCat, description: e.target.value })}
                  placeholder="Optional description"
                />
              </div>
            </div>
            <Button type="submit"><Plus className="w-4 h-4 mr-2" /> Create Category</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {categories.map((cat: any) => (
          <Card key={cat.id}>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{cat.name}</h3>
                <p className="text-sm text-muted-foreground">{cat.slug}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(cat.id)}>
                <Trash className="w-4 h-4 text-red-500" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
