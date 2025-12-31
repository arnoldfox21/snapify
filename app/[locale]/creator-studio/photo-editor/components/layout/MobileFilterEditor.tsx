import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { X, Check, Sun, Contrast, Droplets, CloudFog } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FILTER_PRESETS } from "../../utils/filters/presets";
// @ts-ignore
import type { FabricObject } from "fabric";
import { cn } from "@/lib/utils";

interface MobileFilterEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onApply: () => void;
    activeObject: FabricObject | null;
    onUpdate: (key: string, value: any) => void;
    onApplyFilter: (filterName: string, value: number) => void;
    onApplyPreset: (presetId: string) => void;
    isGlobalFilterMode: boolean;
}

const ADJUSTMENT_TOOLS = [
    { id: 'brightness', label: 'Brightness', icon: Sun, min: -1, max: 1, step: 0.01, filterParams: { key: 'brightness', type: 'Brightness' } },
    { id: 'contrast', label: 'Contrast', icon: Contrast, min: -1, max: 1, step: 0.01, filterParams: { key: 'contrast', type: 'Contrast' } },
    { id: 'saturation', label: 'Saturation', icon: Droplets, min: -1, max: 1, step: 0.01, filterParams: { key: 'saturation', type: 'Saturation' } },
    { id: 'noise', label: 'Grain', icon: CloudFog, min: 0, max: 100, step: 1, filterParams: { key: 'noise', type: 'Noise' } },
];

const getCSSFilter = (id: string) => {
    switch (id) {
        case 'vintage': return 'sepia(0.5) contrast(0.8) brightness(1.1)';
        case 'sepia': return 'sepia(1)';
        case 'grayscale': return 'grayscale(1)';
        case 'kodachrome': return 'contrast(1.2) saturate(1.3) sepia(0.3)';
        case 'technicolor': return 'saturate(2) contrast(1.2)';
        case 'polaroid': return 'sepia(0.2) contrast(1.1) brightness(1.1)';
        default: return 'none';
    }
};

