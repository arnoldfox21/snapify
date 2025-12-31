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
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-background/50 border-t border-border/50 shadow-2xl flex flex-col pb-safe max-h-[50vh] rounded-t-2xl overflow-hidden"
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
                        {t('photo-editor:mobile.sticker') || "STICKERS"}
                    </span>
                </div>

                <div className="w-8" />
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] bg-background/50">
                <div className="grid grid-cols-4 gap-4 pb-6">
                    {STICKERS.map((url, i) => (
                        <button
                            key={i}
                            onClick={() => {
                                onAddSticker(url);
                                onClose();
                            }}
                            className="aspect-square rounded-2xl border border-border/50 bg-muted/20 hover:bg-muted/50 flex items-center justify-center transition-all active:scale-95 relative group overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative w-4/5 h-4/5">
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
                    <p className="text-[10px] text-muted-foreground text-center py-8">No stickers available.</p>
                )}
            </div>
        </motion.div>
    );
};
