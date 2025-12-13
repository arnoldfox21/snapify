"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

export default function CommentGeneratorPage() {
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [language, setLanguage] = useState("English");

  const mutation = useMutation({
    mutationFn: (data: { content: string; tone: string; language: string; token: string }) =>
      aiService.generateComments(data)
  });

  const handleGenerate = (token: string) => {
    mutation.mutate({ content, tone, language, token });
  };

  const inputComponent = (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="content">Post Content to Reply To</Label>
        <Textarea
          id="content"
          placeholder="Paste the caption or content of the post you want to comment on..."
          className="min-h-[100px]"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="tone">Tone</Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger>
              <SelectValue placeholder="Select tone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Friendly">Friendly</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Appreciative">Appreciative</SelectItem>
              <SelectItem value="Questioning">Ask a Question</SelectItem>
              <SelectItem value="Witty">Witty</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <LanguageSelector value={language} onValueChange={setLanguage} />
      </div>
    </div>
  );

  return (
    <AiToolLayout
      title="Comment Generator"
      description="Generate thoughtful comments to reply to posts and save time."
      icon={MessageCircle}
      iconColor="text-green-600"
      iconBgColor="bg-green-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}
