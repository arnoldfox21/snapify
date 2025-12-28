'use client'
import { useState, useRef } from 'react';
import { Lock, FileText, Upload, Shield, Eye, EyeOff, Loader2, Download, CheckCircle, FileClock, ShieldCheck, HardDrive } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/creator-studio/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt-lite';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';

interface ProtectedResult {
  blob: Blob;
  filename: string;
  originalSize: number;
  protectedSize: number;
  timestamp: Date;
}

export default function PdfProtectorClient() {
  const { t } = useTranslation('pdf-protector');
  const { t: tCommon } = useTranslation('common');
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isProtecting, setIsProtecting] = useState(false);
  const [result, setResult] = useState<ProtectedResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error(t('toasts.invalid_file'));
        return;
      }
      setFile(selectedFile);
      setResult(null);
    }
  };

  const handleProtect = async () => {
    if (!file || !password) {
      toast.error(t('toasts.missing_input'));
      return;
    }

    setIsProtecting(true);
    try {
      const arrayBuffer = await file.arrayBuffer();

      // 1. Load with pdf-lib to set/fix metadata
      const pdfDoc = await PDFDocument.load(arrayBuffer);

      // Preserve existing metadata or set defaults
      // This ensures the Title is correctly encoded and readable in browsers
      const existingTitle = pdfDoc.getTitle();
      const existingAuthor = pdfDoc.getAuthor();

      if (existingTitle) {
        pdfDoc.setTitle(existingTitle);
      } else {
        pdfDoc.setTitle(file.name.replace(/\.pdf$/i, ''));
      }

      if (existingAuthor) pdfDoc.setAuthor(existingAuthor);

      // Set our branding
      pdfDoc.setProducer('Snapify PDF Tools');
      pdfDoc.setCreator('Snapify');
      pdfDoc.setModificationDate(new Date());

      // 2. Save the metadata-fixed PDF
      const pdfBytesWithMetadata = await pdfDoc.save();

      // Distinct owner password logic
      const userPassword = password.trim();
      const ownerPassword = userPassword + '_owner_' + Date.now();

      // 3. Encrypt the fixed PDF
      const encryptedBytes = await encryptPDF(
        pdfBytesWithMetadata,
        userPassword,
        ownerPassword
      );

      const blob = new Blob([encryptedBytes as unknown as BlobPart], { type: 'application/pdf' });
      const filename = file.name.replace(/\.pdf$/i, '') + '_protected.pdf';

      setResult({
        blob,
        filename,
        originalSize: file.size,
        protectedSize: blob.size,
        timestamp: new Date()
      });

      toast.success(t('toasts.success'));

    } catch (error) {
      console.error('Protection failed:', error);
      toast.error(t('toasts.error'));
    } finally {
      setIsProtecting(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      saveAs(result.blob, result.filename);
      toast.success(t('toasts.download_started'));
    }
  };

  const handleReset = () => {
    setFile(null);
    setPassword('');
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isLoading = isProtecting;

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={Lock}
      iconBgColor="bg-linear-to-br from-emerald-500 to-green-500"
      backHref="/file-tools"
      backLabel={tCommon('nav.file_tools')}
    >
      <div className="space-y-8 max-w-4xl mx-auto">
        <Card className="border-2 shadow-sm relative overflow-hidden">
          {result ? (
            // Success View
            <div className="animate-in fade-in duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500"></div>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-emerald-100 p-4 rounded-full mb-4 w-fit">
                  <ShieldCheck className="w-12 h-12 text-emerald-600" />
                </div>
                <CardTitle className="text-2xl text-emerald-700">{t('success.title')}</CardTitle>
                <CardDescription>
                  {t('success.description')}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6 pt-6">
                <div className="bg-muted/50 rounded-xl p-6 space-y-4 border border-border/50">
                  <div className="flex items-center gap-4 pb-4 border-b border-border/50 bg-background/50 p-4 rounded-lg">
                    <div className="bg-red-100 p-2 rounded-lg">
                      <FileText className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="overflow-hidden">
                      <p className="font-semibold truncate text-lg" title={result.filename}>{result.filename}</p>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        {t('success.secured_msg')}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-muted-foreground flex items-center gap-2">
                        <HardDrive className="w-3 h-3" /> {t('success.file_size')}
                      </p>
                      <p className="font-medium">{formatFileSize(result.protectedSize)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground flex items-center gap-2">
                        <FileClock className="w-3 h-3" /> {t('success.timestamp')}
                      </p>
                      <p className="font-medium">{format(result.timestamp, 'PPpp')}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleDownload}
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                    size="lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {t('success.download_button')}
                  </Button>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    {t('success.reset_button')}
                  </Button>
                </div>
              </CardContent>
            </div>
          ) : (
            // Input View
            <>
              <CardHeader>
                <CardTitle>{t('input.title')}</CardTitle>
                <CardDescription>{t('input.description')}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer ${file ? 'border-primary bg-primary/5' : 'border-muted-foreground/25 hover:border-primary/50'}`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="application/pdf"
                    onChange={handleFileChange}
                  />

                  <div className="flex flex-col items-center gap-3">
                    <div className={`p-4 rounded-full ${file ? 'bg-primary/20' : 'bg-muted'}`}>
                      {file ? <FileText className="w-8 h-8 text-primary" /> : <Upload className="w-8 h-8 text-muted-foreground" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{file ? file.name : t('input.click_upload')}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {file ? `${formatFileSize(file.size)}` : t('input.file_limit')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>{t('input.set_password')}</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t('input.password_placeholder')}
                      className="pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4 pt-2">
                  <Button
                    onClick={handleProtect}
                    disabled={!file || !password || isLoading}
                    className="flex-1"
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {t('input.processing')}
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4 mr-2" />
                        {t('input.submit_button')}
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </>
          )}
        </Card>

        {!result && (
          <FeatureCard
            features={t('features', { returnObjects: true }) as string[]}
          />
        )}
      </div>
    </ToolLayout>
  );
}