export const MobileFilterEditor = ({
    isOpen,
    onClose,
    onApply,
    activeObject,
    onUpdate,
    onApplyFilter,
    onApplyPreset,
    isGlobalFilterMode
}: MobileFilterEditorProps) => {

    const [activeTab, setActiveTab] = useState("filters"); // filters, adjust, opacity
    const [selectedPreset, setSelectedPreset] = useState("none");
    const [selectedAdjustment, setSelectedAdjustment] = useState<typeof ADJUSTMENT_TOOLS[0] | null>(null);

    // Local slider state to ensure smooth UI updates
    const [sliderValue, setSliderValue] = useState(0);

    // Sync Slider State when Tab or Selection Changes
    useEffect(() => {
        if (activeTab === 'opacity') {
            const opacity = activeObject ? (activeObject as any).opacity || 1 : 1;
            setSliderValue(opacity);
        } else if (activeTab === 'filters') {
            setSliderValue(1); // Reset intensity to 100% when switching to filters (simplified)
        } else if (activeTab === 'adjust' && selectedAdjustment) {
            // Read current value from object
            const val = getCurrentAdjustmentValue();
            setSliderValue(val);
        }
    }, [activeTab, selectedAdjustment, activeObject]);

    const getCurrentAdjustmentValue = () => {
        if (!selectedAdjustment || !activeObject) return 0;
        // @ts-ignore
        if (activeObject.filters) {
            // @ts-ignore
            const foundOption = activeObject.filters.find((f: any) => f.type === selectedAdjustment.filterParams.type);
            if (foundOption) {
                return foundOption[selectedAdjustment.filterParams.key] || 0;
            }
        }
        return 0;
    };

    // Handlers
    const handleSliderChange = (val: number[]) => {
        const newValue = val[0];
        setSliderValue(newValue); // Immediate UI update

        if (activeTab === 'opacity') {
            onUpdate("opacity", newValue);
        } else if (activeTab === 'filters') {
            onApplyPreset(`intensity-${newValue}`);
        } else if (activeTab === 'adjust' && selectedAdjustment) {
            onApplyFilter(selectedAdjustment.filterParams.type, newValue);
        }
    };

    const handlePresetSelect = (presetId: string) => {
        setSelectedPreset(presetId);
        onApplyPreset(presetId);
        // Reset intensity slider visual if needed, but keeping it simple
        if (activeTab === 'filters') setSliderValue(1);
    };

    // Render Bottom Content based on Tab
    const renderBottomContent = () => {
        if (activeTab === "filters") {
            return (
                <div className="flex items-center gap-1 px-4 w-full overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {FILTER_PRESETS.map((preset) => (
                        <button
                            key={preset.id}
                            onClick={() => handlePresetSelect(preset.id)}
                            className="flex flex-col items-center gap-1 group min-w-[54px]"
                        >
                            <div className={cn(
                                "w-12 h-12 rounded-lg overflow-hidden border transition-all relative shrink-0",
                                selectedPreset === preset.id ? "border-primary ring-1 ring-primary scale-100 shadow-xl shadow-black/20" : "border-white/20 opacity-90 scale-95"
                            )}>
                                <Image
                                    src="/images/filter-ilustration.webp"
                                    alt={preset.name}
                                    fill
                                    className="object-cover"
                                    sizes="40px"
                                    style={{ filter: getCSSFilter(preset.id) }}
                                />
                                {selectedPreset === preset.id && (
                                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                        <Check className="w-3 h-3 text-white drop-shadow-md" />
                                    </div>
                                )}
                            </div>
                            {/* Text Pill - Reduced Size [7px] */}
                            <div className={cn(
                                "w-full max-w-[54px] px-1 py-0.5 rounded-lg backdrop-blur-sm flex items-center justify-center",
                                selectedPreset === preset.id ? "bg-primary" : "bg-black/40"
                            )}>
                                <span className={cn(
                                    "text-[7px] font-medium tracking-wide capitalize transition-colors truncate w-full text-center leading-none",
                                    selectedPreset === preset.id ? "text-white" : "text-white/90"
                                )}>
                                    {preset.name}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            );
        }

        if (activeTab === "adjust") {
            return (
                <div className="flex items-center gap-4 px-4 w-full overflow-x-auto justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {ADJUSTMENT_TOOLS.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => setSelectedAdjustment(tool)}
                            className="flex flex-col items-center gap-1 group min-w-[48px]"
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center border transition-all relative shrink-0",
                                selectedAdjustment?.id === tool.id ? "border-primary bg-primary/20 text-primary shadow-xl shadow-primary/10" : "border-transparent bg-black/30 text-white"
                            )}>
                                <tool.icon size={14} strokeWidth={selectedAdjustment?.id === tool.id ? 2 : 1.5} />
                            </div>
                            {/* Text Pill - Reduced Size [7px] */}
                            <div className={cn(
                                "w-full min-w-[48px] px-1 py-0.5 rounded-full backdrop-blur-sm flex items-center justify-center",
                                selectedAdjustment?.id === tool.id ? "bg-primary" : "bg-black/40"
                            )}>
                                <span className={cn(
                                    "text-[7px] font-medium tracking-wide capitalize transition-colors w-full text-center leading-none",
                                    selectedAdjustment?.id === tool.id ? "text-white" : "text-white/90"
                                )}>
                                    {tool.label}
                                </span>
                            </div>
                        </button>
                    ))}
                </div>
            );
        }

        return null;
    };

    // Slider Section - Unified
    const renderSlider = () => {
        let min = 0, max = 1, step = 0.01;
        let label = "";
        let displayValue = "";

        if (activeTab === 'opacity') {
            label = "Opacity";
            displayValue = `${Math.round(sliderValue * 100)}%`;
        } else if (activeTab === 'filters') {
            label = "Intensity";
            displayValue = `${Math.round(sliderValue * 100)}%`;
            step = 0.05;
        } else if (activeTab === 'adjust' && selectedAdjustment) {
            min = selectedAdjustment.min;
            max = selectedAdjustment.max;
            step = selectedAdjustment.step;
            label = selectedAdjustment.label;
            displayValue = `${Math.round(sliderValue * 100)}`;
        } else {
            return <div className="h-0" />;
        }

        return (
            <div className="w-full px-6 py-2 flex justify-center">
                <div className="w-full flex items-center gap-4">
                    <span className="text-[10px] font-medium text-muted-foreground capitalize tracking-wide min-w-[50px] text-left shrink-0">{label}</span>
                    <Slider
                        value={[sliderValue]}
                        min={min}
                        max={max}
                        step={step}
                        onValueChange={handleSliderChange}
                        className="flex-1 touch-none"
                    />
                    <span className="text-[10px] font-mono text-muted-foreground text-right min-w-[30px] shrink-0">{displayValue}</span>
                </div>
            </div>
        );
    };

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-background/50 border-t border-border/50 shadow-2xl flex flex-col pb-safe rounded-t-2xl overflow-hidden"
        >
            <div className="relative flex items-center justify-between px-4 py-3 border-b border-border/50 bg-muted/20">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="h-8 w-8 rounded-full bg-transparent hover:bg-muted text-muted-foreground hover:text-foreground"
                >
                    <X size={18} />
                </Button>

                <div className="flex gap-1 bg-muted p-1 rounded-full border border-border/50">
                    {["Filters", "Adjust", "Opacity"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab.toLowerCase());
                                if (tab.toLowerCase() === 'opacity') setSelectedAdjustment(null);
                            }}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-[10px] font-medium transition-all",
                                activeTab === tab.toLowerCase()
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onApply}
                    className="h-8 w-8 rounded-full bg-transparent hover:bg-muted text-primary hover:text-primary/80"
                >
                    <Check size={18} />
                </Button>
            </div>

            <div className="flex flex-col gap-4 py-6 bg-background/50">
                <div className="min-h-[40px] flex items-center justify-center w-full">
                    {renderSlider()}
                </div>

                <div className="min-h-[80px] flex items-center justify-center">
                    {renderBottomContent()}
                </div>
            </div>
        </motion.div>
    );
};
