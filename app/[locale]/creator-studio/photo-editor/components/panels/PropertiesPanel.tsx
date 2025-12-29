import React from "react";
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
import { ChevronDown, Image as ImageIcon } from "lucide-react";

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
}

export const PropertiesPanel = ({ activeObject, onUpdate, onApplyFilter, onApplyPreset, canvasSize, onResize, onFitToImage, zoom, onZoomChange, layers = [], isGlobalFilterMode = false }: PropertiesPanelProps) => {
    if (!activeObject && !isGlobalFilterMode) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 space-y-6"
            >
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider border-b border-border pb-2">
                    Canvas Settings
                </h3>
                {canvasSize && onResize && (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <label className="text-xs text-muted-foreground">Scale / Zoom</label>
                                <span className="text-xs text-foreground font-medium">{Math.round((zoom || 1) * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min={0.1}
                                max={1.5}
                                step={0.05}
                                value={zoom || 1}
                                onChange={(e) => onZoomChange?.(parseFloat(e.target.value))}
                                className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                            />
                            <p className="text-[10px] text-muted-foreground">Adjust scale to fit screen without affecting export.</p>
                        </div>

                        <div className="space-y-2">
                            {(() => {
                                // @ts-ignore
                                const imageLayers = layers.filter(l => l.type === 'image');
                                const hasImages = imageLayers.length > 0;
                                const isMultiple = imageLayers.length > 1;

                                if (isMultiple) {
                                    return (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <motion.button
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className="w-full px-3 py-2 bg-secondary text-secondary-foreground rounded text-xs font-medium border border-border hover:bg-secondary/80 transition-colors flex items-center justify-center gap-2"
                                                >
                                                    Fit Canvas to Image <ChevronDown className="w-3 h-3" />
                                                </motion.button>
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
                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => onFitToImage?.()}
                                        disabled={!hasImages}
                                        className={`w-full px-3 py-2 rounded text-xs font-medium border transition-colors ${hasImages ? 'bg-secondary text-secondary-foreground border-border hover:bg-secondary/80' : 'bg-muted text-muted-foreground border-transparent cursor-not-allowed opacity-50'}`}
                                    >
                                        Fit Canvas to Image
                                    </motion.button>
                                );
                            })()}
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs text-muted-foreground">Presets</label>
                            <div className="grid grid-cols-2 gap-2">
                                {[
                                    { label: "Square (1:1)", w: 1080, h: 1080 },
                                    { label: "Portrait (4:5)", w: 1080, h: 1350 },
                                    { label: "Story (9:16)", w: 1080, h: 1920 },
                                    { label: "Landscape (16:9)", w: 1920, h: 1080 }
                                ].map((preset) => (
                                    <motion.button
                                        key={preset.label}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => onResize(preset.w, preset.h)}
                                        className={`px-3 py-2 border rounded text-xs transition-colors ${canvasSize.width === preset.w && canvasSize.height === preset.h ? 'bg-primary text-primary-foreground border-primary' : 'bg-card hover:bg-accent border-border text-foreground'}`}
                                    >
                                        {preset.label}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                            <div className="space-y-1">
                                <label className="text-[10px] text-muted-foreground uppercase">Width</label>
                                <div className="text-sm font-mono text-foreground">{Math.round(canvasSize.width)}px</div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] text-muted-foreground uppercase">Height</label>
                                <div className="text-sm font-mono text-foreground">{Math.round(canvasSize.height)}px</div>
                            </div>
                        </div>
                    </div>
                )}
            </motion.div>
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

            <div className="h-32" /> {/* Bottom Spacer */}
        </motion.div>
    );
};
