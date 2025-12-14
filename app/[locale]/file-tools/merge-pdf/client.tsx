'use client';

import { useState } from "react";
import { Merge, Download, Loader2, X, Plus, FileText, GripVertical, CheckCircle2, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePdfMerge } from "@/hooks/file-tools/use-pdf-merge";
import { useFileSaver } from "@/hooks/file-tools/use-file-saver";
import { motion, AnimatePresence } from "framer-motion";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { generateFileName } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function MergePdfPage() {
  const { t } = useTranslation('merge-pdf');
  const { t: tCommon } = useTranslation('common');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [token, setToken] = useState<string>("");

  const mergeMutation = usePdfMerge();
  const { saveFile } = useFileSaver();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const pdfFiles = files.filter(file => file.type === "application/pdf");
    setSelectedFiles(prev => [...prev, ...pdfFiles]);
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
    mergeMutation.reset();
  };

  const moveFileUp = (index: number) => {
    if (index > 0) {
      const newFiles = [...selectedFiles];
      [newFiles[index], newFiles[index - 1]] = [newFiles[index - 1], newFiles[index]];
      setSelectedFiles(newFiles);
      mergeMutation.reset();
    }
  };

  const moveFileDown = (index: number) => {
    if (index < selectedFiles.length - 1) {
      const newFiles = [...selectedFiles];
      [newFiles[index], newFiles[index + 1]] = [newFiles[index + 1], newFiles[index]];
      setSelectedFiles(newFiles);
      mergeMutation.reset();
    }
  };

  const handleMerge = () => {
    if (selectedFiles.length < 2) return;
    mergeMutation.mutate({ files: selectedFiles, token });
  };

  const handleDownload = () => {
    if (!mergeMutation.data) return;

    saveFile(mergeMutation.data.data, {
      filename: generateFileName(mergeMutation.data.filename),
      contentType: 'application/pdf'
    });
  };

  const handleReset = () => {
    setSelectedFiles([]);
    mergeMutation.reset();
  };

  const totalSize = selectedFiles.reduce((acc, file) => acc + file.size, 0);

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={Merge}
      iconBgColor="bg-linear-to-r from-red-600 to-orange-600"
      backHref="/file-tools"
      backLabel={tCommon('nav.file_tools')}

    >
      <div className="space-y-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="lg:col-span-2 space-y-6"
        >
          <motion.div variants={item}>
            <Card className="border-2 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                    <Merge className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                  {t('upload_card.title')}
                </CardTitle>
                <CardDescription className="text-base">
                  {t('upload_card.description')}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="border-3 border-dashed border-muted-foreground/25 rounded-xl p-8 text-center hover:bg-muted/50 transition-colors relative group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <input
                      type="file"
                      multiple
                      accept=".pdf"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                  </div>
                  <div className="bg-red-100 dark:bg-red-900/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Plus className="h-8 w-8 text-red-600 dark:text-red-400" />
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-1">
                    {t('upload_card.add_files')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t('upload_card.drop_text')}
                  </p>
                </div>

                <AnimatePresence>
                  {selectedFiles.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between text-sm text-muted-foreground px-1">
                        <span>{t('upload_card.files_selected', { count: selectedFiles.length })}</span>
                        <span>{(totalSize / 1024 / 1024).toFixed(2)} MB</span>
                      </div>

                      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {selectedFiles.map((file, index) => (
                          <motion.div
                            key={`${file.name}-${index}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="bg-card border rounded-xl p-3 flex items-center gap-3 shadow-sm group hover:border-primary/50 transition-colors"
                          >
                            <div className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground">
                              <GripVertical className="h-5 w-5" />
                            </div>
                            <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center shrink-0">
                              <FileText className="h-4 w-4 text-red-600 dark:text-red-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{file.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {(file.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => moveFileUp(index)}
                                disabled={index === 0}
                              >
                                ↑
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => moveFileDown(index)}
                                disabled={index === selectedFiles.length - 1}
                              >
                                ↓
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => removeFile(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
                        <Button variant="outline" onClick={handleReset} className="sm:w-auto w-full">
                          {t('actions.clear_all')}
                        </Button>
                        <div className="flex-1 flex flex-col gap-4">
                          <div className="flex justify-center">
                            <TurnstileWidget onVerify={setToken} />
                          </div>
                          {!mergeMutation.isSuccess ? (
                            <Button
                              size="lg"
                              onClick={handleMerge}
                              disabled={selectedFiles.length < 2 || mergeMutation.isPending || !token}
                              className="flex-1 bg-linear-to-r from-red-600 to-orange-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              {mergeMutation.isPending ? (
                                <>
                                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                  {t('actions.merging')}
                                </>
                              ) : (
                                <>
                                  <Merge className="mr-2 h-5 w-5" />
                                  {t('actions.merge', { count: selectedFiles.length })}
                                </>
                              )}
                            </Button>
                          ) : (
                            <Button
                              size="lg"
                              onClick={handleDownload}
                              className="flex-1 bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                            >
                              <Download className="mr-2 h-5 w-5" />
                              {t('actions.download')}
                            </Button>
                          )}
                        </div>
                      </div>

                      {mergeMutation.isSuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-center gap-3"
                        >
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <p className="font-medium text-green-800 dark:text-green-300">
                              {t('success.title')}
                            </p>
                            <p className="text-sm text-green-700 dark:text-green-400">
                              {t('success.description')}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="bg-red-100 dark:bg-red-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <h3 className="font-semibold mb-2">{t('features_cards.instant.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('features_cards.instant.desc')}</p>
            </div>
            <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="bg-orange-100 dark:bg-orange-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="font-semibold mb-2">{t('features_cards.secure.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('features_cards.secure.desc')}</p>
            </div>
            <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="bg-yellow-100 dark:bg-yellow-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 bg-linear-to-r">
                <FileText className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <h3 className="font-semibold mb-2">{t('features_cards.quality.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('features_cards.quality.desc')}</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={t('features_list', { returnObjects: true }) as string[]}
          />

          <Card className="border shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">{t('how_to.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(t('how_to.steps', { returnObjects: true }) as Array<{ title: string; desc: string }>).map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-8 h-8 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-red-600 dark:text-red-400">
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-medium mb-1">{step.title}</div>
                      <div className="text-sm text-muted-foreground">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border shadow-md bg-linear-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30">
            <CardHeader>
              <CardTitle className="text-lg">{t('pro_tips.title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {(t('pro_tips.tips', { returnObjects: true }) as string[]).map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-1.5 shrink-0"></div>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </ToolLayout>
  );
}