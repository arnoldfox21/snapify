'use client';
import { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { ScanLine, Upload, Clipboard, Camera, Image as ImageIcon, Copy, X } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export default function QrScannerClient() {
  const { t } = useTranslation('qr-scanner');
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('camera');
  const [isScanning, setIsScanning] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Permanent ID for file scanning operations
  const FILE_SCANNER_ID = "html5-qrcode-dummy-reader";

  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Initialize Html5Qrcode instance
    const qrCodeId = activeTab === "camera"
      ? "reader"
      : FILE_SCANNER_ID;
    // We need to ensure the element exists before initializing
    if (document.getElementById(qrCodeId)) {
      const scanner = new Html5Qrcode(qrCodeId);
      html5QrCodeRef.current = scanner;

      return () => {
        if (scanner.isScanning) {
          scanner.stop().catch(console.error);
        }
        try {
          scanner.clear();
        } catch (e) {
          console.error("Failed to clear scanner", e);
        }
      };
    }
  }, [activeTab]);

  const startCamera = async () => {
    if (!html5QrCodeRef.current) return;

    try {
      await html5QrCodeRef.current.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          setScanResult(decodedText);
          toast.success(t('result.detected'));
          html5QrCodeRef.current?.stop().then(() => setIsScanning(false)).catch(console.error);
        },
        () => {
          // parse error, ignore or log
        }
      );
      setIsScanning(true);
    } catch (err) {
      toast.error(t('camera.permission_error'));
      console.error(err);
    }
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current && isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        setIsScanning(false);
      } catch (err) {
        console.error("Failed to stop camera", err);
      }
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !html5QrCodeRef.current) return;

    try {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);

      const result = await html5QrCodeRef.current.scanFile(file, false);
      setScanResult(result);
      toast.success(t('upload.read_success'));
    } catch (err) {
      toast.error(t('upload.read_error'));
      console.error(err);
    }
  };

  const handlePaste = async () => {
    if (!html5QrCodeRef.current) return;
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        if (item.types && item.types.some(type => type.startsWith('image/'))) {
          const blob = await item.getType(item.types.find(type => type.startsWith('image/'))!);
          const file = new File([blob], "pasted-image.png", { type: blob.type });

          // Create preview
          const previewUrl = URL.createObjectURL(blob);
          setImagePreview(previewUrl);

          const result = await html5QrCodeRef.current.scanFile(file, false);
          setScanResult(result);
          toast.success(t('paste.success'));
          return;
        }
      }
      toast.info(t('paste.no_image'));
    } catch (err) {
      // Fallback for older browsers or permission implementation differences
      toast.info(t('paste.error'));
      console.error(err);
    }
  };

  const clearPreview = () => {
    setImagePreview(null);
    setScanResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Reset when tab changes
  // Logic moved to Tabs onValueChange to avoid setState in useEffect linter error

  const copyToClipboard = () => {
    if (scanResult) {
      navigator.clipboard.writeText(scanResult);
      toast.success(t('result.copied'));
    }
  };

  return (
    <ToolLayout
      title={t('title')}
      description={t('description')}
      icon={ScanLine}
      iconBgColor="bg-blue-500/10"
      backHref="/file-tools"
      backLabel={t('nav.file_tools', { ns: 'common' })} // Explicit common ns for shared keys if needed, or if i18next merges them
    >
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 shadow-sm">
            <CardContent className="p-6">
              <Tabs
                value={activeTab}
                onValueChange={(val) => {
                  setActiveTab(val);
                  clearPreview();
                }}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="camera" onClick={() => setIsScanning(false)}>
                    <Camera className="w-4 h-4 mr-2" /> {t('tabs.camera')}
                  </TabsTrigger>
                  <TabsTrigger value="upload" onClick={() => stopCamera()}>
                    <Upload className="w-4 h-4 mr-2" /> {t('tabs.upload')}
                  </TabsTrigger>
                  <TabsTrigger value="paste" onClick={() => stopCamera()}>
                    <Clipboard className="w-4 h-4 mr-2" /> {t('tabs.paste')}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="camera" className="space-y-4">
                  <div className="relative min-h-[300px] bg-black/5 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-4 overflow-hidden">
                    <div id="reader" className="w-full max-w-sm rounded-[50px] overflow-hidden"></div>
                    {!isScanning && (
                      <div className="text-center space-y-4">
                        <ScanLine className="w-16 h-16 text-muted-foreground mx-auto opacity-50" />
                        <Button size="lg" onClick={startCamera}>{t('camera.start')}</Button>
                      </div>
                    )}
                    {isScanning && (
                      <Button variant="destructive" className="mt-4 z-10" onClick={stopCamera}>{t('camera.stop')}</Button>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="upload" className="space-y-4">
                  <div
                    className="min-h-[300px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer relative"
                    onClick={() => !imagePreview && fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileUpload}
                      onClick={(e) => e.stopPropagation()}
                    />

                    {imagePreview ? (
                      <div className="relative w-full max-w-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imagePreview}
                          alt="Uploaded QR Code"
                          className="w-full h-auto rounded-lg shadow-md"
                        />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute -top-3 -right-3 shadow-lg rounded-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            clearPreview();
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <>
                        <ImageIcon className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                        <h3 className="text-lg font-semibold">{t('upload.click')}</h3>
                        <p className="text-muted-foreground text-sm">{t('upload.supports')}</p>
                      </>
                    )}

                  </div>
                </TabsContent>

                <TabsContent value="paste" className="space-y-4">
                  <div className="min-h-[300px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 bg-muted/20 relative">

                    {imagePreview ? (
                      <div className="relative w-full max-w-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={imagePreview}
                          alt="Pasted QR Code"
                          className="w-full h-auto rounded-lg shadow-md"
                        />
                        <Button
                          size="icon"
                          variant="destructive"
                          className="absolute -top-3 -right-3 shadow-lg rounded-full"
                          onClick={clearPreview}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <>
                        <Clipboard className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                        <h3 className="text-lg font-semibold mb-2">{t('paste.title')}</h3>
                        <p className="text-muted-foreground text-sm mb-6 max-w-xs text-center">
                          {t('paste.instruction')}
                        </p>
                        <Button size="lg" onClick={handlePaste}>{t('paste.button')}</Button>
                      </>
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border shadow-md">
            <CardHeader className="bg-muted/30">
              <CardTitle>{t('result.title')}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {scanResult ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg break-all">
                    <p className="font-mono text-sm">{scanResult}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={copyToClipboard}>
                      <Copy className="w-4 h-4 mr-2" /> {t('result.copy')}
                    </Button>
                    {scanResult.startsWith('http') && (
                      <Button variant="outline" className="flex-1" onClick={() => window.open(scanResult, '_blank')}>
                        {t('result.open_link')}
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <ScanLine className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>{t('result.placeholder')}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border shadow-md bg-linear-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
            <CardHeader>
              <CardTitle className="text-lg">{t('supported_formats')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {['QR Code', 'Bar Code', 'Data Matrix', 'Aztec', 'PDF 417'].map((fmt) => (
                  <span key={fmt} className="px-2 py-1 bg-background/50 rounded-md text-xs font-medium border">
                    {fmt}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 
        Permanent invisible element for file scanning operations.
        Must be always rendered (not hidden) with dimensions for Html5Qrcode to initialize. 
        We position it off-screen.
      */}
      <div
        id={FILE_SCANNER_ID}
        style={{ position: 'absolute', top: '-10000px', left: '-10000px', width: '300px', height: '300px' }}
      ></div>
    </ToolLayout>
  );
}
