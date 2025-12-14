'use client';
import { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { ScanLine, Upload, Clipboard, Camera, Image as ImageIcon, Copy } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';

export default function QrScannerClient() {
  const { t } = useTranslation();
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('camera');
  const [isScanning, setIsScanning] = useState(false);

  const scannerRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize/Cleanup scanner on tab change or unmount
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        if (isScanning) {
          scannerRef.current.stop().catch(console.error);
        }
        scannerRef.current.clear();
      }
    };
  }, [activeTab, isScanning]);

  const startCamera = async () => {
    if (scannerRef.current?.isScanning) return;

    // reset result
    setScanResult(null);

    const html5QrCode = new Html5Qrcode("reader");
    scannerRef.current = html5QrCode;

    try {
      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          setScanResult(decodedText);
          toast.success(t('qr.scanner.result.detected'));
          html5QrCode.stop().then(() => setIsScanning(false));
        },
        () => {
          // parse error, ignore or log
        }
      );
      setIsScanning(true);
    } catch (err) {
      toast.error(t('qr.scanner.camera.permission_error'));
      console.error(err);
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        setIsScanning(false);
      } catch (err) {
        console.error('Failed to stop scanner', err);
      }
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const html5QrCode = new Html5Qrcode("file-reader-dummy"); // Temporary instance for file

    try {
      const result = await html5QrCode.scanFile(file, true);
      setScanResult(result);
      toast.success(t('qr.scanner.upload.read_success'));
    } catch (err) {
      toast.error(t('qr.scanner.upload.read_error'));
      console.error(err);
    }
  };

  const handlePaste = async () => {
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        if (item.types && item.types.some(type => type.startsWith('image/'))) {
          const blob = await item.getType(item.types.find(type => type.startsWith('image/'))!);
          const file = new File([blob], "pasted-image.png", { type: blob.type });

          const html5QrCode = new Html5Qrcode("paste-reader-dummy");
          const result = await html5QrCode.scanFile(file, true);
          setScanResult(result);
          toast.success(t('qr.scanner.paste.success'));
          return;
        }
      }
      toast.info(t('qr.scanner.paste.no_image'));
    } catch (err) {
      // Fallback for older browsers or permission implementation differences
      toast.info(t('qr.scanner.paste.error'));
    }
  };

  const copyToClipboard = () => {
    if (scanResult) {
      navigator.clipboard.writeText(scanResult);
      toast.success(t('qr.scanner.result.copied'));
    }
  };

  return (
    <ToolLayout
      title={t('qr.scanner.title')}
      description={t('qr.scanner.description')}
      icon={ScanLine}
      iconBgColor="bg-blue-500/10"
      backHref="/file-tools"
      backLabel={t('nav.file_tools')} // Assuming back label can just be "File Tools" or similar generic back
    >
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-2 shadow-sm">
            <CardContent className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3 mb-8">
                  <TabsTrigger value="camera" onClick={() => setIsScanning(false)}>
                    <Camera className="w-4 h-4 mr-2" /> {t('qr.scanner.tabs.camera')}
                  </TabsTrigger>
                  <TabsTrigger value="upload" onClick={() => stopCamera()}>
                    <Upload className="w-4 h-4 mr-2" /> {t('qr.scanner.tabs.upload')}
                  </TabsTrigger>
                  <TabsTrigger value="paste" onClick={() => stopCamera()}>
                    <Clipboard className="w-4 h-4 mr-2" /> {t('qr.scanner.tabs.paste')}
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="camera" className="space-y-4">
                  <div className="relative min-h-[300px] bg-black/5 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-4 overflow-hidden">
                    <div id="reader" className="w-full max-w-sm rounded-[50px] overflow-hidden"></div>
                    {!isScanning && (
                      <div className="text-center space-y-4">
                        <ScanLine className="w-16 h-16 text-muted-foreground mx-auto opacity-50" />
                        <Button size="lg" onClick={startCamera}>{t('qr.scanner.camera.start')}</Button>
                      </div>
                    )}
                    {isScanning && (
                      <Button variant="destructive" className="mt-4 z-10" onClick={stopCamera}>{t('qr.scanner.camera.stop')}</Button>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="upload" className="space-y-4">
                  <div
                    className="min-h-[300px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileUpload}
                    />
                    <ImageIcon className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-lg font-semibold">{t('qr.scanner.upload.click')}</h3>
                    <p className="text-muted-foreground text-sm">{t('qr.scanner.upload.supports')}</p>

                    {/* Hidden div for library logic reuse if needed, though we use scanFile API */}
                    <div id="file-reader-dummy" className="hidden"></div>
                  </div>
                </TabsContent>

                <TabsContent value="paste" className="space-y-4">
                  <div className="min-h-[300px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-8 bg-muted/20">
                    <div id="paste-reader-dummy" className="hidden"></div>
                    <Clipboard className="w-16 h-16 text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-lg font-semibold mb-2">{t('qr.scanner.paste.title')}</h3>
                    <p className="text-muted-foreground text-sm mb-6 max-w-xs text-center">
                      {t('qr.scanner.paste.instruction')}
                    </p>
                    <Button size="lg" onClick={handlePaste}>{t('qr.scanner.paste.button')}</Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border shadow-md">
            <CardHeader className="bg-muted/30">
              <CardTitle>{t('qr.scanner.result.title')}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {scanResult ? (
                <div className="space-y-4">
                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg break-all">
                    <p className="font-mono text-sm">{scanResult}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1" onClick={copyToClipboard}>
                      <Copy className="w-4 h-4 mr-2" /> {t('qr.scanner.result.copy')}
                    </Button>
                    {scanResult.startsWith('http') && (
                      <Button variant="outline" className="flex-1" onClick={() => window.open(scanResult, '_blank')}>
                        {t('qr.scanner.result.open_link')}
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <ScanLine className="w-12 h-12 mx-auto mb-3 opacity-20" />
                  <p>{t('qr.scanner.result.placeholder')}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border shadow-md bg-linear-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
            <CardHeader>
              <CardTitle className="text-lg">{t('qr.scanner.supported_formats')}</CardTitle>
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
    </ToolLayout>
  );
}
