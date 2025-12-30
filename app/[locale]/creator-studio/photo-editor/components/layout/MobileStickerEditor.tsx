import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { X, Sticker } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const STICKERS = [
    '/images/stickers/cat_01.png',
    '/images/stickers/cat_02_angry.png',
    '/images/stickers/cat_03_stretch.png',
    '/images/stickers/cat_04_ball.png',
    '/images/stickers/cat_05_dizzy.png',
    '/images/stickers/cat_06_love.png',
    '/images/stickers/cat_07_writing.png',
    '/images/stickers/cat_08_hearteyes.png',
];

interface MobileStickerEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onAddSticker: (url: string) => void;
}

export const MobileStickerEditor = ({
    isOpen,
    onClose,
    onAddSticker
}: MobileStickerEditorProps) => {
    const { t } = useTranslation();

    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 450 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-black/30 backdrop-blur-sm border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.2)] flex flex-col pb-safe max-h-[50vh] rounded-t-xl"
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

                {/* Title Pill */}
                <div className="px-3 py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/5 shadow-sm flex items-center justify-center min-w-[100px]">
                    <span className="text-[9px] font-medium text-white uppercase tracking-wider text-center w-full leading-none">
                        {t('photo-editor:mobile.sticker') || "STICKERS"}
                    </span>
                </div>
            </div>

            {/* Sticker Grid */}
            <div className="flex-1 overflow-y-auto px-4 py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                <div className="grid grid-cols-4 gap-3 pb-6">
                    {STICKERS.map((url, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                onAddSticker(url);
                                // Optional: Close on add? Standard behavior usually keeps it open for multiple additions or user explicitly closes.
                                // But mobile usually closes to show result. Let's keep it open or close based on preference?
                                // "Add Sticker" usually implies one action. Let's close it.
                                onClose();
                            }}
                            className="aspect-square rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all active:scale-95 relative group"
                        >
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
                            <div className="relative w-3/4 h-3/4">
                                <Image
                                    src={url}
                                    alt={`Sticker ${i}`}
                                    fill
                                    sizes="(max-width: 768px) 25vw, 10vw"
                                    className="object-contain"
                                />
                            </div>
                        </button>
                    ))}
                </div>
                {STICKERS.length === 0 && (
                    <p className="text-[10px] text-white/50 text-center py-8">No stickers available.</p>
                )}
            </div>
        </motion.div>
    );
};
