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
                <div className="flex items-center gap-2 px-4 w-full overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    {FILTER_PRESETS.map((preset) => (
                        <button
                            key={preset.id}
                            onClick={() => handlePresetSelect(preset.id)}
                            className="flex flex-col items-center gap-1 group min-w-[54px]"
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-lg overflow-hidden border transition-all relative shrink-0",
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
                                "w-full max-w-[54px] px-1 py-0.5 rounded-full backdrop-blur-sm flex items-center justify-center",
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
        // Determine Min/Max/Step based on active context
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
            displayValue = `${Math.round(sliderValue * 100)}%`;
            // For adjustment, value might be -1 to 1, we show % based on that? or just number?
            // Since slider is 0-100 visually often, but here it's -1 to 1.
            // To keep it simple show raw int value 
            displayValue = `${Math.round(sliderValue * 100)}`;
        } else {
            return <div className="h-0" />;
        }

        return (
            <div className="w-full px-8 py-0">
                <div className="flex justify-between items-center mb-2">
                    {/* Compact Label and Value - Reduced Size [8px] */}
                    <div className="px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-[8px] font-medium text-white capitalize tracking-widest leading-none text-center">{label}</span>
                    </div>
                    <div className="px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-[8px] font-mono text-white leading-none text-center">{displayValue}</span>
                    </div>
                </div>
                <Slider
                    value={[sliderValue]}
                    min={min}
                    max={max}
                    step={step}
                    onValueChange={handleSliderChange}
                    className="py-1 touch-none [&_[data-slot=slider-track]]:bg-white/20 [&_[data-slot=slider-track]]:h-0.5 [&_[data-slot=slider-range]]:bg-white [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:ring-white/30 [&_[data-slot=slider-thumb]]:h-3 [&_[data-slot=slider-thumb]]:w-3"
                />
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
            // MAX Transparency: bg-transparent with blur
            className="fixed bottom-0 left-0 right-0 z-[60] bg-transparent backdrop-blur-sm border-t border-white/5 shadow-2xl flex flex-col pb-safe"
        >
            {/* Ultra Compact Header */}
            <div className="relative flex items-center justify-center pt-2 pb-0">
                {/* Buttons */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="absolute left-2 top-1.5 h-6 w-6 rounded-full bg-black/20 hover:bg-black/30 p-1 text-white"
                >
                    <X className="w-full h-full" />
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onApply}
                    className="absolute right-2 top-1.5 h-6 w-6 rounded-full bg-primary/80 hover:bg-primary text-primary-foreground p-1 shadow-sm"
                >
                    <Check className="w-full h-full" />
                </Button>

                {/* Tabs with background pill for contrast - Centered - START CASE */}
                {/* Tabs kept at [9px] as requested */}
                <div className="flex gap-0 bg-black/30 p-0.5 rounded-full border border-white/5 shadow-sm scale-75 origin-top backdrop-blur-md justify-center">
                    {["Filters", "Adjust", "Opacity"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab.toLowerCase());
                                if (tab.toLowerCase() === 'opacity') setSelectedAdjustment(null);
                            }}
                            className={cn(
                                "px-3 py-1 rounded-full text-[9px] font-medium capitalize tracking-wider transition-all flex items-center justify-center",
                                activeTab === tab.toLowerCase()
                                    ? "bg-white text-black shadow-sm"
                                    : "text-white/80 hover:text-white"
                            )}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Compact Content Area */}
            <div className="flex flex-col gap-1 pb-4 pt-1">
                {/* Slider */}
                <div className="min-h-[36px] flex items-center justify-center w-full">
                    {renderSlider()}
                </div>

                {/* Thumbnails */}
                <div className="min-h-[60px] flex items-center justify-center">
                    {renderBottomContent()}
                </div>
            </div>
        </motion.div>
    );
};
