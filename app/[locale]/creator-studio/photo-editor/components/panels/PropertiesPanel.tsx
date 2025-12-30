import React, { useState, useEffect } from "react";
import { TextControls } from "../features/text/TextControls";
import { FilterControls } from "../features/filters/FilterControls";
// @ts-ignore
import type { FabricObject } from "fabric";
import { motion, AnimatePresence } from "framer-motion";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Image as ImageIcon, Instagram, Facebook, Youtube, Smartphone, LayoutTemplate, Monitor, Type } from "lucide-react";
import { BackgroundPanel } from "./BackgroundPanel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export interface PropertiesPanelProps {
    activeObject: FabricObject | null;
    onUpdate: (key: string, value: any) => void;
    onApplyFilter: (filterName: string, value: number) => void;
    onApplyPreset?: (presetId: string) => void;
    canvasSize?: { width: number; height: number };
    onResize?: (width: number, height: number) => void;
    onFitToImage?: (target?: FabricObject) => void;
    zoom?: number;
    onZoomChange?: (value: number) => void;
    layers?: FabricObject[];
    isGlobalFilterMode?: boolean;
    canvasBackgroundColor?: string | null;
    onSetBackgroundColor?: (color: string | null) => void;
}

const SOCIAL_PRESETS = {
    instagram: [
        { label: "Post (Square)", w: 1080, h: 1080, icon: Instagram },
        { label: "Story", w: 1080, h: 1920, icon: Instagram },
    ],
    facebook: [
        { label: "Post", w: 1200, h: 630, icon: Facebook },
        { label: "Cover", w: 851, h: 315, icon: Facebook },
    ],
    youtube: [
        { label: "Thumbnail", w: 1280, h: 720, icon: Youtube },
        { label: "Shorts", w: 1080, h: 1920, icon: Youtube },
    ],
    tiktok: [
        { label: "Video", w: 1080, h: 1920, icon: Smartphone },
    ],
    common: [
        { label: "Square (1:1)", w: 1080, h: 1080, icon: LayoutTemplate },
        { label: "Portrait (4:5)", w: 1080, h: 1350, icon: LayoutTemplate },
        { label: "Landscape (16:9)", w: 1920, h: 1080, icon: Monitor },
        { label: "A4", w: 2480, h: 3508, icon: LayoutTemplate },
        { label: "Letter", w: 2550, h: 3300, icon: LayoutTemplate },
    ]
};

