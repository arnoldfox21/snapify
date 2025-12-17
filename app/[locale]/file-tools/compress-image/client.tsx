'use client';
import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileImage, X, Download, ArrowRight, Loader2, Settings2, Image as ImageIcon } from "lucide-react";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useImageCompress } from "@/hooks/file-tools/use-image-compress";
import { useFileDownloader } from "@/hooks/use-file-downloader";
import { cn, generateFileName } from "@/lib/utils";
import { TURNSFILE_API_KEY } from "@/lib/constants";
import ToolLayout from "@/components/tool-layout";
import { FeatureCard } from "@/components/social-media/feature-card";
import { useTranslation } from "react-i18next";

const supportedFormats = [
  { value: "auto", label: "Auto" },
  { value: "jpeg", label: "JPEG" },
  { value: "png", label: "PNG" },
  { value: "webp", label: "WebP" },
];

export default function CompressImagePage() {
  const { t } = useTranslation('compress-image');
  const { t: tCommon } = useTranslation('common');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [quality, setQuality] = useState([70]);
  const [outputFormat, setOutputFormat] = useState<"auto" | "jpeg" | "png" | "webp">("auto");
  const [token, setToken] = useState<string>("");

  const compressMutation = useImageCompress();
  const { downloadFile, isDownloading } = useFileDownloader();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
      compressMutation.reset();
    }
  }, [compressMutation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    multiple: false
  });

  const handleCompress = () => {
    if (!selectedFile) return;
    compressMutation.mutate({
      file: selectedFile,
      quality: quality[0],
      format: outputFormat,
      token
    });
  };

  const getDisabledState = () => {
    if (compressMutation.isPending) return true;
    if (!token && TURNSFILE_API_KEY) return true;

    return false;
  };

  const handleDownload = async () => {
    if (!compressMutation.data) return;

    const downloadUrl = compressMutation.data.downloadUrl;
    const filename = generateFileName(compressMutation.data.filename);

    try {
      await downloadFile(downloadUrl, filename);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    compressMutation.reset();
    setQuality([70]);
    setOutputFormat("auto");
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={ImageIcon}
      iconBgColor="bg-linear-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400"
      backHref="/file-tools"
      backLabel={tCommon('nav.file_tools')}

    >
      <div className="space-y-8">
        <Card className="p-6 md:p-8 bg-card/50 backdrop-blur-sm border-muted/50 shadow-xl">
          <AnimatePresence mode="wait">
            {!selectedFile ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div
                  {...getRootProps()}
                  className={cn(
                    "border-3 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300 group",
                    isDragActive
                      ? "border-blue-500 bg-blue-500/5 scale-[1.02]"
                      : "border-muted-foreground/20 hover:border-blue-500/50 hover:bg-muted/50"
                  )}
                >
                  <input {...getInputProps()} />
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Upload className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">
                    {isDragActive ? t('dropzone.drop_title') : t('dropzone.upload_title')}
                  </h3>
                  <p className="text-muted-foreground text-lg">
                    {t('dropzone.drag_drop')}
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    {t('dropzone.supports')}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* File Preview */}
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                      <FileImage className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-medium truncate max-w-[200px] sm:max-w-[300px]">
                        {selectedFile?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(selectedFile?.size || 0)}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReset();
                    }}
                    className="hover:bg-destructive/10 hover:text-destructive"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Controls */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6 p-6 bg-muted/30 rounded-2xl border border-border/50">
                    <div className="flex items-center gap-2 mb-4">
                      <Settings2 className="w-5 h-5 text-blue-500" />
                      <h3 className="font-semibold text-lg">{t('controls.settings_title')}</h3>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label>{t('controls.quality')}: {quality[0]}%</Label>
                          <span className="text-sm text-muted-foreground">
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

                      <div className="space-y-2">
                        <Label>{t('controls.output_format')}</Label>
                        <Select
                          value={outputFormat}
                          onValueChange={(value) => setOutputFormat(value as "auto" | "jpeg" | "png" | "webp")}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder={t('controls.select_format')} />
                          </SelectTrigger>
                          <SelectContent>
                            {supportedFormats.map((format) => (
                              <SelectItem key={format.value} value={format.value}>
                                {format.value === 'auto' ? t('controls.formats.auto') : format.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex justify-center my-4">
                      <TurnstileWidget onVerify={setToken} />
                    </div>

                    <Button
                      size="lg"
                      className="w-full mt-4 bg-blue-600 hover:bg-blue-700"
                      onClick={handleCompress}
                      disabled={getDisabledState()}
                    >
                      {compressMutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          {t('actions.compressing')}
                        </>
                      ) : (
                        <>
                          <ImageIcon className="mr-2 h-5 w-5" />
                          {t('actions.compress')}
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Result */}
                  <div className="relative min-h-[300px] flex flex-col">
                    {compressMutation.data ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex-1 flex flex-col items-center justify-center p-6 bg-green-500/5 rounded-2xl border border-green-500/20"
                      >
                        <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-6">
                          <Download className="w-10 h-10 text-green-600 dark:text-green-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">
                          {t('result.title')}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
                          <div className="text-center">
                            <p className="font-medium text-foreground">{t('result.original')}</p>
                            <p>{formatFileSize(compressMutation.data.originalSize)}</p>
                          </div>
                          <ArrowRight className="w-4 h-4" />
                          <div className="text-center">
                            <p className="font-medium text-foreground">{t('result.compressed')}</p>
                            <p className="text-green-600 font-bold">
                              {formatFileSize(compressMutation.data.compressedSize)}
                            </p>
                          </div>
                        </div>
                        <div className="bg-green-100 dark:bg-green-900/30 px-4 py-2 rounded-full text-green-700 dark:text-green-300 font-medium text-sm mb-8">
                          {t('result.saved')} {compressMutation.data.compressionRatio}%
                        </div>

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
                      </motion.div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center p-6 bg-muted/10 rounded-2xl border border-border/50 border-dashed">
                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4 opacity-50">
                          <ArrowRight className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground text-center max-w-[200px]">
                          {t('result.empty_state')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={t('features_list', { returnObjects: true }) as string[]}
          />
        </div>
      </div>
    </ToolLayout>
  );
}
