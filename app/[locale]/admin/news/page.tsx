"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Plus, Trash, Eye, EyeOff, Calendar, AlertCircle } from "lucide-react";
import { useAdminNews } from "@/hooks/use-admin";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function NewsPage() {
  const { data: news = [], isLoading, createNews, isCreating, deleteNews, isDeleting } = useAdminNews();
  const [showForm, setShowForm] = useState(false);
  
  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this news item? This action cannot be undone.")) return;
    await deleteNews(id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createNews({ title, content, is_published: isPublished });
      setShowForm(false);
      setTitle("");
      setContent("");
      setIsPublished(true);
    } catch {
      // Error handled in hook (toast)
    }
  };

  if (isLoading) {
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
          <h1 className="text-3xl font-bold tracking-tight">News Management</h1>
          <p className="text-muted-foreground mt-1">Create, update, and remove news articles on your site.</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} size="lg">
          {showForm ? "Cancel" : <><Plus className="mr-2 h-4 w-4" /> Create New Post</>}
        </Button>
      </div>

      {showForm && (
        <Card className="border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle>Create News Post</CardTitle>
            <CardDescription>Fill in the details for your new announcement.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base">Title</Label>
                <Input 
                  id="title" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  required 
                  placeholder="e.g., Major Update v2.0 Released!"
                  className="text-lg"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content" className="text-base">Content</Label>
                <Textarea 
                  id="content" 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)} 
                  required 
                  placeholder="Write your news content here..."
                  className="min-h-[200px]"
                />
              </div>
              
              <div className="flex items-center gap-4 rounded-lg border p-4 bg-muted/30">
                 <div className="flex-1 space-y-0.5">
                  <Label htmlFor="published" className="text-base">Publication Status</Label>
                  <p className="text-sm text-muted-foreground">Publish immediately or save as draft.</p>
                </div>
                <div className="flex items-center gap-2">
                   <Label htmlFor="published" className="text-sm font-normal">
                    {isPublished ? "Published" : "Draft"}
                   </Label>
                   <Switch 
                    id="published" 
                    checked={isPublished} 
                    onCheckedChange={setIsPublished}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button type="submit" disabled={isCreating}>
                  {isCreating ? "Creating..." : "Create Post"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Separator className="my-6" />

      <div className="grid gap-6">
        {news.map((item: any) => (
          <Card key={item.id} className="group transition-colors hover:border-primary/50">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                 <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                       <h3 className="text-xl font-semibold leading-tight group-hover:text-primary transition-colors">{item.title}</h3>
                       <div className="flex items-center gap-2 ml-4 shrink-0">
                         {item.is_published ? (
                          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                            <Eye className="h-3.5 w-3.5" /> Published
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400">
                            <EyeOff className="h-3.5 w-3.5" /> Draft
                          </span>
                        )}
                       </div>
                    </div>
                    
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{item.content}</p>
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-4 pt-4 border-t border-border/50">
                      <Calendar className="h-3.5 w-3.5" />
                      Created: {new Date(item.created_at).toLocaleDateString()} at {new Date(item.created_at).toLocaleTimeString()}
                    </div>
                 </div>

                 <div className="flex md:flex-col justify-end gap-2 shrink-0 md:border-l pl-0 md:pl-6">
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => handleDelete(item.id)}
                      disabled={isDeleting}
                      className="w-full md:w-auto"
                    >
                      <Trash className="h-4 w-4 mr-2" /> Delete
                    </Button>
                 </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {news.length === 0 && !showForm && (
          <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-lg bg-muted/20">
            <div className="p-4 rounded-full bg-muted mb-4">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold">No news items found</h3>
            <p className="text-muted-foreground max-w-sm mt-2 mb-6">Start by creating a new post to update your users about the latest changes.</p>
            <Button onClick={() => setShowForm(true)} variant="outline">Create your first post</Button>
          </div>
        )}
      </div>
    </div>
  );
}