export const PropertiesPanel = ({
    activeObject, onUpdate, onApplyFilter, onApplyPreset,
    canvasSize, onResize, onFitToImage, zoom, onZoomChange,
    layers = [], isGlobalFilterMode = false,
    canvasBackgroundColor, onSetBackgroundColor
}: PropertiesPanelProps) => {

    const [customSize, setCustomSize] = useState({ width: canvasSize?.width || 1080, height: canvasSize?.height || 1080 });

    useEffect(() => {
        if (canvasSize) {
            setCustomSize({ width: Math.round(canvasSize.width), height: Math.round(canvasSize.height) });
        }
    }, [canvasSize]);

    const handleCustomSizeChange = (key: 'width' | 'height', value: string) => {
        const numValue = parseInt(value) || 0;
        setCustomSize(prev => ({ ...prev, [key]: numValue }));
    };

    const applyCustomSize = () => {
        if (onResize) {
            onResize(customSize.width, customSize.height);
        }
    };

    if (!activeObject && !isGlobalFilterMode) {
        return (
            <ScrollArea className="h-full">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 space-y-6 pb-20"
                >
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2 mb-4">
                        Canvas Settings
                    </h3>

                    {/* Background Settings */}
                    {onSetBackgroundColor && (
                        <div className="space-y-3">
                            <Label className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Background</Label>
                            <div className="bg-secondary/30 p-3 rounded-lg border border-border/50">
                                <BackgroundPanel
                                    currentColor={canvasBackgroundColor || null}
                                    onChange={onSetBackgroundColor}
                                    onClose={() => { }}
                                />
                            </div>
                        </div>
                    )}

                    {canvasSize && onResize && (
                        <div className="space-y-6">
                            {/* Size & Presets */}
                            <div className="space-y-3">
                                <Label className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Canvas Size</Label>

                                <Tabs defaultValue="presets" className="w-full">
                                    <TabsList className="grid w-full grid-cols-2 mb-4">
                                        <TabsTrigger value="presets">Presets</TabsTrigger>
                                        <TabsTrigger value="custom">Custom</TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="presets" className="space-y-4">
                                        {/* Instagram Group */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                                <Instagram className="w-3 h-3" /> Instagram
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                {SOCIAL_PRESETS.instagram.map((preset) => (
                                                    <Button
                                                        key={preset.label}
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => onResize(preset.w, preset.h)}
                                                        className={cn(
                                                            "h-auto py-2 flex flex-col gap-1 text-[10px] items-center justify-center border-border/60 hover:border-primary/50 hover:bg-primary/5 transition-all",
                                                            canvasSize.width === preset.w && canvasSize.height === preset.h && "border-primary bg-primary/10 text-primary"
                                                        )}
                                                    >
                                                        <span className="font-semibold">{preset.label}</span>
                                                        <span className="text-[9px] opacity-70">{preset.w}x{preset.h}</span>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Facebook Group */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                                <Facebook className="w-3 h-3" /> Facebook
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                {SOCIAL_PRESETS.facebook.map((preset) => (
                                                    <Button
                                                        key={preset.label}
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => onResize(preset.w, preset.h)}
                                                        className={cn(
                                                            "justify-start h-auto py-2 text-[10px] flex gap-2 border-border/60 hover:border-primary/50 hover:bg-primary/5",
                                                            canvasSize.width === preset.w && canvasSize.height === preset.h && "border-primary bg-primary/10 text-primary"
                                                        )}
                                                    >
                                                        <div className="flex flex-col items-start gap-0.5 w-full">
                                                            <span className="font-semibold">{preset.label}</span>
                                                            <span className="text-[9px] opacity-70">{preset.w}x{preset.h}</span>
                                                        </div>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Youtube Group */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                                <Youtube className="w-3 h-3" /> YouTube
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                {SOCIAL_PRESETS.youtube.map((preset) => (
                                                    <Button
                                                        key={preset.label}
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => onResize(preset.w, preset.h)}
                                                        className={cn(
                                                            "justify-start h-auto py-2 text-[10px] flex gap-2 border-border/60 hover:border-primary/50 hover:bg-primary/5",
                                                            canvasSize.width === preset.w && canvasSize.height === preset.h && "border-primary bg-primary/10 text-primary"
                                                        )}
                                                    >
                                                        <div className="flex flex-col items-start gap-0.5 w-full">
                                                            <span className="font-semibold">{preset.label}</span>
                                                            <span className="text-[9px] opacity-70">{preset.w}x{preset.h}</span>
                                                        </div>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* TikTok Group */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                                <Smartphone className="w-3 h-3" /> TikTok
                                            </div>
                                            <div className="grid grid-cols-2 gap-2">
                                                {SOCIAL_PRESETS.tiktok.map((preset) => (
                                                    <Button
                                                        key={preset.label}
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => onResize(preset.w, preset.h)}
                                                        className={cn(
                                                            "justify-start h-auto py-2 text-[10px] flex gap-2 border-border/60 hover:border-primary/50 hover:bg-primary/5",
                                                            canvasSize.width === preset.w && canvasSize.height === preset.h && "border-primary bg-primary/10 text-primary"
                                                        )}
                                                    >
                                                        <div className="flex flex-col items-start gap-0.5 w-full">
                                                            <span className="font-semibold">{preset.label}</span>
                                                            <span className="text-[9px] opacity-70">{preset.w}x{preset.h}</span>
                                                        </div>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Common / Print */}
                                        <div className="space-y-2 pt-2 border-t border-border/50">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                                                <LayoutTemplate className="w-3 h-3" /> Common & Print
                                            </div>
                                            <div className="grid grid-cols-3 gap-2">
                                                {SOCIAL_PRESETS.common.map((preset) => (
                                                    <Button
                                                        key={preset.label}
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => onResize(preset.w, preset.h)}
                                                        className={cn(
                                                            "h-auto py-2 flex flex-col gap-1 text-[10px] items-center justify-center border-border/60 hover:border-primary/50 hover:bg-primary/5",
                                                            canvasSize.width === preset.w && canvasSize.height === preset.h && "border-primary bg-primary/10 text-primary"
                                                        )}
                                                    >
                                                        <span className="font-semibold">{preset.label}</span>
                                                        <span className="text-[9px] opacity-70">{preset.w}x{preset.h}</span>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    </TabsContent>

                                    <TabsContent value="custom" className="space-y-4">
                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="space-y-1.5">
                                                <Label className="text-[10px] uppercase text-muted-foreground">Width (px)</Label>
                                                <Input
                                                    type="number"
                                                    value={customSize.width}
                                                    onChange={(e) => handleCustomSizeChange('width', e.target.value)}
                                                    className="h-8 font-mono text-xs"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <Label className="text-[10px] uppercase text-muted-foreground">Height (px)</Label>
                                                <Input
                                                    type="number"
                                                    value={customSize.height}
                                                    onChange={(e) => handleCustomSizeChange('height', e.target.value)}
                                                    className="h-8 font-mono text-xs"
                                                />
                                            </div>
                                        </div>
                                        <Button onClick={applyCustomSize} size="sm" className="w-full h-8 text-xs">
                                            Apply Custom Size
                                        </Button>
                                    </TabsContent>
                                </Tabs>
                            </div>


                            {/* Zoom Control */}
                            <div className="space-y-3 pt-2">
                                <div className="flex justify-between items-center">
                                    <Label className="text-xs text-muted-foreground font-medium uppercase tracking-wide">Zoom</Label>
                                    <span className="text-xs text-foreground font-mono bg-secondary px-1.5 py-0.5 rounded">{Math.round((zoom || 1) * 100)}%</span>
                                </div>
                                <input
                                    type="range"
                                    min={0.1}
                                    max={1.5}
                                    step={0.05}
                                    value={zoom || 1}
                                    onChange={(e) => onZoomChange?.(parseFloat(e.target.value))}
                                    className="w-full accent-primary h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Fit to Content Helper */}
                            <div className="pt-2">
                                {(() => {
                                    // @ts-ignore
                                    const imageLayers = layers.filter(l => l.type === 'image');
                                    const hasImages = imageLayers.length > 0;
                                    const isMultiple = imageLayers.length > 1;

                                    if (isMultiple) {
                                        return (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="sm" className="w-full text-xs h-8 text-muted-foreground hover:text-foreground">
                                                        Fit Canvas to Image <ChevronDown className="w-3 h-3 ml-2" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-[200px]">
                                                    {imageLayers.map((img, i) => (
                                                        <DropdownMenuItem
                                                            key={i}
                                                            onClick={() => onFitToImage?.(img)}
                                                            className="gap-2 cursor-pointer"
                                                        >
                                                            <ImageIcon className="w-4 h-4 text-muted-foreground" />
                                                            <span>Image {imageLayers.length - i}</span>
                                                        </DropdownMenuItem>
                                                    ))}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        );
                                    }

                                    return (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => onFitToImage?.()}
                                            disabled={!hasImages}
                                            className="w-full text-xs h-8 text-muted-foreground hover:text-foreground disabled:opacity-50"
                                        >
                                            Fit Canvas to Content
                                        </Button>
                                    );
                                })()}
                            </div>
                        </div>
                    )}
                </motion.div>
            </ScrollArea>
        );
    }

    if (isGlobalFilterMode) {
        return (
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="p-4 pb-16 text-card-foreground"
            >
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6 border-b border-border pb-2">
                    Global Filters
                </h3>
                <p className="text-xs text-muted-foreground mb-4">
                    Applies to all images on the canvas.
                </p>
                <FilterControls onChange={onApplyFilter} onPresetChange={onApplyPreset} />
            </motion.div>
        );
    }

    // @ts-ignore
    const type = activeObject.type;

    return (
        <ScrollArea className="h-full">
            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.2 }}
                className="p-4 pb-32 text-card-foreground"
            >
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-6 border-b border-border pb-2">
                    {type} Properties
                </h3>

                {/* @ts-ignore */}
                {/* @ts-ignore */}
                {(type === 'i-text' || type === 'text') && activeObject && (
                    <TextControls object={activeObject} onChange={onUpdate} />
                )}

                {/* @ts-ignore */}
                {type === 'image' && (
                    <FilterControls
                        onChange={onApplyFilter}
                        onPresetChange={onApplyPreset}
                        currentValues={(() => {
                            const values: Record<string, number> = {};
                            // @ts-ignore
                            if (activeObject.filters) {
                                // @ts-ignore
                                activeObject.filters.forEach((f: any) => {
                                    // Map Fabric filter values to our controls
                                    // e.g. f.type = 'Brightness', f.brightness = 0.5
                                    const key = f.type;
                                    const valKey = key.toLowerCase();
                                    if (typeof f[valKey] === 'number') {
                                        values[key] = f[valKey];
                                    }
                                });
                            }
                            return values;
                        })()}
                    />
                )}

                {/* @ts-ignore */}
                {(type === 'rect' || type === 'circle' || type === 'triangle' || type === 'polygon') && (
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs text-muted-foreground">Color / Fill</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    // @ts-ignore
                                    value={activeObject.fill || "#000000"}
                                    onChange={(e) => onUpdate("fill", e.target.value)}
                                    className="w-8 h-8 p-0 border-0 rounded cursor-pointer ring-1 ring-border"
                                />
                                <span className="text-xs text-muted-foreground uppercase font-mono">
                                    {/* @ts-ignore */}
                                    {activeObject.fill?.toString()}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-6 pt-6 border-t border-border space-y-2">
                    <div className="flex justify-between">
                        <label className="text-xs text-muted-foreground">Opacity</label>
                        <span className="text-xs text-foreground font-medium">
                            {/* @ts-ignore */}
                            {Math.round((activeObject.opacity || 1) * 100)}%
                        </span>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.01}
                        // @ts-ignore
                        value={activeObject.opacity || 1}
                        onChange={(e) => onUpdate("opacity", parseFloat(e.target.value))}
                        className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                </div>
            </motion.div>
        </ScrollArea>
    );
};
