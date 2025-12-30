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
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-black/30 backdrop-blur-sm border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] flex flex-col pb-safe rounded-t-xl"
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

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

                {/* Title Pill */}
                <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/5 shadow-sm flex items-center justify-center min-w-[100px]">
                    <span className="text-[9px] font-medium text-white uppercase tracking-wider text-center w-full leading-none">
                        {t('photo-editor:mobile.add_elements')}
                    </span>
                </div>
            </div>

            {/* Horizontal List */}
            <div className="flex items-center gap-4 px-4 py-6 w-full overflow-x-auto justify-center [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {actions.map((action) => (
                    <button
                        key={action.id}
                        onClick={action.onClick}
                        className="flex flex-col items-center gap-1 group min-w-[50px]"
                    >
                        <div className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 bg-black/30 text-white transition-all active:scale-95 active:bg-primary/20 hover:bg-black/40">
                            <action.icon size={16} strokeWidth={1.5} />
                        </div>
                        {/* Text Pill */}
                        <div className="w-full px-1 py-0.5 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center">
                            <span className="text-[7px] font-medium tracking-wide capitalize text-white/90 w-full text-center leading-none">
                                {action.label}
                            </span>
                        </div>
                    </button>
                ))}
            </div>
        </motion.div>
    );
};
