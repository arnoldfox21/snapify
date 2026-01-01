import React, { useState } from "react";
import {
    Upload,
    Play,
    Pause,
    Volume2,
    VolumeX,
    Scissors,
    Type as TypeIcon,
    Square,
    Sparkles,
    Palette,
    Music,
    Image,
    Sliders,
    Layers,
    Wand2,
    Gauge,
    RotateCcw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface VideoToolbarProps {
    onUpload: (file: File) => void;
    isPlaying: boolean;
    onTogglePlay: () => void;
    isMuted: boolean;
    onToggleMute: () => void;
    volume?: number;
    onVolumeChange?: (volume: number) => void;
    playbackSpeed?: number;
    onPlaybackSpeedChange?: (speed: number) => void;
    onToolSelect?: (tool: string) => void;
    selectedTool?: string;
}

type ToolCategory = {
    id: string;
    icon: any;
    label: string;
    tools: Tool[];
};

type Tool = {
    id: string;
    icon: any;
    label: string;
    description?: string;
    badge?: string;
};

const toolCategories: ToolCategory[] = [
    {
        id: 'media',
        icon: Upload,
        label: 'Media',
        tools: [
            { id: 'upload', icon: Upload, label: 'Upload Video' },
            { id: 'media', icon: Image, label: 'Media Library' },
        ]
    },
    {
        id: 'edit',
        icon: Scissors,
        label: 'Edit',
        tools: [
            { id: 'trim', icon: Scissors, label: 'Trim & Cut', badge: 'New' },
            { id: 'speed', icon: Gauge, label: 'Speed Control' },
            { id: 'split', icon: Layers, label: 'Split' },
        ]
    },
    {
        id: 'add',
        icon: Sparkles,
        label: 'Add',
        tools: [
            { id: 'text', icon: TypeIcon, label: 'Add Text' },
            { id: 'stickers', icon: Square, label: 'Stickers' },
            { id: 'music', icon: Music, label: 'Add Music' },
        ]
    },
    {
        id: 'effects',
        icon: Palette,
        label: 'Effects',
        tools: [
            { id: 'filters', icon: Palette, label: 'Filters' },
            { id: 'adjustments', icon: Sliders, label: 'Adjustments' },
            { id: 'effects', icon: Wand2, label: 'Effects' },
        ]
    },
];

export const VideoToolbar = ({
    onUpload,
    isPlaying,
    onTogglePlay,
    isMuted,
    onToggleMute,
    volume = 1,
    onVolumeChange,
    playbackSpeed = 1,
    onPlaybackSpeedChange,
    onToolSelect,
    selectedTool = 'playback'
}: VideoToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const { t } = useTranslation();
    const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
    const [showVolumeControl, setShowVolumeControl] = useState(false);
    const [showSpeedControl, setShowSpeedControl] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const handleToolClick = (toolId: string) => {
        if (toolId === 'upload') {
            fileInputRef.current?.click();
        } else if (toolId === 'play_pause') {
            onTogglePlay();
        } else if (toolId === 'mute') {
            onToggleMute();
        } else {
            onToolSelect?.(toolId);
            setExpandedCategory(null);
        }
    };

    const toggleCategory = (categoryId: string) => {
        setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
    };

    const speedOptions = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];

    return (
        <div className="flex flex-col h-full bg-card/95 backdrop-blur-xl border-r border-border">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="video/mp4,video/webm,video/mov,video/avi"
                onChange={handleFileChange}
            />

            {/* Header - Logo */}
            <div className="p-3 border-b border-border">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                    <video className="w-6 h-6 text-primary-foreground" />
                </div>
            </div>

            {/* Main Tools */}
            <div className="flex-1 overflow-y-auto py-3 space-y-1">
                {/* Playback Control */}
                <div className="px-2 mb-2">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleToolClick('play_pause')}
                        className={cn(
                            "w-full h-12 rounded-xl transition-all flex items-center justify-center gap-2",
                            selectedTool === 'playback' || selectedTool === 'play_pause'
                                ? 'bg-primary/20 text-primary border border-primary/30'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                        )}
                    >
                        {isPlaying ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
                    </motion.button>
                </div>

                <div className="w-full h-px bg-border mx-2 my-2" />

                {/* Tool Categories */}
                {toolCategories.map((category) => (
                    <div key={category.id} className="px-2">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleCategory(category.id)}
                            className={cn(
                                "w-full h-11 rounded-xl transition-all flex items-center gap-2 px-2",
                                expandedCategory === category.id
                                    ? 'bg-accent text-foreground'
                                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                            )}
                        >
                            <category.icon size={18} />
                            <span className="text-sm font-medium flex-1 text-left">{category.label}</span>
                            <motion.div
                                animate={{ rotate: expandedCategory === category.id ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                                    <path d="M6 8L2 4h8L6 8z" />
                                </svg>
                            </motion.div>
                        </motion.button>

                        <AnimatePresence>
                            {expandedCategory === category.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                >
                                    <div className="py-2 space-y-1">
                                        {category.tools.map((tool) => (
                                            <motion.button
                                                key={tool.id}
                                                whileHover={{ scale: 1.02, x: 2 }}
                                                whileTap={{ scale: 0.98 }}
                                                onClick={() => handleToolClick(tool.id)}
                                                className={cn(
                                                    "w-full h-9 rounded-lg transition-all flex items-center gap-2 px-3 relative",
                                                    selectedTool === tool.id
                                                        ? 'bg-primary/20 text-primary'
                                                        : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                                                )}
                                            >
                                                <tool.icon size={16} />
                                                <span className="text-xs font-medium">{tool.label}</span>
                                                {tool.badge && (
                                                    <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary">
                                                        {tool.badge}
                                                    </span>
                                                )}
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            {/* Bottom Controls */}
            <div className="p-2 border-t border-border space-y-2">
                {/* Volume Control */}
                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                            onToggleMute();
                            setShowVolumeControl(!showVolumeControl);
                        }}
                        className={cn(
                            "w-full h-11 rounded-xl transition-all flex items-center justify-center gap-2",
                            showVolumeControl
                                ? 'bg-accent text-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        )}
                    >
                        {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    </motion.button>

                    <AnimatePresence>
                        {showVolumeControl && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 p-3 rounded-xl bg-popover border border-border shadow-xl"
                            >
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.01"
                                    value={isMuted ? 0 : volume}
                                    onChange={(e) => onVolumeChange?.(parseFloat(e.target.value))}
                                    className="w-full accent-primary"
                                />
                                <div className="text-center text-xs text-muted-foreground mt-1">
                                    {Math.round((isMuted ? 0 : volume) * 100)}%
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Speed Control */}
                <div className="relative">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowSpeedControl(!showSpeedControl)}
                        className={cn(
                            "w-full h-11 rounded-xl transition-all flex items-center justify-center gap-2",
                            showSpeedControl
                                ? 'bg-accent text-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'
                        )}
                    >
                        <Gauge size={18} />
                        <span className="text-xs font-bold">{playbackSpeed}x</span>
                    </motion.button>

                    <AnimatePresence>
                        {showSpeedControl && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 p-3 rounded-xl bg-popover border border-border shadow-xl"
                            >
                                <div className="grid grid-cols-4 gap-1">
                                    {speedOptions.map((speed) => (
                                        <button
                                            key={speed}
                                            onClick={() => {
                                                onPlaybackSpeedChange?.(speed);
                                                setShowSpeedControl(false);
                                            }}
                                            className={cn(
                                                "py-1 px-2 rounded text-xs font-medium transition-colors",
                                                playbackSpeed === speed
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                            )}
                                        >
                                            {speed}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Reset */}
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        onVolumeChange?.(1);
                        onPlaybackSpeedChange?.(1);
                        if (isMuted) onToggleMute();
                    }}
                    className="w-full h-11 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-all flex items-center justify-center"
                >
                    <RotateCcw size={18} />
                </motion.button>
            </div>
        </div>
    );
};
