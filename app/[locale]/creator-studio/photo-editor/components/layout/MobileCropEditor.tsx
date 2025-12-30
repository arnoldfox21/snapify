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
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-black/30 backdrop-blur-sm border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] flex flex-col pb-safe rounded-t-xl"
        >
            {/* Header */}
            <div className="relative flex items-center justify-center pt-2 pb-2">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onCancel}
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

                {/* Title Pill */}
                <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/5 shadow-sm flex items-center justify-center min-w-[100px]">
                    <span className="text-[9px] font-medium text-white uppercase tracking-wider text-center w-full leading-none">
                        {cropType === 'canvas' ? t('photo-editor:crop.canvas') : t('photo-editor:crop.selection')}
                    </span>
                </div>
            </div>

            {/* Optional Hint Text or Spacer */}
            <div className="px-4 pb-2 pt-1 text-center">
                <p className="text-[10px] text-white/50">
                    {cropType === 'canvas' ? t('photo-editor:crop.adjust_canvas') : t('photo-editor:crop.adjust_selection')}
                </p>
            </div>
        </motion.div>
    );
};
