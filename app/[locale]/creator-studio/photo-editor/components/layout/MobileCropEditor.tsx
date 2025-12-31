import React from "react";
import { useTranslation } from "react-i18next";
import { X, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface MobileCropEditorProps {
    isOpen: boolean;
    onCancel: () => void;
    onApply: () => void;
    cropType: 'canvas' | 'selection';
}

export const MobileCropEditor = ({
    isOpen,
    onCancel,
    onApply,
    cropType
}: MobileCropEditorProps) => {
    const { t } = useTranslation();

    if (!isOpen) return null;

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
                    onClick={onCancel}
                    className="h-8 w-8 rounded-full bg-transparent hover:bg-muted text-muted-foreground hover:text-foreground"
                >
                    <X size={18} />
                </Button>

                <div className="px-4 py-1.5 rounded-full bg-muted border border-border/50 flex items-center justify-center">
                    <span className="text-[10px] font-medium text-foreground uppercase tracking-wider text-center leading-none">
                        {cropType === 'canvas' ? t('photo-editor:crop.canvas') : t('photo-editor:crop.selection')}
                    </span>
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

            <div className="px-6 py-8 text-center bg-background/50">
                <p className="text-xs text-muted-foreground">
                    {cropType === 'canvas' ? t('photo-editor:crop.adjust_canvas') : t('photo-editor:crop.adjust_selection')}
                </p>
                {/* Future: Add Aspect Ratio Presets here */}
            </div>
        </motion.div>
    );
};
