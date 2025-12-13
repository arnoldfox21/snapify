"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

export default function StoryIdeaGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [goal, setGoal] = useState("Engagement");
  const [language, setLanguage] = useState("English");

  const mutation = useMutation({
    mutationFn: (data: { topic: string; goal: string; language: string; token: string }) =>
      aiService.generateStoryIdeas(data)
  });

  const handleGenerate = (token: string) => {
    mutation.mutate({ topic, goal, language, token });
  };

  const inputComponent = (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="goal">Goal</Label>
        <Select value={goal} onValueChange={setGoal}>
          <SelectTrigger>
            <SelectValue placeholder="Select goal" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Engagement">Engagement (Replies/Reactions)</SelectItem>
            <SelectItem value="Traffic">Drive Traffic (Link clicks)</SelectItem>
            <SelectItem value="Sales">Sales / Promotion</SelectItem>
            <SelectItem value="Community">Community Building</SelectItem>
            <SelectItem value="Behind the Scenes">Behind the Scenes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="topic">Niche / Context</Label>
        <Input
          id="topic"
          placeholder="e.g., Fashion Brand, Coffee Shop, Personal Blog"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <LanguageSelector value={language} onValueChange={setLanguage} />
    </div>
  );

  return (
    <AiToolLayout
      title="Story Idea Generator"
      description="Get creative Instagram/Facebook Story ideas to boost audience interaction."
      icon={Lightbulb}
      iconColor="text-yellow-600"
      iconBgColor="bg-yellow-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}
