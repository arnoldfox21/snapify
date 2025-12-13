'use client';

import { useState, useRef } from 'react';
import { Unlock, FileText, Upload, Eye, EyeOff, Loader2, Download, CheckCircle, FileClock, HardDrive, LockOpen } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/social-media/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
// import { TurnstileWidget } from '@/components/ui/turnstile-widget';
import { PDFDocument } from 'pdf-lib';
import { saveAs } from 'file-saver';
import { format } from 'date-fns';

interface UnlockedResult {
  blob: Blob;
  filename: string;
  originalSize: number;
  unlockedSize: number;
  timestamp: Date;
}

export default function PdfUnlockerClient() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isUnlocking, setIsUnlocking] = useState(false);
  const [result, setResult] = useState<UnlockedResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please upload a valid PDF file');
        return;
      }
      setFile(selectedFile);
      setResult(null);
    }
  };

  const handleUnlock = async () => {
    if (!file) {
      toast.error('Please upload a file');
      return;
    }

    if (!password) {
      toast.info('Attempting to unlock without password...');
    }

    setIsUnlocking(true);
    try {
      const arrayBuffer = await file.arrayBuffer();

      // Load the PDF with the provided password
      // If the file is encrypted, pdf-lib needs the password to load it.
      // Once loaded, it is effectively "unlocked" in memory.
      type LoadOpts = Parameters<typeof PDFDocument.load>[1];
      const loadOptions: LoadOpts & { password?: string } = {
        password: password,
        ignoreEncryption: false
      };

      const pdfDoc = await PDFDocument.load(arrayBuffer, loadOptions);

      // Saving the document creates a new, unencrypted PDF by default 
      // unless we explicitly call encrypt() on it (which we won't).
      const decryptedBytes = await pdfDoc.save();

      const blob = new Blob([decryptedBytes as unknown as BlobPart], { type: 'application/pdf' });
      const filename = file.name.replace(/\.pdf$/i, '') + '_unlocked.pdf';

      saveAs(blob, filename);

      setResult({
        blob,
        filename,
        originalSize: file.size,
        unlockedSize: blob.size,
        timestamp: new Date()
      });

      toast.success('PDF unlocked and downloaded successfully!');

    } catch (err: unknown) {
      const error = err as Error;
      console.error('Unlock failed:', error);
      if (error.message && error.message.includes('Password')) {
        toast.error('Incorrect password or failed to decrypt.');
      } else {
        toast.error('Failed to unlock PDF. The file might be corrupted or using an unsupported encryption.');
      }
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleDownload = () => {
    if (result) {
      saveAs(result.blob, result.filename);
      toast.success('Download started');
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

  const isLoading = isUnlocking;

  return (
    <ToolLayout
      title="PDF Unlocker"
      description="Remove passwords and restrictions from your PDF files instantly."
      icon={Unlock}
      iconBgColor="bg-linear-to-br from-amber-500 to-orange-500"
      backHref="/file-tools"
      backLabel="Back to File Tools"
    >
      <div className="space-y-8 max-w-4xl mx-auto">
        <Card className="border-2 shadow-sm relative overflow-hidden">
          {result ? (
            // Success View
            <div className="animate-in fade-in duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-amber-500"></div>
              <CardHeader className="text-center pb-2">
                <div className="mx-auto bg-amber-100 p-4 rounded-full mb-4 w-fit">
                  <LockOpen className="w-12 h-12 text-amber-600" />
                </div>
                <CardTitle className="text-2xl text-amber-700">Unlocked Successfully!</CardTitle>
                <CardDescription>
                  Password removed. Your file is ready for download.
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
                        Document Unlocked & Decrypted
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-muted-foreground flex items-center gap-2">
                        <HardDrive className="w-3 h-3" /> File Size
                      </p>
                      <p className="font-medium">{formatFileSize(result.unlockedSize)}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-muted-foreground flex items-center gap-2">
                        <FileClock className="w-3 h-3" /> Timestamp
                      </p>
                      <p className="font-medium">{format(result.timestamp, 'PPpp')}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={handleDownload}
                    className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                    size="lg"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download File
                  </Button>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="flex-1"
                    size="lg"
                  >
                    Unlock Another File
                  </Button>
                </div>
              </CardContent>
            </div>
          ) : (
            // Input View
            <>
              <CardHeader>
                <CardTitle>Upload & Unlock</CardTitle>
                <CardDescription>Select a PDF file to remove its password protection.</CardDescription>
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
                      <h3 className="font-semibold text-lg">{file ? file.name : "Click to upload PDF"}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {file ? `${formatFileSize(file.size)}` : "PDF files up to 50MB"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label>File Password (if known)</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter original password"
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
                  <p className="text-xs text-muted-foreground">
                    For encrypted files, you must provide the correct password to unlock and create a password-free version.
                  </p>
                </div>

                <div className="flex gap-4 pt-2">
                  <Button
                    onClick={handleUnlock}
                    disabled={!file || isLoading}
                    className="flex-1"
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Unlock className="w-4 h-4 mr-2" />
                        Unlock PDF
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
            features={[
              "Remove User Passwords",
              "Remove Owner Restrictions",
              "Enable Printing & Copying",
              "Secure Processing",
              "Instant Download"
            ]}
          />
        )}
      </div>
    </ToolLayout>
  );
}
