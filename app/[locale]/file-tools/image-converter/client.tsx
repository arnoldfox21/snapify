"use client";

import { useState } from "react";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { Upload, Image as ImageIcon, Download, Loader2, RefreshCw, CheckCircle2, FileImage, Shield, Zap, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useImageConvert } from "@/hooks/file-tools/use-image-convert";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { motion, AnimatePresence } from "framer-motion";
import { generateFileName } from "@/lib/utils";
import { TURNSFILE_API_KEY } from "@/lib/constants";

import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { useTranslation } from "react-i18next";

const supportedFormats = [
  { value: "jpg", label: "JPEG", extension: ".jpg" },
  { value: "png", label: "PNG", extension: ".png" },
  { value: "webp", label: "WebP", extension: ".webp" },
  { value: "gif", label: "GIF", extension: ".gif" },
  { value: "bmp", label: "BMP", extension: ".bmp" },
  { value: "tiff", label: "TIFF", extension: ".tiff" },
];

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

export default function ImageConverterPage() {
  const { t } = useTranslation('image-converter');
  const { t: tCommon } = useTranslation('common');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [outputFormat, setOutputFormat] = useState("jpg");
  const [quality, setQuality] = useState([90]);
  const [token, setToken] = useState<string>("");

  const convertMutation = useImageConvert();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file);
      convertMutation.reset();
    }
  };

  const handleConvert = () => {
    if (!selectedFile) return;
    convertMutation.mutate({ file: selectedFile, format: outputFormat, quality: quality[0], token });
  };

  const getDisabledState = () => {
    if (convertMutation.isPending) return true;
    if (!token && TURNSFILE_API_KEY) return true;

    return false;
  };

  const { downloadFile, isDownloading } = useFileDownloader();

  const handleDownload = async () => {
    if (!convertMutation.data) return;

    // The downloadUrl is already a blob URL from the hook
    const downloadUrl = convertMutation.data.downloadUrl;
    const filename = generateFileName(convertMutation.data.filename);

    try {
      await downloadFile(downloadUrl, filename);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    convertMutation.reset();
  };

  const acceptedFormats = supportedFormats.map(f => f.extension).join(",");

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={ImageIcon}
      iconBgColor="bg-gradient-to-br from-blue-600 to-purple-600"
      backHref="/file-tools"
      backLabel={tCommon('nav.file_tools')}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-6"
      >
        <motion.div variants={item}>
          <Card className="border-2 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <ImageIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                {t('upload_card.title')}
              </CardTitle>
              <CardDescription className="text-base">
                {t('upload_card.description')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <AnimatePresence mode="wait">
                {!selectedFile ? (
                  <motion.div
                    key="upload"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="border-3 border-dashed border-muted-foreground/25 rounded-xl p-12 text-center hover:bg-muted/50 transition-colors cursor-pointer relative group"
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Input
                        type="file"
                        accept={acceptedFormats}
                        onChange={handleFileSelect}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                    </div>
                    <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Upload className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-xl font-semibold text-foreground mb-2">
                      {t('upload_card.drop_title')}
                    </p>
                    <p className="text-muted-foreground mb-4">
                      {t('upload_card.drop_desc')}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {supportedFormats.map(f => (
                        <span key={f.value} className="px-2 py-1 bg-muted rounded text-xs font-medium text-muted-foreground">
                          {f.label}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="selected"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="space-y-6"
                  >
                    <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-xl">
                          <FileImage className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-semibold text-lg text-foreground truncate max-w-[200px] sm:max-w-xs">
                            {selectedFile.name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" onClick={handleReset} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                        {t('file_card.remove')}
                      </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          {t('file_card.output_format')}
                        </label>
                        <Select value={outputFormat} onValueChange={setOutputFormat}>
                          <SelectTrigger className="h-12 text-lg">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {supportedFormats.map((format) => (
                              <SelectItem key={format.value} value={format.value}>
                                <div className="flex items-center gap-2">
                                  <span className="font-medium">{format.label}</span>
                                  <span className="text-muted-foreground text-xs">({format.extension})</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <Label>{t('controls.quality')}: {quality[0]}%</Label>
                          <span className="text-xs text-muted-foreground">
                            {quality[0] > 80 ? t('controls.quality_high') : quality[0] > 50 ? t('controls.quality_medium') : t('controls.quality_low')}
                          </span>
                        </div>
                        <Slider
                          value={quality}
                          onValueChange={setQuality}
                          min={1}
                          max={100}
                          step={1}
                          className="py-2"
                        />
                      </div>


                      <div className="flex justify-center my-4">
                        <TurnstileWidget onVerify={setToken} />
                      </div>

                      <div className="flex items-end">
                        {!convertMutation.isSuccess ? (
                          <Button
                            size="lg"
                            onClick={handleConvert}
                            disabled={getDisabledState()}
                            className="w-full h-12 text-lg font-medium bg-linear-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                          >
                            {convertMutation.isPending ? (
                              <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                {t('actions.converting')}
                              </>
                            ) : (
                              <>
                                <RefreshCw className="mr-2 h-5 w-5" />
                                {t('actions.convert')}
                              </>
                            )}
                          </Button>
                        ) : (
                          <Button
                            size="lg"
                            onClick={handleDownload}
                            disabled={isDownloading}
                            className="w-full h-12 text-lg font-medium bg-green-600 hover:bg-green-700 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                          >
                            {isDownloading ? (
                              <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                {t('actions.downloading')}
                              </>
                            ) : (
                              <>
                                <Download className="mr-2 h-5 w-5" />
                                {t('actions.download')}
                              </>
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    {convertMutation.isSuccess && convertMutation.data && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6"
                      >
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                            <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-green-800 dark:text-green-300 text-lg mb-2">
                              {t('success.title')}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 text-sm">
                              <div className="bg-background/50 p-3 rounded-lg">
                                <p className="text-muted-foreground text-xs uppercase tracking-wider">{t('success.original_size')}</p>
                                <p className="font-mono font-medium">{(convertMutation.data.originalSize / 1024).toFixed(2)} KB</p>
                              </div>
                              <div className="bg-background/50 p-3 rounded-lg">
                                <p className="text-muted-foreground text-xs uppercase tracking-wider">{t('success.new_size')}</p>
                                <p className="font-mono font-medium">{(convertMutation.data.convertedSize / 1024).toFixed(2)} KB</p>
                              </div>
                              <div className="bg-background/50 p-3 rounded-lg">
                                <p className="text-muted-foreground text-xs uppercase tracking-wider">{t('success.reduction')}</p>
                                <p className="font-mono font-medium text-green-600">{convertMutation.data.compressionRatio}%</p>
                              </div>
                            </div>
                          </div>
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
            <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold mb-2">{t('features_cards.fast.title')}</h3>
            <p className="text-sm text-muted-foreground">{t('features_cards.fast.desc')}</p>
          </div>
          <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-purple-100 dark:bg-purple-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold mb-2">{t('features_cards.secure.title')}</h3>
            <p className="text-sm text-muted-foreground">{t('features_cards.secure.desc')}</p>
          </div>
          <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
            <div className="bg-green-100 dark:bg-green-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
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

        <Card>
          <CardHeader>
            <CardTitle>{t('format_guide.title')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {(t('format_guide.tips', { returnObjects: true }) as string[]).map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></div>
                  <span dangerouslySetInnerHTML={{ __html: tip }} />
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </ToolLayout>
  );
}