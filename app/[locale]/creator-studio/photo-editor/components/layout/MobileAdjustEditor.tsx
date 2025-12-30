import React, { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { X, Check, type LucideIcon, Pipette, Type, AlignLeft, AlignCenter, AlignRight, Bold, Italic } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
// @ts-ignore
import type { FabricObject } from "fabric";

interface MobileAdjustEditorProps {
    isOpen: boolean;
    onClose: () => void;
    activeObject: FabricObject | null;
    onUpdate: (key: string, value: any) => void;
    activeTab?: string;
}

export const MobileAdjustEditor = ({
    isOpen,
    onClose,
    activeObject,
    onUpdate,
    canvasBackgroundColor,
    onSetBackgroundColor
}: {
    isOpen: boolean;
    onClose: () => void;
    activeObject: FabricObject | null;
    onUpdate: (key: string, value: any) => void;
    canvasBackgroundColor?: string;
    onSetBackgroundColor?: (color: string) => void;
}) => {

    // Determine context based on activeObject
    const type = activeObject?.type || 'canvas';
    const isText = type === 'i-text' || type === 'text';
    const isCanvas = !activeObject;

    // State
    // If canvas, default to 'color'
    const [activeTool, setActiveTool] = useState<string>(isText || isCanvas ? 'color' : 'opacity');

    // Safety check - if switching from object to canvas, ensure valid tool
    useEffect(() => {
        if (isCanvas && activeTool !== 'color') {
            setActiveTool('color');
        } else if (!isCanvas && !isText && activeTool === 'color') {
            // If switching to image/shape (except text/shape color), might need opacity
            // But shapes have color. Images don't.
            if (type === 'image') setActiveTool('opacity');
        }
    }, [isCanvas, isText, type]);


    if (!isOpen) return null;

    // Helper Renderers
    // Refactored to be generic
    const renderColorPicker = (currentColor: string, onChange: (val: string) => void, allowTransparent: boolean = false) => (
        <div className="flex items-center gap-3 py-2 px-4 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {allowTransparent && (
                <button
                    onClick={() => onChange('transparent')}
                    className={cn(
                        "w-8 h-8 rounded-full border border-white/20 shadow-sm shrink-0 flex items-center justify-center overflow-hidden bg-white/10",
                        currentColor === 'transparent' || !currentColor ? "ring-2 ring-white scale-110" : ""
                    )}
                    title="Transparent"
                >
                    {/* Checkerboard pattern for transparency indication */}
                    <div className="w-full h-full opacity-50" style={{
                        backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                        backgroundSize: '8px 8px',
                        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
                    }} />
                    {currentColor === 'transparent' && <Check size={14} className="absolute text-black font-bold" />}
                </button>
            )}

            {['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'].map(color => (
                <button
                    key={color}
                    onClick={() => onChange(color)}
                    className={cn(
                        "w-8 h-8 rounded-full border border-white/20 shadow-sm shrink-0",
                        currentColor === color ? "ring-2 ring-white scale-110" : ""
                    )}
                    style={{ backgroundColor: color }}
                />
            ))}
            <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-white/20">
                <input
                    type="color"
                    className="absolute inset-0 w-[150%] h-[150%] -left-1/4 -top-1/4 p-0 border-0 cursor-pointer opacity-0"
                    value={currentColor !== 'transparent' ? (currentColor || "#ffffff") : "#ffffff"}
                    onChange={(e) => onChange(e.target.value)}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/40">
                    <Pipette size={14} className="text-white" />
                </div>
            </div>
        </div>
    );

    const renderOpacitySlider = () => {
        // @ts-ignore
        const currentOpacity = activeObject?.opacity || 1;
        return (
            <div className="w-full px-4 py-0 flex justify-center">
                <div className="w-full max-w-[90%] flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-sm rounded-full border border-white/5 shadow-sm">
                    <span className="text-[8px] font-medium text-white capitalize tracking-wide min-w-[50px] text-left shrink-0">Opacity</span>
                    <Slider
                        value={[currentOpacity]}
                        min={0}
                        max={1}
                        step={0.01}
                        onValueChange={(val) => onUpdate('opacity', val[0])}
                        className="flex-1 touch-none [&_[data-slot=slider-track]]:bg-white/20 [&_[data-slot=slider-track]]:h-0.5 [&_[data-slot=slider-range]]:bg-white [&_[data-slot=slider-thumb]]:border-white [&_[data-slot=slider-thumb]]:ring-white/30 [&_[data-slot=slider-thumb]]:h-3 [&_[data-slot=slider-thumb]]:w-3"
                    />
                    <span className="text-[8px] font-mono text-white text-right min-w-[30px] shrink-0">{Math.round(currentOpacity * 100)}%</span>
                </div>
            </div>
        );
    }


    // Tools Navigation
    const tools = [];
    if (isCanvas) {
        tools.push({ id: 'color', label: 'Background', icon: Pipette });
    } else if (isText) {
        tools.push({ id: 'color', label: 'Color', icon: Pipette });
        tools.push({ id: 'opacity', label: 'Opacity', icon: Type });
    } else if (type === 'rect' || type === 'circle' || type === 'triangle') {
        tools.push({ id: 'color', label: 'Color', icon: Pipette });
        tools.push({ id: 'opacity', label: 'Opacity', icon: Type });
    } else {
        // Image or Canvas (though canvas handled above)
        tools.push({ id: 'opacity', label: 'Opacity', icon: Type });
    }

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-black/30 backdrop-blur-sm border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] flex flex-col pb-safe rounded-t-xl"
        >
            {/* Header */}
            <div className="relative flex items-center justify-center pt-2 pb-0">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="absolute left-2 top-1.5 h-6 w-6 rounded-full bg-black/20 hover:bg-black/30 p-1 text-white"
                >
                    <X className="w-full h-full" />
                </Button>

                {/* Tools Tab */}
                <div className="flex gap-0 bg-black/30 p-0.5 rounded-full border border-white/5 shadow-sm scale-75 origin-top backdrop-blur-md justify-center">
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => setActiveTool(tool.id)}
                            className={cn(
                                "px-3 py-1 rounded-full text-[9px] font-medium capitalize tracking-wider transition-all flex items-center justify-center",
                                activeTool === tool.id
                                    ? "bg-white text-black shadow-sm"
                                    : "text-white/80 hover:text-white"
                            )}
                        >
                            {tool.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content Content Area */}
            <div className="flex flex-col gap-1 pb-4 pt-1 min-h-[80px] justify-center">
                {activeTool === 'opacity' && !isCanvas && renderOpacitySlider()}
                {activeTool === 'color' && !isCanvas && renderColorPicker(
                    // @ts-ignore
                    activeObject?.fill || '#000000',
                    (val) => onUpdate('fill', val)
                )}
                {activeTool === 'color' && isCanvas && renderColorPicker(
                    canvasBackgroundColor || '#ffffff',
                    (val) => onSetBackgroundColor && onSetBackgroundColor(val),
                    true // Allow transparent
                )}
            </div>
        </motion.div>
    );
};
