import React, { useRef, useEffect, useState } from "react";
import { Upload, Image as ImageIcon, Wand2, Sticker, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useAnimation } from "framer-motion";
import { useTranslation } from "react-i18next";

import Image from "next/image";

interface WelcomeScreenProps {
    onUpload: (file: File) => void;
    onStartEmpty: () => void;
}

const MarqueeColumn = ({ images, duration, reverse = false }: { images: string[], duration: number, reverse?: boolean }) => {
    return (
        <motion.div
            initial={{ y: reverse ? -1000 : 0 }}
            animate={{ y: reverse ? 0 : -1000 }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
            }}
            className="flex flex-col gap-4 w-full"
        >
            {/* Double the images for seamless loop */}
            {[...images, ...images].map((src, idx) => (
                <div key={idx} className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all duration-500">
                    <Image
                        src={src}
                        alt="Gallery"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 33vw, 20vw"
                    />
                </div>
            ))}
        </motion.div>
    );
};

// Local assets from public/images/slider
const COLUMN_1 = [
    "/images/slider/professional-photo-editing-ui.webp",
    "/images/slider/creative-studio-dashboard.webp",
    "/images/slider/online-image-manipulation.webp",
    "/images/slider/graphic-design-workspace.webp",
];

const COLUMN_2 = [
    "/images/slider/digital-art-creation.webp",
    "/images/slider/advanced-editor-tools.webp",
    "/images/slider/visual-content-creator.webp",
    "/images/slider/professional-photo-editing-ui.webp", // Repeat
];

const COLUMN_3 = [
    "/images/slider/creative-studio-dashboard.webp",
    "/images/slider/online-image-manipulation.webp",
    "/images/slider/graphic-design-workspace.webp",
    "/images/slider/digital-art-creation.webp",
];


export const WelcomeScreen = ({ onUpload, onStartEmpty }: WelcomeScreenProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { t } = useTranslation("photo-editor");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background text-foreground overflow-hidden">

            {/* --- ANIMATED BACKGROUND SLIDER --- */}
            <div className="absolute inset-0 flex gap-4 md:gap-6 p-4 md:p-0 justify-center items-center pointer-events-none transform scale-110 rotate-[-5deg]">
                <div className="w-1/3 md:w-64 h-[150vh] flex flex-col gap-4">
                    <MarqueeColumn images={COLUMN_1} duration={45} />
                </div>
                <div className="w-1/3 md:w-64 h-[150vh] flex flex-col gap-4 pt-20">
                    <MarqueeColumn images={COLUMN_2} duration={55} reverse />
                </div>
                <div className="w-1/3 md:w-64 h-[150vh] flex flex-col gap-4">
                    <MarqueeColumn images={COLUMN_3} duration={50} />
                </div>
            </div>

            {/* --- GRADIENT OVERLAY FOR READABILITY --- */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/20 to-background/60 backdrop-blur-[1px]" />

            {/* --- MAIN CONTENT --- */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-md w-full p-6 text-center space-y-8"
            >
                {/* Hero Icon */}
                <motion.div variants={itemVariants} className="mx-auto w-24 h-24 bg-gradient-to-tr from-primary to-primary/60 rounded-3xl shadow-2xl flex items-center justify-center transform rotate-3 hover:rotate-6 transition-transform duration-500 ring-4 ring-background">
                    <Wand2 size={48} className="text-primary-foreground" />
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-2">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60 drop-shadow-sm">
                        {t('welcome.title')}
                    </h1>
                    <p className="text-muted-foreground text-lg font-medium">
                        {t('welcome.subtitle')}
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div variants={itemVariants} className="flex flex-col gap-4 w-full pt-4">
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileChange}
                    />

                    <Button
                        size="lg"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full h-14 text-base font-bold rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98] ring-offset-2 ring-primary"
                    >
                        <Upload className="mr-2 h-5 w-5" />
                        {t('welcome.open_photo')}
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        onClick={onStartEmpty}
                        className="w-full h-14 text-base font-semibold rounded-2xl bg-card/40 hover:bg-card/60 backdrop-blur-md border border-white/10 shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <Plus className="mr-2 h-5 w-5" />
                        {t('welcome.start_blank')}
                    </Button>
                </motion.div>

                {/* Features Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-8 border-t border-border/20">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default group">
                        <div className="p-3 rounded-2xl bg-secondary/50 group-hover:bg-primary/10 transition-colors ring-1 ring-border/50">
                            <ImageIcon size={20} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider">{t('welcome.filters')}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default group">
                        <div className="p-3 rounded-2xl bg-secondary/50 group-hover:bg-primary/10 transition-colors ring-1 ring-border/50">
                            <Sticker size={20} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider">{t('welcome.stickers')}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default group">
                        <div className="p-3 rounded-2xl bg-secondary/50 group-hover:bg-primary/10 transition-colors ring-1 ring-border/50">
                            <Plus size={20} className="group-hover:scale-110 transition-transform" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider">{t('welcome.shapes')}</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};
