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
        <div className="flex items-center gap-3 py-4 px-6 w-full overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {allowTransparent && (
                <button
                    onClick={() => onChange('transparent')}
                    className={cn(
                        "w-10 h-10 rounded-full border border-border shadow-sm shrink-0 flex items-center justify-center overflow-hidden bg-muted",
                        currentColor === 'transparent' || !currentColor ? "ring-2 ring-primary scale-110" : ""
                    )}
                    title="Transparent"
                >
                    <div className="w-full h-full opacity-50" style={{
                        backgroundImage: 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)',
                        backgroundSize: '8px 8px',
                        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
                    }} />
                    {currentColor === 'transparent' && <Check size={16} className="absolute text-foreground font-bold drop-shadow-md" />}
                </button>
            )}

            {['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'].map(color => (
                <button
                    key={color}
                    onClick={() => onChange(color)}
                    className={cn(
                        "w-10 h-10 rounded-full border border-border shadow-sm shrink-0",
                        currentColor === color ? "ring-2 ring-primary scale-110" : ""
                    )}
                    style={{ backgroundColor: color }}
                />
            ))}
            <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border border-border">
                <input
                    type="color"
                    className="absolute inset-0 w-[150%] h-[150%] -left-1/4 -top-1/4 p-0 border-0 cursor-pointer opacity-0"
                    value={currentColor !== 'transparent' ? (currentColor || "#ffffff") : "#ffffff"}
                    onChange={(e) => onChange(e.target.value)}
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-black/20">
                    <Pipette size={16} className="text-white" />
                </div>
            </div>
        </div>
    );

    const renderOpacitySlider = () => {
        // @ts-ignore
        const currentOpacity = activeObject?.opacity || 1;
        return (
            <div className="w-full px-6 py-2 flex justify-center">
                <div className="w-full flex items-center gap-4">
                    <span className="text-[10px] font-medium text-muted-foreground capitalize tracking-wide min-w-[50px] text-left shrink-0">Opacity</span>
                    <Slider
                        value={[currentOpacity]}
                        min={0}
                        max={1}
                        step={0.01}
                        onValueChange={(val) => onUpdate('opacity', val[0])}
                        className="flex-1 touch-none"
                    />
                    <span className="text-[10px] font-mono text-muted-foreground text-right min-w-[30px] shrink-0">{Math.round(currentOpacity * 100)}%</span>
                </div>
            </div>
        );
    }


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
        tools.push({ id: 'opacity', label: 'Opacity', icon: Type });
    }

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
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
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => setActiveTool(tool.id)}
                            className={cn(
                                "px-4 py-1.5 rounded-full text-[10px] font-medium transition-all flex items-center gap-1.5",
                                activeTool === tool.id
                                    ? "bg-background text-foreground shadow-sm"
                                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                            )}
                        >
                            <tool.icon size={12} strokeWidth={2} />
                            {tool.label}
                        </button>
                    ))}
                </div>

                <div className="w-8" />
            </div>

            <div className="flex flex-col gap-2 pb-6 pt-4 min-h-[100px] justify-center bg-background/50">
                {activeTool === 'opacity' && !isCanvas && renderOpacitySlider()}
                {activeTool === 'color' && !isCanvas && renderColorPicker(
                    // @ts-ignore
                    activeObject?.fill || '#000000',
                    (val) => onUpdate('fill', val)
                )}
                {activeTool === 'color' && isCanvas && renderColorPicker(
                    canvasBackgroundColor || '#ffffff',
                    (val) => onSetBackgroundColor && onSetBackgroundColor(val),
                    true
                )}
            </div>
        </motion.div>
    );
};
