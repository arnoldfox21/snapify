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
import { getImageUrl } from "@/lib/utils";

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
  const { createPost, updatePost, categories, tags, isCreatingPost, isUpdatingPost, uploadImage, isUploading, generateBlogPost, translateBlogPost, generateNewsPost, createTag } = useAdminBlog(type);
  const router = useRouter();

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
    type: type
  });
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>, lang: 'en' | 'id') => {
    const val = e.target.value;
    setFormData(prev => {
      const updates: Partial<typeof prev> = { [lang === 'en' ? 'title' : 'title_id']: val };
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

  const [showAiInput, setShowAiInput] = useState(false);
  const [aiTopic, setAiTopic] = useState("");
  const [aiContentInput, setAiContentInput] = useState("");
  const [aiLanguage, setAiLanguage] = useState("English");
  const [newsInput, setNewsInput] = useState("");
  const [generationStep, setGenerationStep] = useState<'idle' | 'generating' | 'translating'>('idle');

  const [isGenerating, setIsGenerating] = useState(false);

  const [newTagName, setNewTagName] = useState("");
  const [isAddingTag, setIsAddingTag] = useState(false);

  const handleAddTag = async () => {
    if (!newTagName.trim()) return;
    setIsAddingTag(true);
    try {
      await createTag(newTagName);
      setNewTagName("");
      toast.success("Tag added!");
    } catch (e) {
      console.error(e);
    } finally {
      setIsAddingTag(false);
    }
  };


  const handleGenerateContent = async () => {
    setIsGenerating(true);
    setGenerationStep('generating');
    try {
      let mainData: any;

      if (type === 'news') {
        if (!newsInput) return;
        // News generation might still be monolithic for now unless we refactor it too.
        // Assuming news stays as is or follows similar pattern later.
        const data = await generateNewsPost(newsInput);
        if (!data.success) throw new Error(data.error || "Failed to generate news");
        mainData = data.data;
      } else {
        if (!aiTopic && !aiContentInput) return;

        // Step 1: Generate English Content (skip translation)
        const data = await generateBlogPost(aiTopic, aiContentInput, aiLanguage, true); // true = skipTranslation
        if (!data.success) throw new Error(data.error || "Failed to generate content");

        mainData = data.data;

        // Immediately update state with English content
        setFormData(prev => ({
          ...prev,
          title: mainData.title,
          slug: mainData.slug,
          excerpt: mainData.excerpt,
          content: mainData.content,
          meta_title: mainData.meta_title,
          meta_description: mainData.meta_description,
          // Clear ID fields initially
          title_id: "", excerpt_id: "", content_id: "", meta_title_id: "", meta_description_id: "",
          tags: []
        }));

        toast.success("English content generated! Translating now...");

        // Step 2: Translate to Indonesian
        setGenerationStep('translating');
        const translationData = await translateBlogPost(mainData);

        if (!translationData.success) {
          toast.error("Translation failed, but English content is saved.");
        } else {
          const finalData = translationData.data;
          setFormData(prev => ({
            ...prev,
            // Merge translation fields
            title_id: finalData.title_id || "",
            excerpt_id: finalData.excerpt_id || "",
            content_id: finalData.content_id || "",
            meta_title_id: finalData.meta_title_id || "",
            meta_description_id: finalData.meta_description_id || "",
          }));
          toast.success("Content generated and translated successfully!");
        }
      }

      setShowAiInput(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate content");
    } finally {
      setIsGenerating(false);
      setGenerationStep('idle');
    }
  };

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setSelectedFile(file);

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

      if (selectedFile) {
        const result = await uploadImage(selectedFile);
        imageUrl = result.url;
      }

      const finalData = {
        ...formData,
        featured_image: imageUrl,
        type: type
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

  const handlePreview = () => {
    // 1. Resolve Category Name
    const category = categories.find((c: Category) => c.id === formData.category_id);

    // 2. Resolve Tag Names
    const selectedTags = tags.filter((t: Tag) => formData.tags.includes(t.id));

    // 3. Construct Preview Object
    // Check if we are in ID tab or EN tab? 
    // Usually preview shows the current language being edited, 
    // but the unified preview component expects one title/content.
    // Let's detect active tab or just preview English by default unless ID is explicitly requested?
    // Better: Allow previewing both? For simplicity, let's Preview based on the 'en' data for now, 
    // or maybe we should pass both and let the preview page handle locale? 
    // The previous preview page uses 'post.title' directly.
    // Let's construct a "rendered" version.

    // Simple approach: Preview "English" version as base, or maybe check a hidden state for active tab?
    // Since we don't track active tab in state, let's just preview the English version.
    // Or we could try to guess. Let's stick to 'title' and 'content' from formData keys.

    const previewData = {
      post: {
        title: formData.title,
        content: formData.content,
        // If user wants to preview Indonesian, they might expect that. 
        // For now, let's stick to English fields mapping to the preview component's expectations.
        excerpt: formData.excerpt,
        featured_image: formData.featured_image,
        published_at: new Date().toISOString(),
        categories: category ? { id: category.id, name: category.name } : undefined,
        tags: selectedTags.map((t: Tag) => ({ id: t.id, name: t.name }))
      },
      allCategories: categories // Pass all categories for the sidebar in preview
    };

    localStorage.setItem("adminBlogPreview", JSON.stringify(previewData));

    // Open in new tab
    window.open("/admin/blog/preview", "_blank");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={type === 'news' ? "/admin/news" : "/admin/blog/posts"}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">{initialData ? `Edit ${type === 'news' ? 'News' : 'Post'}` : `Create New ${type === 'news' ? 'News' : 'Post'}`}</h1>

        <div className="ml-auto flex gap-2">
          <Button type="button" variant="secondary" onClick={handlePreview}>
            Preview
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
          <Button type="submit" disabled={isSaving}>
            {isUploading ? 'Uploading Image...' : (isSaving ? 'Saving...' : (initialData ? 'Update' : 'Create'))}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 p-6 border rounded-lg bg-card shadow-sm">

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
              <Tabs defaultValue="topic" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="topic">By Topic</TabsTrigger>
                  <TabsTrigger value="content">By Content (Rewrite/Expand)</TabsTrigger>
                </TabsList>

                <TabsContent value="topic" className="space-y-2">
                  <Label>Topic / Title Idea</Label>
                  <Input
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="e.g. The Future of AI in Web Development"
                  />
                </TabsContent>

                <TabsContent value="content" className="space-y-2">
                  <Label>Draft Content / Notes</Label>
                  <Textarea
                    value={aiContentInput}
                    onChange={(e) => setAiContentInput(e.target.value)}
                    placeholder="Paste your rough draft, bullet points, or existing content here to be rewritten..."
                    className="min-h-[120px]"
                  />
                </TabsContent>
              </Tabs>
            )}

            <Button
              type="button"
              onClick={handleGenerateContent}
              disabled={
                isGenerating ||
                (type === 'news' ? !newsInput : (!aiTopic && !aiContentInput))
              }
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
            {generationStep === 'translating' && (
              <p className="text-xs text-center text-muted-foreground animate-pulse">
                Step 2/2: Translating content to Indonesian...
              </p>
            )}
          </div>
        )}

        <Tabs defaultValue="en" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="en">English (Default)</TabsTrigger>
            <TabsTrigger value="id">Indonesian (Bahasa)</TabsTrigger>
          </TabsList>

          <TabsContent value="en" className="space-y-6">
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
                className="min-h-[400px] max-h-[500px] font-mono text-sm"
                placeholder="<p>Write your content here...</p>"
              />
            </div>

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
                className="min-h-[400px] max-h-[500px] font-mono text-sm"
                placeholder="<p>Tulis konten anda di sini...</p>"
              />
            </div>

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
                      src={getImageUrl(formData.featured_image)}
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

            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2 p-4 border rounded-md bg-background min-h-[100px] content-start">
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
              <div className="flex gap-2 mt-2">
                <Input
                  placeholder="Add new tag..."
                  value={newTagName}
                  onChange={(e) => setNewTagName(e.target.value)}
                  className="h-8 text-sm"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  onClick={handleAddTag}
                  disabled={isAddingTag || !newTagName.trim()}
                >
                  {isAddingTag ? <Loader2 className="w-3 h-3 animate-spin" /> : "Add"}
                </Button>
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
    </form >
  );
}
