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
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-background/50 border-t border-border/50 shadow-2xl flex flex-col pb-safe max-h-[60vh] rounded-t-2xl overflow-hidden"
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

                <div className="px-4 py-1.5 rounded-full bg-muted border border-border/50 flex items-center justify-center">
                    <span className="text-[10px] font-medium text-foreground uppercase tracking-wider text-center leading-none">
                        {t('photo-editor:mobile.layers')}
                    </span>
                </div>

                <div className="w-8" />
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] bg-background/50">
                {displayLayers.length === 0 ? (
                    <div className="text-center text-muted-foreground text-xs py-12">No layers</div>
                ) : (
                    displayLayers.map((layer, i) => {
                        const Icon = getLayerIcon(layer.type as string);
                        const originalIndex = layers.length - 1 - i;
                        const isActive = activeObject === layer;

                        return (
                            <div
                                key={originalIndex}
                                className={cn(
                                    "flex items-center gap-3 p-3 rounded-2xl transition-all border",
                                    isActive
                                        ? "bg-primary/10 border-primary/20 shadow-sm"
                                        : "bg-muted/20 border-border/50 hover:bg-muted/40"
                                )}
                            >
                                <div className={cn(
                                    "w-9 h-9 rounded-full flex items-center justify-center shrink-0",
                                    isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                )}>
                                    <Icon size={16} strokeWidth={2} />
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className={cn(
                                        "text-[11px] font-medium truncate capitalize",
                                        isActive ? "text-foreground" : "text-muted-foreground"
                                    )}>
                                        {getLayerName(layer, originalIndex)}
                                    </p>
                                </div>

                                {isActive && (
                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={onMoveUp}
                                            disabled={originalIndex === layers.length - 1}
                                            className="h-7 w-7 rounded-full hover:bg-muted text-foreground disabled:opacity-30 disabled:hover:bg-transparent"
                                        >
                                            <ChevronUp size={16} />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={onMoveDown}
                                            disabled={originalIndex === 0}
                                            className="h-7 w-7 rounded-full hover:bg-muted text-foreground disabled:opacity-30 disabled:hover:bg-transparent"
                                        >
                                            <ChevronDown size={16} />
                                        </Button>
                                        <Button variant="ghost" size="icon" onClick={onDelete} className="h-7 w-7 rounded-full hover:bg-destructive/20 text-destructive">
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>

            <div className="p-2 bg-background/50" />
        </motion.div>
    );
};
