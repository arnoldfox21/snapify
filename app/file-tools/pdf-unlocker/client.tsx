'use client';

import { useState, useRef } from 'react';
import { Unlock, FileText, Upload, Download, Eye, EyeOff } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/social-media/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { TurnstileWidget } from '@/components/ui/turnstile-widget';
import { generateFileName } from '@/lib/utils';
import axios from 'axios';
import { API_BASE_URL } from '@/lib/api';

export default function PdfUnlockerClient() {
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type !== 'application/pdf') {
        toast.error('Please upload a valid PDF file');
        return;
      }
      setFile(selectedFile);
      setDownloadUrl(null);
    }
  };

  const handleUnlock = async () => {
    if (!file) {
      toast.error('Please upload a file');
      return;
    }

    if (!token) {
      toast.error('Please complete the security check');
      return;
    }

    // Note: Password might be optional if the PDF is not encrypted but merely restricted, 
    // but typically "unlockers" handle password-based decryption.
    // If the file is encrypted, password IS required. 
    // We'll send whatever the user enters.
    if (!password) {
      toast.info('Validating without password... (This might fail if the file is encrypted)');
    }

    setLoading(true);
    setDownloadUrl(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('password', password);

      const response = await axios.post(`${API_BASE_URL}/api/pdf/unlock`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'cf-turnstile-response': token
        }
      });

      if (response.data.success) {
        setDownloadUrl(response.data.data);
        toast.success('PDF unlocked successfully!');
        setToken("");
      }
    } catch (error: unknown) {
      let msg = 'Failed to unlock PDF';
      if (axios.isAxiosError(error) && error.response?.data?.error) {
        msg = error.response.data.error;
      } else if (error instanceof Error) {
        msg = error.message;
      }

      if (msg.includes('Incorrect password')) {
        toast.error('Incorrect password. Please try again.');
      } else {
        toast.error(msg);
      }
      setToken("");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl || !file) return;
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = generateFileName('unlocked', '.pdf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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

            <TurnstileWidget onVerify={setToken} />

            <div className="flex gap-4 pt-2">
              <Button
                onClick={handleUnlock}
                disabled={!file || loading || !token}
                className="flex-1"
                size="lg"
              >
                {loading ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Unlock className="w-4 h-4 mr-2" />
                    Unlock PDF
                  </>
                )}
              </Button>
              {downloadUrl && (
                <Button
                  onClick={handleDownload}
                  variant="secondary"
                  size="lg"
                  className="flex-1"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              )}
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
