import React from "react";
import { useTranslation } from "react-i18next";
import {
    X,
    Trash2,
    Eye,
    EyeOff,
    ChevronUp,
    ChevronDown,
    Image as ImageIcon,
    Type,
    Box,
    Smile
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
// @ts-ignore
import type { FabricObject } from "fabric";

interface MobileLayerEditorProps {
    isOpen: boolean;
    onClose: () => void;
    layers: FabricObject[];
    activeObject: FabricObject | null;
    onMoveUp: () => void;
    onMoveDown: () => void;
    onDelete: () => void;
}

export const MobileLayerEditor = ({
    isOpen,
    onClose,
    layers,
    activeObject,
    onMoveUp,
    onMoveDown,
    onDelete,
}: MobileLayerEditorProps) => {
    const { t } = useTranslation();

    if (!isOpen) return null;

    // Helper to get icon
    const getLayerIcon = (type: string) => {
        switch (type) {
            case 'i-text':
            case 'text': return Type;
            case 'image': return ImageIcon;
            case 'rect':
            case 'circle': return Box;
            case 'group': return Smile; // Assuming stickers are groups often
            default: return Box;
        }
    };

    // Helper to get name
    const getLayerName = (obj: any, index: number) => {
        if (obj.text) return obj.text.substring(0, 15) + (obj.text.length > 15 ? "..." : "");
        return `${obj.type} ${index + 1}`;
    };

    // Reversed layers for display (Top layer first)
    // Note: Fabric layers are 0=bottom. UI usually shows Top first.
    // We'll map them reversed.
    const displayLayers = [...layers].reverse();

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-black/30 backdrop-blur-sm border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] flex flex-col pb-safe max-h-[60vh] rounded-t-xl"
        >
            {/* Header */}
            <div className="relative flex items-center justify-center pt-2 pb-2 shrink-0">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="absolute left-2 top-1.5 h-6 w-6 rounded-full bg-black/20 hover:bg-black/30 p-1 text-white"
                >
                    <X className="w-full h-full" />
                </Button>

                <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/5 shadow-sm flex items-center justify-center min-w-[100px]">
                    <span className="text-[9px] font-medium text-white uppercase tracking-wider text-center w-full leading-none">
                        {t('photo-editor:mobile.layers')}
                    </span>
                </div>
            </div>

            {/* Layers List */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {displayLayers.length === 0 ? (
                    <div className="text-center text-white/50 text-[10px] py-8">No layers</div>
                ) : (
                    displayLayers.map((layer, i) => {
                        const Icon = getLayerIcon(layer.type as string);
                        // Original index needs to be calculated because we reversed
                        const originalIndex = layers.length - 1 - i;
                        const isActive = activeObject === layer;

                        return (
                            <div
                                key={originalIndex}
                                className={cn(
                                    "flex items-center gap-3 p-2 rounded-xl transition-all border",
                                    isActive
                                        ? "bg-primary/20 border-primary/30 backdrop-blur-md shadow-sm"
                                        : "bg-black/20 border-white/5 hover:bg-black/30"
                                )}
                            >
                                <div className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                                    isActive ? "bg-primary/20 text-white" : "bg-black/20 text-white/70"
                                )}>
                                    <Icon size={14} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className={cn(
                                        "text-[10px] font-medium truncate capitalize",
                                        isActive ? "text-white" : "text-white/80"
                                    )}>
                                        {getLayerName(layer, originalIndex)}
                                    </p>
                                </div>

                                {/* Actions - Only Show for Active Layer to reduce clutter? Or show all? */}
                                {/* Let's show simple actions for all or just selection indication */}
                                {isActive && (
                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={onMoveUp}
                                            disabled={originalIndex === layers.length - 1}
                                            className="h-6 w-6 rounded-full hover:bg-white/10 text-white disabled:opacity-30 disabled:hover:bg-transparent"
                                        >
                                            <ChevronUp size={14} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={onMoveDown}
                                            disabled={originalIndex === 0}
                                            className="h-6 w-6 rounded-full hover:bg-white/10 text-white disabled:opacity-30 disabled:hover:bg-transparent"
                                        >
                                            <ChevronDown size={14} />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={onDelete} className="h-6 w-6 rounded-full hover:bg-red-500/20 text-red-400">
                                            <Trash2 size={14} />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>

            <div className="p-2" />
        </motion.div>
    );
};
