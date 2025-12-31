import React, { useRef } from "react";
import { useTranslation } from "react-i18next";
import {
    Image as ImageIcon,
    Type,
    Square,
    Circle as CircleIcon,
    Smile,
    Crop,
    X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MobileAddEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onAddImage: (file: File) => void;
    onAddText: () => void;
    onAddRectangle: () => void;
    onAddCircle: () => void;
    onCrop: () => void;
    onToggleStickers: () => void;
}

export const MobileAddEditor = ({
    isOpen,
    onClose,
    onAddImage,
    onAddText,
    onAddRectangle,
    onAddCircle,
    onCrop,
    onToggleStickers,
}: MobileAddEditorProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { t } = useTranslation();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onAddImage(e.target.files[0]);
            onClose();
        }
    };

    const actions = [
        { id: 'image', label: t('photo-editor:toolbar.image'), icon: ImageIcon, onClick: () => fileInputRef.current?.click() },
        { id: 'text', label: t('photo-editor:toolbar.text'), icon: Type, onClick: () => { onAddText(); onClose(); } },
        { id: 'sticker', label: t('photo-editor:mobile.sticker'), icon: Smile, onClick: onToggleStickers },
        { id: 'rect', label: t('photo-editor:toolbar.rectangle'), icon: Square, onClick: () => { onAddRectangle(); onClose(); } },
        { id: 'circle', label: t('photo-editor:toolbar.circle'), icon: CircleIcon, onClick: () => { onAddCircle(); onClose(); } },
        { id: 'crop', label: t('photo-editor:toolbar.crop'), icon: Crop, onClick: () => { onCrop(); onClose(); } },
    ];

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-background/50 border-t border-border/50 shadow-2xl flex flex-col pb-safe rounded-t-2xl overflow-hidden"
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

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
                        {t('photo-editor:mobile.add_elements')}
                    </span>
                </div>

                <div className="w-8" />
            </div>

            <div className="grid grid-cols-6 gap-2 px-6 py-6 w-full justify-items-center bg-background/50">
                {actions.map((action) => (
                    <button
                        key={action.id}
                        onClick={action.onClick}
                        className="flex flex-col items-center gap-2 group w-full"
                    >
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-border/50 bg-muted/30 text-foreground transition-all active:scale-95 active:bg-muted hover:bg-muted hover:border-border">
                            <action.icon size={20} strokeWidth={1.5} />
                        </div>
                        <span className="text-[9px] font-medium tracking-wide capitalize text-muted-foreground group-hover:text-foreground w-full text-center leading-none">
                            {action.label}
                        </span>
                    </button>
                ))}
            </div>
        </motion.div>
    );
};
