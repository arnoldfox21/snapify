
import React, { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Download, Check, FileImage } from "lucide-react";
import { motion } from "framer-motion";

interface ExportDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onExport: (options: { format: 'png' | 'jpeg' | 'webp', quality: number, multiplier: number }) => void;
    canvasSize: { width: number, height: number };
}

export const ExportDialog = ({ open, onOpenChange, onExport, canvasSize }: ExportDialogProps) => {
    const [format, setFormat] = useState<'png' | 'jpeg' | 'webp'>('png');
    const [quality, setQuality] = useState(0.9);
    const [multiplier, setMultiplier] = useState(2);

    const handleExport = () => {
        onExport({ format, quality, multiplier });
        onOpenChange(false);
    };

    const estimatedSize = {
        width: canvasSize.width * multiplier,
        height: canvasSize.height * multiplier
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Export Image</DialogTitle>
                    <DialogDescription>
                        Configure your export settings for the best result.
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-6 py-4">
                    {/* Format Selection */}
                    <div className="space-y-3">
                        <Label>Format</Label>
                        <div className="grid grid-cols-3 gap-2">
                            {['png', 'jpeg', 'webp'].map((fmt) => (
                                <button
                                    key={fmt}
                                    onClick={() => setFormat(fmt as any)}
                                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${format === fmt ? 'border-primary bg-primary/5' : 'border-muted hover:border-muted-foreground/50'}`}
                                >
                                    <span className="uppercase text-xs font-bold mb-1">{fmt}</span>
                                    {format === fmt && <Check className="w-4 h-4 text-primary" />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quality Slider - Only for JPEG/WEBP */}
                    {format !== 'png' && (
                        <div className="space-y-4">
                            <div className="flex justify-between">
                                <Label>Quality</Label>
                                <span className="text-xs text-muted-foreground">{Math.round(quality * 100)}%</span>
                            </div>
                            <Slider
                                value={[quality]}
                                min={0.1}
                                max={1}
                                step={0.1}
                                onValueChange={([val]) => setQuality(val)}
                            />
                        </div>
                    )}

                    {/* Scale / Multiplier */}
                    <div className="space-y-3">
                        <Label>Scale / Resolution</Label>
                        <div className="grid grid-cols-3 gap-2">
                            {[1, 2, 4].map((m) => (
                                <button
                                    key={m}
                                    onClick={() => setMultiplier(m)}
                                    className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${multiplier === m ? 'border-primary bg-primary/5' : 'border-muted hover:border-muted-foreground/50'}`}
                                >
                                    <span className="text-sm font-bold mb-1">{m}x</span>
                                    <span className="text-[10px] text-muted-foreground">{canvasSize.width * m} x {canvasSize.height * m}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Summary Card */}
                    <div className="p-3 bg-muted/50 rounded-lg flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <FileImage className="w-4 h-4" />
                            Final Resolution
                        </div>
                        <div className="font-mono">
                            {estimatedSize.width} x {estimatedSize.height} px
                        </div>
                    </div>

                </div>

                <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleExport} className="min-w-[120px] gap-2">
                        <Download className="w-4 h-4" /> Export
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
};
