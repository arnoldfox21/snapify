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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { BlogPost, Category, Tag } from "@/lib/api/blog";

interface PostFormProps {
  initialData?: Partial<BlogPost> & {
    title_id?: string;
    excerpt_id?: string;
    content_id?: string;
    meta_title?: string;
    meta_title_id?: string;
    meta_description?: string;
    meta_description_id?: string;
    tags?: string[];
  };
  isCustomEdit?: boolean;
}

export function PostForm({ initialData, isCustomEdit, type = 'blog' }: PostFormProps & { type?: 'blog' | 'news' }) {
  const { createPost, updatePost, categories, tags, isCreatingPost, isUpdatingPost, uploadImage, isUploading, generateBlogPost, generateNewsPost } = useAdminBlog(type);
  const router = useRouter();

  // Unified form data state
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    title_id: initialData?.title_id || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    excerpt_id: initialData?.excerpt_id || "",
    content: initialData?.content || "",
    content_id: initialData?.content_id || "",
    featured_image: initialData?.featured_image || "",
    status: initialData?.status || "draft",
    category_id: initialData?.category_id || "",
    tags: initialData?.tags || [] as string[],
    meta_title: initialData?.meta_title || "",
    meta_title_id: initialData?.meta_title_id || "",
    meta_description: initialData?.meta_description || "",
    meta_description_id: initialData?.meta_description_id || "",
    type: type // Set default type
  });
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>, lang: 'en' | 'id') => {
    const val = e.target.value;
    setFormData(prev => {
      const updates: Partial<typeof prev> = { [lang === 'en' ? 'title' : 'title_id']: val };
      // Only auto-generate slug from English title if slug is empty
      if (lang === 'en' && !prev.slug) {
        updates.slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      }
      return { ...prev, ...updates };
    });
  };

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
  const [aiLanguage, setAiLanguage] = useState("English"); // Kept for backwards compatibility if needed, but new logic generates both
  const [newsInput, setNewsInput] = useState(""); // For News generation
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateContent = async () => {
    setIsGenerating(true);
    try {
      let data;
      if (type === 'news') {
        if (!newsInput) return;
        data = await generateNewsPost(newsInput);
      } else {
        if (!aiTopic) return;
        data = await generateBlogPost(aiTopic, aiLanguage);
      }

      if (!data.success) throw new Error(data.error || "Failed to generate");

      const generated = data.data;

      setFormData(prev => ({
        ...prev,
        title: generated.title,
        title_id: generated.title_id || "", // Ensure we handle if backend doesn't return it yet (though it should)
        slug: generated.slug,
        excerpt: generated.excerpt,
        excerpt_id: generated.excerpt_id || "",
        content: generated.content,
        content_id: generated.content_id || "",
        meta_title: generated.meta_title,
        meta_title_id: generated.meta_title_id || "",
        meta_description: generated.meta_description,
        meta_description_id: generated.meta_description_id || "",
        tags: [] // Optional: could try to match returned tags string array to DB tag IDs if we wanted to be fancy, but complex.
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
        featured_image: imageUrl,
        type: type // Ensure type is enforced
      };

      if (initialData?.id && isCustomEdit) {
        await updatePost({ id: initialData.id, data: finalData });
      } else {
        await createPost(finalData);
      }

      router.push(type === 'news' ? "/admin/news" : "/admin/blog/posts");
    } catch (error) {
      console.error(error);
      toast.error("Failed to save post");
    }
  };

  const isSaving = isCreatingPost || isUpdatingPost || isUploading;

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={type === 'news' ? "/admin/news" : "/admin/blog/posts"}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">{initialData ? `Edit ${type === 'news' ? 'News' : 'Post'}` : `Create New ${type === 'news' ? 'News' : 'Post'}`}</h1>
      </div>

      <div className="grid gap-6 p-6 border rounded-lg bg-card shadow-sm">
        {/* AI Generation Toggle */}
        <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
          <div className="space-y-0.5">
            <Label className="text-base flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-indigo-500" />
              AI {type === 'news' ? 'Smart Create' : 'Auto-Generate'}
            </Label>
            <p className="text-sm text-muted-foreground">
              {type === 'news'
                ? "Generate a full news article (EN & ID) from a short summary or input."
                : "Automatically generate content based on a topic."}
            </p>
          </div>
          <Switch
            checked={showAiInput}
            onCheckedChange={setShowAiInput}
          />
        </div>

        {/* AI Input Section */}
        {showAiInput && (
          <div className="p-6 border rounded-lg bg-indigo-50/50 dark:bg-indigo-950/20 space-y-4 animate-in fade-in slide-in-from-top-4">
            {type === 'news' ? (
              <div className="space-y-2">
                <Label>News Content / Summary / Facts</Label>
                <Textarea
                  value={newsInput}
                  onChange={(e) => setNewsInput(e.target.value)}
                  placeholder="Paste your raw news content, improvements lists, or summary here..."
                  className="min-h-[120px]"
                />
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Topic / Title Idea</Label>
                  <Input
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="e.g. The Future of AI in Web Development"
                  />
                </div>
                {/* Language selection is less relevant now as we generate both, but keeping for blog specific if needed or hiding */}
                {/* Defaulting to English but prompt asks for both now */}
              </div>
            )}

            <Button
              type="button"
              onClick={handleGenerateContent}
              disabled={isGenerating || (type === 'news' ? !newsInput : !aiTopic)}
              className="w-full"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Bilingual Content...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate {type === 'news' ? 'News Article' : 'Blog Post'}
                </>
              )}
            </Button>
          </div>
        )}

        <Tabs defaultValue="en" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="en">English (Default)</TabsTrigger>
            <TabsTrigger value="id">Indonesian (Bahasa)</TabsTrigger>
          </TabsList>

          <TabsContent value="en" className="space-y-6">
            {/* English Fields */}
            <div className="space-y-2">
              <Label htmlFor="title">Title (EN)</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleTitleChange(e, 'en')}
                required
                placeholder="Enter post title in English"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt (EN)</Label>
              <Textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={e => setFormData({ ...formData, excerpt: e.target.value })}
                placeholder="Short summary in English..."
                className="h-20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content (EN)</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={e => setFormData({ ...formData, content: e.target.value })}
                className="min-h-[400px] font-mono text-sm"
                placeholder="<p>Write your content here...</p>"
              />
            </div>
            {/* SEO Metadata EN */}
            <div className="border rounded-md p-4 bg-muted/20">
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">SEO Settings (EN)</h3>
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
          </TabsContent>

          <TabsContent value="id" className="space-y-6">
            {/* Indonesian Fields */}
            <div className="space-y-2">
              <Label htmlFor="title_id">Title (ID)</Label>
              <Input
                id="title_id"
                value={formData.title_id}
                onChange={(e) => handleTitleChange(e, 'id')}
                placeholder="Judul artikel dalam Bahasa Indonesia"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="excerpt_id">Excerpt (ID)</Label>
              <Textarea
                id="excerpt_id"
                value={formData.excerpt_id}
                onChange={e => setFormData({ ...formData, excerpt_id: e.target.value })}
                placeholder="Ringkasan singkat dalam Bahasa Indonesia..."
                className="h-20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content_id">Content (ID)</Label>
              <Textarea
                id="content_id"
                value={formData.content_id}
                onChange={e => setFormData({ ...formData, content_id: e.target.value })}
                className="min-h-[400px] font-mono text-sm"
                placeholder="<p>Tulis konten anda di sini...</p>"
              />
            </div>
            {/* SEO Metadata ID */}
            <div className="border rounded-md p-4 bg-muted/20">
              <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground">SEO Settings (ID)</h3>
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="meta_title_id">Meta Title</Label>
                  <Input id="meta_title_id" value={formData.meta_title_id} onChange={e => setFormData({ ...formData, meta_title_id: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meta_desc_id">Meta Description</Label>
                  <Textarea id="meta_desc_id" value={formData.meta_description_id} onChange={e => setFormData({ ...formData, meta_description_id: e.target.value })} />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Universal Fields (Category, Slug, Image, Tags, Status) */}
        <div className="grid md:grid-cols-2 gap-8 pt-6 border-t">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input id="slug" value={formData.slug} onChange={e => setFormData({ ...formData, slug: e.target.value })} required />
              <p className="text-xs text-muted-foreground">URL is shared across languages.</p>
            </div>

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
                  {categories.map((cat: Category) => (
                    <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(val) => setFormData({ ...formData, status: val as 'draft' | 'published' })}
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

          <div className="space-y-6">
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
                </div>
              )}
            </div>

            {/* Tags Selection */}
            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2 p-4 border rounded-md bg-background min-h-[100px]">
                {tags.map((tag: Tag) => {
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
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4 border-t">
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={isSaving}>
            {isUploading ? 'Uploading Image...' : (isSaving ? 'Saving...' : (initialData ? 'Update' : 'Create'))}
          </Button>
        </div>
      </div>
    </form>
  );
}

