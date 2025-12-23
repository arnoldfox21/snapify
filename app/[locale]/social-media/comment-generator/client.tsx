"use client";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation('comment-generator');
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
        <Label htmlFor="content">{t('form.content')}</Label>
        <Textarea
          id="content"
          placeholder={t('form.content_placeholder')}
          className="min-h-[100px]"
          value={content}
          onChange={(e) => setContent(e.target.value)}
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
              <SelectItem value="Friendly">{t('tones.Friendly')}</SelectItem>
              <SelectItem value="Professional">{t('tones.Professional')}</SelectItem>
              <SelectItem value="Appreciative">{t('tones.Appreciative')}</SelectItem>
              <SelectItem value="Questioning">{t('tones.Questioning')}</SelectItem>
              <SelectItem value="Witty">{t('tones.Witty')}</SelectItem>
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
