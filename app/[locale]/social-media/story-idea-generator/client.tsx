"use client";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation('story-idea-generator');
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
        <Label htmlFor="goal">{t('form.goal')}</Label>
        <Select value={goal} onValueChange={setGoal}>
          <SelectTrigger>
            <SelectValue placeholder={t('form.goal_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Engagement">{t('goals.Engagement')}</SelectItem>
            <SelectItem value="Traffic">{t('goals.Traffic')}</SelectItem>
            <SelectItem value="Sales">{t('goals.Sales')}</SelectItem>
            <SelectItem value="Community">{t('goals.Community')}</SelectItem>
            <SelectItem value="Behind the Scenes">{t('goals.Behind the Scenes')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="topic">{t('form.topic')}</Label>
        <Input
          id="topic"
          placeholder={t('form.topic_placeholder')}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <LanguageSelector value={language} onValueChange={setLanguage} />
    </div>
  );

  return (
    <AiToolLayout
      title={t('title')}
      description={t('description')}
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
