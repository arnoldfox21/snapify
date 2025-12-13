'use client';

import { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, QrCode, Upload, RefreshCw, Type, Link as LinkIcon, Palette, Image as ImageIcon, CheckCircle2, Shield, Zap } from 'lucide-react';
import ToolLayout from '@/components/tool-layout';
import { FeatureCard } from '@/components/social-media/feature-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { motion } from 'framer-motion';
import { generateFileName } from '@/lib/utils';
import { toast } from 'sonner';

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

export default function QrCodeGeneratorClient() {
  const [content, setContent] = useState('https://snapify.cloud');
  const [size, setSize] = useState([256]);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('H');
  const [includeImage, setIncludeImage] = useState(false);
  const [imageSrc, setImageSrc] = useState('');
  const [imageSize, setImageSize] = useState([24]);
  const [excavate, setExcavate] = useState(true);

  const qrRef = useRef<SVGSVGElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownload = (format: 'png' | 'svg') => {
    const svg = qrRef.current;
    if (!svg) return;

    const filename = generateFileName('qrcode', `.${format}`);

    if (format === 'svg') {
      const svgData = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        canvas.width = size[0];
        canvas.height = size[0];
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const pngFile = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.href = pngFile;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      };

      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
    toast.success(`Downloaded as ${format.toUpperCase()}`);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result as string) {
          setImageSrc(e.target!.result as string);
          setIncludeImage(true);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <ToolLayout
      title="QR Code Generator"
      description="Create custom QR codes instantly. Add logos, customize colors, and download in high resolution."
      icon={QrCode}
      iconBgColor="bg-linear-to-br from-indigo-500 to-purple-500"
      backHref="/social-media"
      backLabel="Back to Social Media Tools"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Controls Section */}
          <motion.div variants={item} className="lg:col-span-2 space-y-6">
            <Card className="border-2 shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Configuration</CardTitle>
                <CardDescription>Customize your QR code content and appearance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Content Type</Label>
                  <Tabs defaultValue="url" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-4">
                      <TabsTrigger value="url" className="flex items-center gap-2">
                        <LinkIcon className="w-4 h-4" /> URL
                      </TabsTrigger>
                      <TabsTrigger value="text" className="flex items-center gap-2">
                        <Type className="w-4 h-4" /> Text
                      </TabsTrigger>
                    </TabsList>
                    <div className="space-y-2">
                      <Label htmlFor="content">Data</Label>
                      <Input
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Enter URL or text..."
                        className="h-12 text-lg"
                      />
                    </div>
                  </Tabs>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Palette className="w-4 h-4 text-primary" />
                      <Label className="font-semibold">Colors</Label>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="space-y-1.5 flex-1">
                        <Label className="text-xs text-muted-foreground">Foreground</Label>
                        <div className="flex gap-2">
                          <Input
                            type="color"
                            value={fgColor}
                            onChange={(e) => setFgColor(e.target.value)}
                            className="w-12 h-10 p-1 cursor-pointer"
                          />
                          <Input
                            value={fgColor}
                            onChange={(e) => setFgColor(e.target.value)}
                            className="uppercase font-mono"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5 flex-1">
                        <Label className="text-xs text-muted-foreground">Background</Label>
                        <div className="flex gap-2">
                          <Input
                            type="color"
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="w-12 h-10 p-1 cursor-pointer"
                          />
                          <Input
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="uppercase font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <ImageIcon className="w-4 h-4 text-primary" />
                      <Label className="font-semibold">Logo</Label>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          {includeImage ? "Change Logo" : "Upload Logo"}
                        </Button>
                        <Input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleImageUpload}
                        />
                        {includeImage && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setIncludeImage(false);
                              setImageSrc('');
                            }}
                            className="text-destructive"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </Button>
                        )}
                      </div>

                      {includeImage && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <Label>Logo Size</Label>
                            <span className="text-muted-foreground">{Math.round((imageSize[0] / size[0]) * 100)}%</span>
                          </div>
                          <Slider
                            value={imageSize}
                            onValueChange={setImageSize}
                            min={10}
                            max={size[0] / 3}
                            step={1}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <Label>Size ({size[0]}px)</Label>
                      </div>
                      <Slider
                        value={size}
                        onValueChange={setSize}
                        min={128}
                        max={1024}
                        step={32}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Error Correction</Label>
                      <Select value={level} onValueChange={(v: any) => setLevel(v)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="L">Low (7%)</SelectItem>
                          <SelectItem value="M">Medium (15%)</SelectItem>
                          <SelectItem value="Q">Quartile (25%)</SelectItem>
                          <SelectItem value="H">High (30%)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-indigo-100 dark:bg-indigo-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h3 className="font-semibold mb-2">Instant</h3>
                <p className="text-sm text-muted-foreground">Generated client-side in real-time</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-purple-100 dark:bg-purple-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">Secure</h3>
                <p className="text-sm text-muted-foreground">Your data never leaves your browser</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm text-center hover:shadow-md transition-shadow">
                <div className="bg-blue-100 dark:bg-blue-900/50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold mb-2">High Quality</h3>
                <p className="text-sm text-muted-foreground">Vector SVG and high-res PNG types</p>
              </div>
            </div>
          </motion.div>

          {/* Preview Section */}
          <motion.div variants={item} className="space-y-6">
            <Card className="border-2 shadow-lg sticky top-24">
              <CardHeader>
                <CardTitle>Preview</CardTitle>
                <CardDescription>Live preview of your QR code</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center gap-8">
                <div className="p-8 bg-white rounded-xl shadow-inner border border-stone-200">
                  <QRCodeSVG
                    ref={qrRef}
                    value={content}
                    size={256} // Fixed display size, scaling handled by download
                    bgColor={bgColor}
                    fgColor={fgColor}
                    level={level}
                    includeMargin={true}
                    imageSettings={includeImage && imageSrc ? {
                      src: imageSrc,
                      height: imageSize[0],
                      width: imageSize[0],
                      excavate: excavate,
                    } : undefined}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 w-full">
                  <Button
                    variant="outline"
                    onClick={() => handleDownload('svg')}
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    SVG
                  </Button>
                  <Button
                    onClick={() => handleDownload('png')}
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    PNG
                  </Button>
                </div>

                <div className="text-xs text-muted-foreground text-center">
                  <p>Dimensions: {size[0]}x{size[0]}px</p>
                  <p>Correction: {level === 'L' ? 'Low' : level === 'M' ? 'Medium' : level === 'Q' ? 'Quartile' : 'High'}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <FeatureCard
            features={[
              "Real-time Generation",
              "Custom Colors & Logos",
              "High-Resolution Downloads",
              "Vector SVG Support",
              "No Traffic Limits",
              "100% Client-Side Privacy"
            ]}
          />

          <Card className="border shadow-md bg-linear-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30">
            <CardHeader>
              <CardTitle className="text-lg">Pro Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>Use <strong>High</strong> error correction when adding a logo</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>Ensure good contrast between foreground and background</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full mt-1.5 shrink-0"></div>
                  <span>Test your QR code with a phone before printing</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </ToolLayout>
  );
}
