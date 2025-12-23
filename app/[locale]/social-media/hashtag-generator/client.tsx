"use client";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation('hashtag-generator');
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
        <Label htmlFor="platform">{t('form.platform')}</Label>
        <Select value={platform} onValueChange={setPlatform}>
          <SelectTrigger>
            <SelectValue placeholder={t('form.platform_placeholder')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Instagram">{t('platforms.Instagram')}</SelectItem>
            <SelectItem value="TikTok">{t('platforms.TikTok')}</SelectItem>
            <SelectItem value="LinkedIn">{t('platforms.LinkedIn')}</SelectItem>
            <SelectItem value="Twitter">{t('platforms.Twitter')}</SelectItem>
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
