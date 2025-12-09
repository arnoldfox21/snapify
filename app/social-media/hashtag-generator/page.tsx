"use client";

import { useState } from "react";
import { Hash } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

export default function HashtagGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [language, setLanguage] = useState("English");

  const mutation = useMutation({
    mutationFn: (data: { topic: string; platform: string; language: string; token: string }) =>
      aiService.generateHashtags(data)
  });

  const handleGenerate = (token: string) => {
    mutation.mutate({ topic, platform, language, token });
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
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="topic">Topic / Niche</Label>
        <Input
          id="topic"
          placeholder="e.g., Digital Marketing, Fitness, Vegan Food"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <LanguageSelector value={language} onValueChange={setLanguage} />
    </div>
  );

  return (
    <AiToolLayout
      title="Hashtag Generator"
      description="Generate strategic hashtags to increase your reach and visibility."
      icon={Hash}
      iconColor="text-purple-600"
      iconBgColor="bg-purple-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}
