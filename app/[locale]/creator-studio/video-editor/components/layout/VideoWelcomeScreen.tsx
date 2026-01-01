import React, { useRef, useState } from "react";
import { Upload, Clapperboard, Play, Film, Scissors, Wand2, MonitorPlay, Sparkles, Zap, Palette, Music, Type as TypeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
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
            {[...images, ...images].map((src, idx) => (
                <div key={idx} className="relative w-64 md:w-80 aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border-y-[12px] border-black group">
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

const features = [
    {
        icon: Scissors,
        title: "Trim & Cut",
        description: "Precision editing frame by frame",
        color: "from-red-500 to-orange-500"
    },
    {
        icon: TypeIcon,
        title: "Text & Titles",
        description: "Animated text with custom styles",
        color: "from-blue-500 to-cyan-500"
    },
    {
        icon: Music,
        title: "Audio Mixer",
        description: "Add music and sound effects",
        color: "from-purple-500 to-pink-500"
    },
    {
        icon: Palette,
        title: "Filters & Effects",
        description: "Cinematic color grading",
        color: "from-amber-500 to-yellow-500"
    },
    {
        icon: Sparkles,
        title: "Stickers & Overlays",
        description: "Creative elements library",
        color: "from-emerald-500 to-teal-500"
    },
    {
        icon: Zap,
        title: "Speed Control",
        description: "Slow-mo and time-lapse",
        color: "from-violet-500 to-indigo-500"
    },
];

export const VideoWelcomeScreen = ({ onUpload }: VideoWelcomeScreenProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { t } = useTranslation();
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('video/')) {
                onUpload(file);
            }
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 200
            }
        }
    } as const;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950 text-foreground overflow-hidden">
            {/* Animated Background Film Strips */}
            <div className="absolute inset-0 flex flex-col justify-between py-10 pointer-events-none opacity-30">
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

            {/* Cinematic Vignette & Gradient */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/60 to-black/95 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-transparent pointer-events-none" />

            {/* Animated Background Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[128px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/20 rounded-full blur-[128px] pointer-events-none animate-pulse delay-1000" />

            {/* Main Content */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-5xl w-full p-4 md:p-6"
            >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left Column - Hero */}
                    <motion.div variants={itemVariants} className="text-center lg:text-left space-y-6 md:space-y-8">
                        {/* Hero Icon */}
                        <motion.div
                            animate={{
                                rotate: [0, 5, -5, 0],
                                scale: [1, 1.05, 1]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="mx-auto lg:mx-0 w-32 h-32 bg-gradient-to-br from-red-600 via-orange-500 to-red-600 rounded-3xl shadow-[0_0_80px_rgba(220,38,38,0.5)] flex items-center justify-center border border-white/20 backdrop-blur-xl relative overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <MonitorPlay size={64} className="text-white fill-white/10 drop-shadow-2xl" />
                        </motion.div>

                        <div className="space-y-5">
                            <motion.h1
                                variants={itemVariants}
                                className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white leading-none"
                            >
                                VIDEO<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-gradient bg-[length:200%_auto]">
                                    EDITOR
                                </span>
                            </motion.h1>

                            <motion.p variants={itemVariants} className="text-zinc-400 text-lg md:text-xl font-light max-w-md mx-auto lg:mx-0 leading-relaxed">
                                {t('common:tool_details.video_editor.description', 'Create stunning videos with powerful professional editing tools.')}
                            </motion.p>
                        </div>

                        {/* Upload Area */}
                        <motion.div variants={itemVariants} className="space-y-4">
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="video/mp4,video/webm,video/mov,video/avi"
                                onChange={handleFileChange}
                            />

                            <motion.div
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                                className={`
                                    relative group cursor-pointer
                                    border-2 border-dashed rounded-2xl p-6 md:p-8 lg:p-10
                                    transition-all duration-300
                                    ${isDragging
                                        ? 'border-red-500 bg-red-500/10 scale-[1.02]'
                                        : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                                    }
                                `}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <AnimatePresence mode="wait">
                                    {isDragging ? (
                                        <motion.div
                                            key="drop"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            className="flex flex-col items-center gap-4"
                                        >
                                            <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
                                                <Upload className="w-10 h-10 text-red-500 animate-bounce" />
                                            </div>
                                            <span className="text-xl font-bold text-white">Drop your video here</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="default"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            className="flex flex-col items-center gap-4"
                                        >
                                            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <Upload className="w-10 h-10 text-red-500" />
                                            </div>
                                            <div className="text-center">
                                                <p className="text-white font-semibold text-lg mb-1">
                                                    Click or drag to upload
                                                </p>
                                                <p className="text-zinc-500 text-sm">
                                                    MP4, WebM, MOV • Up to 500MB
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="flex items-center justify-center lg:justify-start gap-6 text-xs text-zinc-600 uppercase tracking-widest font-medium"
                            >
                                <span className="flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-red-500" />
                                    No Watermark
                                </span>
                                <span className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-orange-500" />
                                    Fast Processing
                                </span>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column - Features */}
                    <motion.div
                        variants={itemVariants}
                        className="hidden lg:grid grid-cols-2 gap-4"
                    >
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.05 }}
                                className="group relative p-5 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/10"
                            >
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
                                <feature.icon className={`w-8 h-8 mb-3 text-transparent bg-clip-text bg-gradient-to-br ${feature.color}`} />
                                <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                                <p className="text-zinc-500 text-sm">{feature.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Mobile Features Scroll */}
                <motion.div
                    variants={itemVariants}
                    className="lg:hidden mt-12 overflow-x-auto pb-4 -mx-6 px-6"
                >
                    <div className="flex gap-4 min-w-max">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className="flex-shrink-0 w-48 p-4 rounded-2xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10"
                            >
                                <feature.icon className={`w-8 h-8 mb-3 text-transparent bg-clip-text bg-gradient-to-br ${feature.color}`} />
                                <h3 className="text-white font-bold mb-1">{feature.title}</h3>
                                <p className="text-zinc-500 text-xs">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};
