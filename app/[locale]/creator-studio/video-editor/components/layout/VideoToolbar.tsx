import React, { useState, useEffect, memo } from "react";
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
    RotateCcw,
    ChevronRight,
    Crop,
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
            { id: 'crop', icon: Crop, label: 'Crop' },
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
export const VideoToolbar = React.memo(({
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
        <div className="flex flex-col h-full bg-card/95 backdrop-blur-xl border-r border-border overflow-hidden">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="video/mp4,video/webm,video/mov,video/avi"
                onChange={handleFileChange}
            />

            {/* Header */}
            <div className="p-4 border-b border-border flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <video className="w-4 h-4" />
                </div>
                <span className="font-semibold text-sm">Toolbox</span>
            </div>

            {/* Main Tools */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 overflow-x-hidden scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
                {/* Playback Section */}
                <div>
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">Playback</h3>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleToolClick('play_pause')}
                        className={cn(
                            "w-full h-10 rounded-lg transition-all flex items-center justify-center gap-2 border",
                            selectedTool === 'playback' || selectedTool === 'play_pause'
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'bg-muted/30 border-transparent text-muted-foreground hover:text-foreground hover:bg-muted'
                        )}
                    >
                        {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
                        <span className="text-sm font-medium">{isPlaying ? 'Pause' : 'Play'}</span>
                    </motion.button>
                </div>

                {/* Tool Categories */}
                {toolCategories.map((category) => (
                    <div key={category.id}>
                        <div className="mb-2 px-1 flex items-center justify-between">
                            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{category.label}</h3>
                            <button
                                onClick={() => toggleCategory(category.id)}
                                className="text-muted-foreground hover:text-foreground transition-colors p-1"
                            >
                                <motion.div
                                    animate={{ rotate: expandedCategory === category.id ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ChevronRight size={14} />
                                </motion.div>
                            </button>
                        </div>

                        <AnimatePresence initial={false}>
                            {(expandedCategory === category.id || expandedCategory === null) && ( // Keep all open if null? No, confusing. Let's strictly control.
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="grid grid-cols-2 gap-2"
                                >
                                    {category.tools.map((tool) => (
                                        <motion.button
                                            key={tool.id}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => handleToolClick(tool.id)}
                                            className={cn(
                                                "flex flex-col items-center justify-center p-3 rounded-xl border transition-all gap-2 h-20",
                                                selectedTool === tool.id
                                                    ? 'bg-primary/10 border-primary/50 text-primary shadow-sm'
                                                    : 'bg-card border-border hover:border-primary/50 hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                                            )}
                                        >
                                            <tool.icon size={20} />
                                            <span className="text-[10px] font-medium text-center leading-tight">{tool.label}</span>
                                        </motion.button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* If category is collapsed, show just a summary line or keeping it simpler: default expandedCategory logic needs adjustment. 
                           Actually, let's change behavior: Allow multiple open? Or just cleaner list. 
                           Let's stick to the previous Accordion behavior but with the grid button layout for tools.
                           This grid layout (2 cols) is much better for tools than a list.
                        */}
                    </div>
                ))}
            </div>

            {/* Bottom Controls */}
            <div className="p-4 border-t border-border bg-background/50 backdrop-blur-sm">
                <div className="grid grid-cols-3 gap-2">
                    {/* Volume */}
                    <div className="relative group">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                onToggleMute();
                                setShowVolumeControl(!showVolumeControl);
                            }}
                            className={cn(
                                "w-full h-10 rounded-lg flex items-center justify-center transition-colors border",
                                isMuted
                                    ? 'bg-destructive/10 text-destructive border-destructive/20'
                                    : 'bg-muted/30 text-muted-foreground border-transparent hover:bg-muted hover:text-foreground'
                            )}
                        >
                            {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                        </motion.button>

                        {/* Volume Popover - Positioned above */}
                        {showVolumeControl && (
                            <div className="absolute bottom-full left-0 mb-2 w-32 p-3 rounded-xl bg-popover border border-border shadow-2xl z-50">
                                <div className="flex flex-col gap-2">
                                    <span className="text-xs font-medium text-center">Volume</span>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.01"
                                        value={isMuted ? 0 : volume}
                                        onChange={(e) => onVolumeChange?.(parseFloat(e.target.value))}
                                        className="w-full accent-primary h-1.5"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Speed */}
                    <div className="relative">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowSpeedControl(!showSpeedControl)}
                            className="w-full h-10 rounded-lg flex items-center justify-center gap-1 bg-muted/30 text-muted-foreground border border-transparent hover:bg-muted hover:text-foreground transition-colors"
                        >
                            <Gauge size={16} />
                            <span className="text-xs font-bold">{playbackSpeed}x</span>
                        </motion.button>

                        {/* Speed Popover */}
                        {showSpeedControl && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 rounded-xl bg-popover border border-border shadow-2xl z-50">
                                <div className="grid grid-cols-4 gap-1">
                                    {speedOptions.map((speed) => (
                                        <button
                                            key={speed}
                                            onClick={() => {
                                                onPlaybackSpeedChange?.(speed);
                                                setShowSpeedControl(false);
                                            }}
                                            className={cn(
                                                "py-1.5 rounded-md text-[10px] font-bold transition-all",
                                                playbackSpeed === speed
                                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                                    : 'hover:bg-muted text-muted-foreground'
                                            )}
                                        >
                                            {speed}x
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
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
                        title="Reset Playback"
                        className="w-full h-10 rounded-lg flex items-center justify-center bg-muted/30 text-muted-foreground border border-transparent hover:bg-muted hover:text-foreground transition-colors"
                    >
                        <RotateCcw size={16} />
                    </motion.button>
                </div>
            </div>
        </div>
    );
});
