import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Settings, Film, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExportOptions {
    resolution: '720p' | '1080p' | '4k';
    format: 'mp4' | 'webm';
    fps: 24 | 30 | 60;
    quality: 'low' | 'medium' | 'high';
}

interface ExportOptionsDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onExport: (options: ExportOptions) => void;
}

export function ExportOptionsDialog({ isOpen, onClose, onExport }: ExportOptionsDialogProps) {
    const [options, setOptions] = useState<ExportOptions>({
        resolution: '1080p',
        format: 'mp4',
        fps: 30,
        quality: 'high',
    });

    const [isExporting, setIsExporting] = useState(false);

    const handleExportClick = () => {
        setIsExporting(true);
        // Simulate a small delay or just trigger the callback
        setTimeout(() => {
            onExport(options);
            setIsExporting(false);
            onClose();
        }, 500);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Dialog */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed left-4 right-4 top-1/2 -translate-y-1/2 z-50 bg-card border border-border rounded-3xl overflow-hidden shadow-2xl max-w-md mx-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-5 border-b border-border bg-muted/20">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-full bg-primary/10">
                                    <Download size={20} className="text-primary" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-foreground">Export Video</h2>
                                    <p className="text-xs text-muted-foreground">Choose your export settings</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
                            {/* Resolution */}
                            <OptionGroup label="Resolution">
                                <OptionButton
                                    label="720p"
                                    subLabel="HD"
                                    isActive={options.resolution === '720p'}
                                    onClick={() => setOptions({ ...options, resolution: '720p' })}
                                />
                                <OptionButton
                                    label="1080p"
                                    subLabel="FHD"
                                    isActive={options.resolution === '1080p'}
                                    onClick={() => setOptions({ ...options, resolution: '1080p' })}
                                />
                                <OptionButton
                                    label="4K"
                                    subLabel="UHD"
                                    isActive={options.resolution === '4k'}
                                    onClick={() => setOptions({ ...options, resolution: '4k' })}
                                />
                            </OptionGroup>

                            {/* Frame Rate */}
                            <OptionGroup label="Frame Rate">
                                <OptionButton
                                    label="24 fps"
                                    isActive={options.fps === 24}
                                    onClick={() => setOptions({ ...options, fps: 24 })}
                                />
                                <OptionButton
                                    label="30 fps"
                                    isActive={options.fps === 30}
                                    onClick={() => setOptions({ ...options, fps: 30 })}
                                />
                                <OptionButton
                                    label="60 fps"
                                    isActive={options.fps === 60}
                                    onClick={() => setOptions({ ...options, fps: 60 })}
                                />
                            </OptionGroup>

                            {/* Format */}
                            <OptionGroup label="Format">
                                <OptionButton
                                    label="MP4"
                                    subLabel="H.264"
                                    isActive={options.format === 'mp4'}
                                    onClick={() => setOptions({ ...options, format: 'mp4' })}
                                />
                                <OptionButton
                                    label="WebM"
                                    subLabel="VP9"
                                    isActive={options.format === 'webm'}
                                    onClick={() => setOptions({ ...options, format: 'webm' })}
                                />
                            </OptionGroup>

                            {/* Quality */}
                            <OptionGroup label="Quality">
                                <OptionButton
                                    label="Low"
                                    subLabel="Small Size"
                                    isActive={options.quality === 'low'}
                                    onClick={() => setOptions({ ...options, quality: 'low' })}
                                />
                                <OptionButton
                                    label="Medium"
                                    subLabel="Balanced"
                                    isActive={options.quality === 'medium'}
                                    onClick={() => setOptions({ ...options, quality: 'medium' })}
                                />
                                <OptionButton
                                    label="High"
                                    subLabel="Best Detail"
                                    isActive={options.quality === 'high'}
                                    onClick={() => setOptions({ ...options, quality: 'high' })}
                                />
                            </OptionGroup>

                            {/* Estimated Size (Mock) */}
                            <div className="p-4 rounded-xl bg-muted/30 border border-border flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Film size={16} />
                                    <span>Estimated Size:</span>
                                </div>
                                <span className="text-sm font-mono font-bold text-foreground">
                                    ~{estimateSize(options)} MB
                                </span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="p-5 border-t border-border bg-muted/10 flex gap-3">
                            <button
                                onClick={onClose}
                                className="flex-1 py-3 rounded-xl font-medium text-muted-foreground hover:bg-muted transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleExportClick}
                                disabled={isExporting}
                                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                            >
                                {isExporting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                        <span>Starting...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Start Export</span>
                                        <Download size={18} strokeWidth={2.5} />
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

function OptionGroup({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
            <div className="flex flex-wrap gap-2">
                {children}
            </div>
        </div>
    );
}

function OptionButton({ label, subLabel, isActive, onClick }: { label: string; subLabel?: string; isActive: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex-1 min-w-[30%] py-2.5 px-3 rounded-xl border text-sm transition-all relative overflow-hidden",
                isActive
                    ? "bg-primary/10 border-primary text-primary font-bold shadow-sm"
                    : "bg-background border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            )}
        >
            <div className="flex flex-col items-center gap-0.5">
                <span>{label}</span>
                {subLabel && <span className="text-[10px] font-normal opacity-70">{subLabel}</span>}
            </div>
            {isActive && (
                <div className="absolute top-1 right-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                </div>
            )}
        </button>
    );
}

function estimateSize(options: ExportOptions) {
    // Very rough estimation logistics
    let base = 50; // MB
    if (options.resolution === '720p') base *= 0.6;
    if (options.resolution === '4k') base *= 3;
    if (options.fps === 60) base *= 1.5;
    if (options.quality === 'low') base *= 0.5;
    if (options.quality === 'high') base *= 1.5;
    return Math.round(base);
}
