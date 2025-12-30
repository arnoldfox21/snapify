import React, { useRef } from "react";
import { Upload, Clapperboard, Play, Film, Scissors, Wand2, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import Image from "next/image";

interface VideoWelcomeScreenProps {
    onUpload: (file: File) => void;
}

const MarqueeRow = ({ images, duration, reverse = false }: { images: string[], duration: number, reverse?: boolean }) => {
    return (
        <motion.div
            initial={{ x: reverse ? -1000 : 0 }}
            animate={{ x: reverse ? 0 : -1000 }}
            transition={{
                duration: duration,
                repeat: Infinity,
                ease: "linear",
            }}
            className="flex gap-6 min-w-max"
        >
            {/* Double the images for seamless loop */}
            {[...images, ...images].map((src, idx) => (
                <div key={idx} className="relative w-64 md:w-80 aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border-y-[12px] border-black group">
                    {/* Sprocket Holes Simulation */}
                    <div className="absolute top-[-8px] left-0 right-0 h-[4px] bg-repeat-x flex justify-between px-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="w-3 h-2 bg-white/20 rounded-sm" />
                        ))}
                    </div>
                    <div className="absolute bottom-[-8px] left-0 right-0 h-[4px] bg-repeat-x flex justify-between px-2">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="w-3 h-2 bg-white/20 rounded-sm" />
                        ))}
                    </div>

                    <div className="relative w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                        <Image
                            src={src}
                            alt="Gallery"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 33vw, 20vw"
                        />
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

// Reusing same images for now, can be swapped for video thumbnails later
const ROW_1 = [
    "/images/slider/professional-photo-editing-ui.webp",
    "/images/slider/creative-studio-dashboard.webp",
    "/images/slider/online-image-manipulation.webp",
    "/images/slider/graphic-design-workspace.webp",
];

const ROW_2 = [
    "/images/slider/digital-art-creation.webp",
    "/images/slider/advanced-editor-tools.webp",
    "/images/slider/visual-content-creator.webp",
    "/images/slider/professional-photo-editing-ui.webp",
];

const ROW_3 = [
    "/images/slider/creative-studio-dashboard.webp",
    "/images/slider/online-image-manipulation.webp",
    "/images/slider/graphic-design-workspace.webp",
    "/images/slider/digital-art-creation.webp",
];


export const VideoWelcomeScreen = ({ onUpload }: VideoWelcomeScreenProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { t } = useTranslation();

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
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950 text-foreground overflow-hidden">

            {/* --- ANIMATED BACKGROUND FILM STRIPS --- */}
            <div className="absolute inset-0 flex flex-col justify-between py-10 pointer-events-none opacity-40">
                <div className="transform -rotate-2 scale-110">
                    <MarqueeRow images={ROW_1} duration={60} />
                </div>
                <div className="transform rotate-1 scale-110 my-auto">
                    <MarqueeRow images={ROW_2} duration={50} reverse />
                </div>
                <div className="transform -rotate-1 scale-110">
                    <MarqueeRow images={ROW_3} duration={65} />
                </div>
            </div>

            {/* --- CINEMATIC VIGNETTE & GRADIENT --- */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/50 to-black/90 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent pointer-events-none" />

            {/* --- MAIN CONTENT --- */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-2xl w-full p-6 text-center space-y-10"
            >
                {/* Hero Icon */}
                <motion.div variants={itemVariants} className="mx-auto w-28 h-28 bg-gradient-to-br from-red-600 to-orange-600 rounded-full shadow-[0_0_50px_rgba(220,38,38,0.4)] flex items-center justify-center border-4 border-white/10 backdrop-blur-xl">
                    <MonitorPlay size={56} className="text-white fill-white/10" />
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-4">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white drop-shadow-2xl">
                        VIDEO <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">EDITOR</span>
                    </h1>
                    <p className="text-zinc-400 text-xl font-light max-w-lg mx-auto leading-relaxed">
                        {t('common:tool_details.video_editor.description', 'Create stunning videos with our powerful browser-based editor.')}
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div variants={itemVariants} className="flex flex-col items-center gap-6 w-full pt-6">
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="video/mp4,video/webm"
                        onChange={handleFileChange}
                    />

                    <div className="flex flex-col items-center gap-4">
                        <div className="px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                            <span className="text-yellow-500 text-xs font-bold uppercase tracking-widest">
                                Under Construction
                            </span>
                        </div>
                        <Button
                            size="lg"
                            disabled
                            className="group relative h-16 px-10 text-lg font-bold rounded-full overflow-hidden bg-zinc-800 text-zinc-500 cursor-not-allowed border border-white/5"
                        >
                            <span className="relative flex items-center gap-3">
                                <Upload className="w-6 h-6" />
                                Start Creating
                            </span>
                        </Button>
                    </div>

                    <p className="text-xs text-zinc-600 uppercase tracking-widest font-medium">
                        Supports MP4, WebM • No Watermark
                    </p>
                </motion.div>

                {/* Features Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-3 gap-8 pt-10 border-t border-white/5 max-w-lg mx-auto">
                    <div className="flex flex-col items-center gap-3 text-zinc-500 hover:text-red-400 transition-colors cursor-default group">
                        <Scissors size={24} className="group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Timeline</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-zinc-500 hover:text-orange-400 transition-colors cursor-default group">
                        <Wand2 size={24} className="group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Effects</span>
                    </div>
                    <div className="flex flex-col items-center gap-3 text-zinc-500 hover:text-red-400 transition-colors cursor-default group">
                        <Film size={24} className="group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Export</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};
