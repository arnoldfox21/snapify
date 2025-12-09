"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAdminBlog } from "@/hooks/use-admin";
import { useRouter } from "next/navigation";
import { ArrowLeft, Wand2, Loader2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface PostFormProps {
  initialData?: any;
  isCustomEdit?: boolean;
}

export function PostForm({ initialData, isCustomEdit }: PostFormProps) {
  const { createPost, updatePost, categories, tags, isCreatingPost, isUpdatingPost, uploadImage, isUploading, generateBlogPost } = useAdminBlog();
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    content: initialData?.content || "",
    featured_image: initialData?.featured_image || "",
    status: initialData?.status || "draft",
    category_id: initialData?.category_id || "",
    tags: initialData?.tags || [],
    meta_title: initialData?.meta_title || "",
    meta_description: initialData?.meta_description || ""
  });

  // Removed useEffect as state is seeded from props

  // Auto-generate slug from title if slug is empty
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData(prev => ({
      ...prev,
      title,
      slug: !prev.slug ? title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : prev.slug
    }));
  };

  // Toggle tag selection
  const toggleTag = (tagId: string) => {
    setFormData(prev => {
      const currentTags = prev.tags || [];
      if (currentTags.includes(tagId)) {
        return { ...prev, tags: currentTags.filter((id: string) => id !== tagId) };
      } else {
        return { ...prev, tags: [...currentTags, tagId] };
      }
    });
  };

  // AI Generation State
  const [showAiInput, setShowAiInput] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [aiLanguage, setAiLanguage] = useState("English");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateContent = async () => {
    if (!aiTopic) return;
    setIsGenerating(true);
    try {
      const data = await generateBlogPost(aiTopic, aiLanguage);
      if (!data.success) throw new Error(data.error || "Failed to generate");

      const generated = data.data;

      setFormData(prev => ({
        ...prev,
        title: generated.title,
        slug: generated.slug,
        excerpt: generated.excerpt,
        content: generated.content,
        meta_title: generated.meta_title,
        meta_description: generated.meta_description,
        tags: []
      }));

      toast.success("Content generated successfully!");
      setShowAiInput(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate content");
    } finally {
      setIsGenerating(false);
    }
  };


  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setSelectedFile(file);

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);
    setFormData(prev => ({ ...prev, featured_image: previewUrl }));
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setFormData(prev => ({ ...prev, featured_image: "" }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.category_id) {
      toast.error("Please select a category");
      return;
    }

    try {
      let imageUrl = formData.featured_image;

      // If there's a new file selected, upload it first
      if (selectedFile) {
        const result = await uploadImage(selectedFile);
        imageUrl = result.url;
      }

      const finalData = {
        ...formData,
        featured_image: imageUrl
      };

      if (initialData && isCustomEdit) {
        await updatePost({ id: initialData.id, data: finalData });
      } else {
        await createPost(finalData);
      }
      router.push("/admin/blog/posts");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save post");
    }
  };

  const isSaving = isCreatingPost || isUpdatingPost || isUploading;
  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <Link href="/admin/blog/posts">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">{initialData ? 'Edit Post' : 'Create New Post'}</h1>
      </div>

      <div className="grid gap-6 p-6 border rounded-lg bg-card">
        {/* AI Generation Toggle */}
        <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
          <div className="space-y-0.5">
            <Label className="text-base">AI Auto-Generate</Label>
            <p className="text-sm text-muted-foreground">Automatically generate content based on a topic.</p>
          </div>
          <Switch
            checked={showAiInput}
            onCheckedChange={setShowAiInput}
          />
        </div>

        {/* AI Input Section */}
        {showAiInput && (
          <div className="p-4 border rounded-lg bg-indigo-50/50 space-y-4 animate-in fade-in slide-in-from-top-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Topic / Title Idea</Label>
                <Input
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="e.g. The Future of AI in Web Development"
                />
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Select value={aiLanguage} onValueChange={setAiLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Indonesian">Indonesian</SelectItem>
                    <SelectItem value="Spanish">Spanish</SelectItem>
                    <SelectItem value="French">French</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              type="button"
              onClick={handleGenerateContent}
              disabled={isGenerating || !aiTopic}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Content...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Post Content
                </>
              )}
            </Button>
          </div>
        )}

        {/* Title & Slug */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" value={formData.title} onChange={handleTitleChange} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug (URL)</Label>
            <Input id="slug" value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })} required />
          </div>
        </div>

        {/* Category & Status */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category_id}
              onValueChange={(val) => setFormData({ ...formData, category_id: val })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat: any) => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Manage categories in blog settings</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(val) => setFormData({ ...formData, status: val })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tags Selection */}
        <div className="space-y-2">
          <Label>Tags</Label>
          <div className="flex flex-wrap gap-2 p-4 border rounded-md bg-background">
            {tags.map((tag: any) => {
              const isSelected = formData.tags?.includes(tag.id);
              return (
                <Badge
                  key={tag.id}
                  variant={isSelected ? "default" : "outline"}
                  className="cursor-pointer hover:opacity-80 select-none"
                  onClick={() => toggleTag(tag.id)}
                >
                  {tag.name}
                </Badge>
              );
            })}
            {tags.length === 0 && <span className="text-sm text-muted-foreground">No tags available. Create tags first.</span>}
          </div>
          <p className="text-xs text-muted-foreground">Manage tags in blog settings</p>
        </div>

        {/* Excerpt */}
        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <Textarea
            id="excerpt"
            value={formData.excerpt}
            onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
            placeholder="Short summary for preview cards..."
            className="h-20"
          />
        </div>

        {/* Featured Image */}
        <div className="space-y-2">
          <Label htmlFor="image">Featured Image</Label>
          <Input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="cursor-pointer"
            disabled={isSaving}
          />

          {formData.featured_image && (
            <div className="mt-4 relative group w-fit">
              <div className="relative rounded-md overflow-hidden border">
                <img
                  src={formData.featured_image}
                  alt="Preview"
                  className="h-48 w-auto object-cover"
                />
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleRemoveImage}
              >
                Remove
              </Button>
              <p className="text-xs text-muted-foreground mt-1 truncate max-w-[300px]">{formData.featured_image}</p>
            </div>
          )}
        </div>

        {/* Content - Rich Text Editor Replacement (Textarea for now) */}
        <div className="space-y-2">
          <Label htmlFor="content">Content (HTML Support)</Label>
          <Textarea
            id="content"
            value={formData.content}
            onChange={e => setFormData({ ...formData, content: e.target.value })}
            className="min-h-[400px] font-mono text-sm"
            placeholder="<p>Write your content here...</p>"
          />
          <p className="text-xs text-muted-foreground">Pro-tip: You can write HTML directly.</p>
        </div>

        {/* SEO Metadata */}
        <div className="border-t pt-6 mt-2">
          <h3 className="font-semibold mb-4">SEO Settings</h3>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="meta_title">Meta Title</Label>
              <Input id="meta_title" value={formData.meta_title} onChange={e => setFormData({ ...formData, meta_title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="meta_desc">Meta Description</Label>
              <Textarea id="meta_desc" value={formData.meta_description} onChange={e => setFormData({ ...formData, meta_description: e.target.value })} />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={isSaving}>
            {isUploading ? 'Uploading Image...' : (isSaving ? 'Saving...' : (initialData ? 'Update Post' : 'Create Post'))}
          </Button>
        </div>
      </div>
    </form>
  );
}

