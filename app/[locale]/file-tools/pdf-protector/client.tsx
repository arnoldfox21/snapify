'use client';

import { useState, useRef } from 'react';
import { Lock, FileText, Upload, Shield, Eye, EyeOff, Loader2 } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/social-media/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
// import { TurnstileWidget } from '@/components/ui/turnstile-widget';
// import { usePdfProtect } from '@/hooks/file-tools/use-pdf-protect';
// import { useFileDownloader } from '@/hooks/use-file-downloader';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt-lite';
import { saveAs } from 'file-saver';

export default function PdfProtectorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  // const [token, setToken] = useState<string>(""); // Token not needed for client-side only
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isProtecting, setIsProtecting] = useState(false);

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

  const handleProtect = async () => {
    if (!file || !password) {
      toast.error('Please provide both a file and a password');
      return;
    }

    // Client-side processing, no token needed strictly effectively, but maybe keep for consistency?
    // User requested FE only, so token might be irrelevant for protection logic itself.

    setIsProtecting(true);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const existingPdfBytes = new Uint8Array(arrayBuffer);

      // Distinct owner password logic
      const userPassword = password.trim();
      const ownerPassword = userPassword + '_owner_' + Date.now();

      const encryptedBytes = await encryptPDF(
        existingPdfBytes,
        userPassword,
        ownerPassword
      );

      // Use Array.from for better compatibility if Uint8Array causes issues directly, 
      // but new Blob([uint8array]) is standard. 
      // The error 'SharedArrayBuffer' missing suggests a TS lib issue. 
      // We can use 'encryptedBytes as any' or just pass the buffer.
      const blob = new Blob([encryptedBytes as any], { type: 'application/pdf' });
      const filename = file.name.replace(/\.pdf$/i, '') + '_protected.pdf';

      saveAs(blob, filename);
      toast.success('PDF protected and downloaded successfully!');

    } catch (error) {
      console.error('Protection failed:', error);
      toast.error('Failed to protect PDF');
    } finally {
      setIsProtecting(false);
    }
  };

  const isLoading = isProtecting;

  return (
    <ToolLayout
      title="PDF Protector"
      description="Secure your PDF documents with strong encryption and password protection."
      icon={Lock}
      iconBgColor="bg-linear-to-br from-emerald-500 to-green-500"
      backHref="/file-tools"
      backLabel="Back to File Tools"
    >
      <div className="space-y-8 max-w-4xl mx-auto">
        <Card className="border-2 shadow-sm">
          <CardHeader>
            <CardTitle>Upload & Protect</CardTitle>
            <CardDescription>Select a PDF file and set a password to encrypt it.</CardDescription>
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
              <Label>Set Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a strong password"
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

            {/* <div className="flex justify-center">
              <TurnstileWidget onVerify={setToken} />
            </div> */}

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
                    Processing...
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Protect PDF
                  </>
                )}
              </Button>
              {/* Client-side tool downloads automatically upon completion */}
            </div>
          </CardContent>
        </Card>

        <FeatureCard
          features={[
            "Strong 128-bit Encryption",
            "Password Protection",
            "Prevent Printing & Copying",
            "Secure Client-Server Processing",
            "No File Retention"
          ]}
        />
      </div>
    </ToolLayout>
  );
}

