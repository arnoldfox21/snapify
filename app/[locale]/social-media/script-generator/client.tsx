"use client";

import { useState } from "react";
import { ScrollText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AiToolLayout from "@/components/social-media/ai-tool-layout";
import LanguageSelector from "@/components/social-media/language-selector";
import { useMutation } from "@tanstack/react-query";
import { aiService } from "@/services/aiService";

export default function ScriptGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [duration, setDuration] = useState("30s");
  const [tone, setTone] = useState("Engaging");
  const [language, setLanguage] = useState("English");

  const mutation = useMutation({
    mutationFn: (data: { topic: string; duration: string; tone: string; language: string; token: string }) =>
      aiService.generateScript(data)
  });

  const handleGenerate = (token: string) => {
    mutation.mutate({ topic, duration, tone, language, token });
  };

  const inputComponent = (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="topic">Video Topic</Label>
        <Input
          id="topic"
          placeholder="e.g., 5 tips for better sleep, diverse team hiring"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="duration">Duration</Label>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger>
            <SelectValue placeholder="Select duration" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15s">15 seconds (Short)</SelectItem>
            <SelectItem value="30s">30 seconds (Standard)</SelectItem>
            <SelectItem value="60s">60 seconds (Long)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="tone">Tone</Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger>
              <SelectValue placeholder="Select tone" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Educational">Educational</SelectItem>
              <SelectItem value="Entertainment">Entertainment</SelectItem>
              <SelectItem value="Funny">Funny</SelectItem>
              <SelectItem value="Engaging">Engaging Hook</SelectItem>
              <SelectItem value="Storytelling">Storytelling</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <LanguageSelector value={language} onValueChange={setLanguage} />
      </div>
    </div>
  );

  return (
    <AiToolLayout
      title="Reel/TikTok Script Generator"
      description="Generate viral scripts with hooks, key points, and call-to-actions."
      icon={ScrollText}
      iconColor="text-pink-600"
      iconBgColor="bg-pink-50"
      inputComponent={inputComponent}
      onGenerate={handleGenerate}
      result={mutation.data}
      isLoading={mutation.isPending}
      isError={mutation.isError}
      error={mutation.error}
    />
  );
}
