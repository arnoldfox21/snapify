"use client";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation('script-generator');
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
        <Label htmlFor="topic">{t('form.topic')}</Label>
        <Input
          id="topic"
          placeholder={t('form.topic_placeholder')}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="duration">{t('form.duration')}</Label>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger>
            <SelectValue placeholder={t('form.duration_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="15s">{t('durations.15s')}</SelectItem>
            <SelectItem value="30s">{t('durations.30s')}</SelectItem>
            <SelectItem value="60s">{t('durations.60s')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="tone">{t('form.tone')}</Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger>
              <SelectValue placeholder={t('form.tone_placeholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Educational">{t('tones.Educational')}</SelectItem>
              <SelectItem value="Entertainment">{t('tones.Entertainment')}</SelectItem>
              <SelectItem value="Funny">{t('tones.Funny')}</SelectItem>
              <SelectItem value="Engaging">{t('tones.Engaging')}</SelectItem>
              <SelectItem value="Storytelling">{t('tones.Storytelling')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <LanguageSelector value={language} onValueChange={setLanguage} />
      </div>
    </div>
  );

  return (
    <AiToolLayout
      title={t('title')}
      description={t('description')}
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
