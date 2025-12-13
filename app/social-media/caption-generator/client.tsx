"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

export default function CaptionGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");

  const mutation = useMutation({
    mutationFn: (data: { topic: string; platform: string; tone: string; language: string; token: string }) =>
      aiService.generateCaption(data)
  });

  const handleGenerate = (token: string) => {
    mutation.mutate({ topic, platform, tone, language, token });
  };

  const inputComponent = (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="platform">Platform</Label>
        <Select value={platform} onValueChange={setPlatform}>
          <SelectTrigger>
            <SelectValue placeholder="Select platform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Instagram">Instagram</SelectItem>
            <SelectItem value="TikTok">TikTok</SelectItem>
            <SelectItem value="LinkedIn">LinkedIn</SelectItem>
            <SelectItem value="Twitter">Twitter / X</SelectItem>
            <SelectItem value="Facebook">Facebook</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="topic">Topic / Context</Label>
        <Input
          id="topic"
          placeholder="e.g., Launching a new coffee product, Summer vacation photos"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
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
              <SelectItem value="Professional">Professional</SelectItem>
              <SelectItem value="Casual">Casual</SelectItem>
              <SelectItem value="Funny">Funny</SelectItem>
              <SelectItem value="Inspirational">Inspirational</SelectItem>
              <SelectItem value="Sales">Sales-oriented</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <LanguageSelector value={language} onValueChange={setLanguage} />
      </div>
    </div>
  );

  return (
    <AiToolLayout
      title="Caption Generator"
      description="Create engaging captions with hashtags for your social media posts."
      icon={MessageSquareText}
      iconColor="text-blue-600"
      iconBgColor="bg-blue-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}
