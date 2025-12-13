'use client';

import { useState, useRef } from 'react';
import { Unlock, FileText, Upload, Download, Eye, EyeOff, Loader2 } from 'lucide-react';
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

export default function PdfUnlockerClient() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  // const [token, setToken] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please upload a valid PDF file');
        return;
      }
      setFile(selectedFile);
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
      const pdfDoc = await PDFDocument.load(arrayBuffer, {
        password: password,
        ignoreEncryption: false // We generally want to fail if password is wrong, but let's see
      });

      // Saving the document creates a new, unencrypted PDF by default 
      // unless we explicitly call encrypt() on it (which we won't).
      const decryptedBytes = await pdfDoc.save();

      const blob = new Blob([decryptedBytes], { type: 'application/pdf' });
      const filename = file.name.replace(/\.pdf$/i, '') + '_unlocked.pdf';

      saveAs(blob, filename);
      toast.success('PDF unlocked and downloaded successfully!');

    } catch (error: any) {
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
        <Card className="border-2 shadow-sm">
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
                    {file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : "PDF files up to 50MB"}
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

            {/* <div className="flex justify-center">
              <TurnstileWidget onVerify={setToken} />
            </div> */}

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
        </Card>

        <FeatureCard
          features={[
            "Remove User Passwords",
            "Remove Owner Restrictions",
            "Enable Printing & Copying",
            "Secure Processing",
            "Instant Download"
          ]}
        />
      </div>
    </ToolLayout>
  );
}

