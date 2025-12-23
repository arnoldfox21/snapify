"use client";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation('caption-generator');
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
            <SelectItem value="Facebook">{t('platforms.Facebook')}</SelectItem>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="tone">{t('form.tone')}</Label>
          <Select value={tone} onValueChange={setTone}>
            <SelectTrigger>
              <SelectValue placeholder={t('form.tone_placeholder')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Professional">{t('tones.Professional')}</SelectItem>
              <SelectItem value="Casual">{t('tones.Casual')}</SelectItem>
              <SelectItem value="Funny">{t('tones.Funny')}</SelectItem>
              <SelectItem value="Inspirational">{t('tones.Inspirational')}</SelectItem>
              <SelectItem value="Sales">{t('tones.Sales')}</SelectItem>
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
