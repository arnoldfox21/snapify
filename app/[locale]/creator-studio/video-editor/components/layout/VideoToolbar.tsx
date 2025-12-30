import React from "react";
import {
    Upload,
    Play,
    Pause,
    Volume2,
    VolumeX,
    Scissors,
    Type,
    Square
} from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

interface VideoToolbarProps {
    onUpload: (file: File) => void;
    isPlaying: boolean;
    onTogglePlay: () => void;
    isMuted: boolean;
    onToggleMute: () => void;
}

export const VideoToolbar = ({ onUpload, isPlaying, onTogglePlay, isMuted, onToggleMute }: VideoToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const { t } = useTranslation();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onUpload(e.target.files[0]);
        }
    };

    const tools = [
        {
            id: 'upload',
            icon: Upload,
            label: 'Upload Video',
            action: () => fileInputRef.current?.click(),
            isActive: false
        },
        {
            id: 'play_pause',
            icon: isPlaying ? Pause : Play,
            label: isPlaying ? 'Pause' : 'Play',
            action: onTogglePlay,
            isActive: isPlaying
        },
        {
            id: 'mute',
            icon: isMuted ? VolumeX : Volume2,
            label: isMuted ? 'Unmute' : 'Mute',
            action: onToggleMute,
            isActive: isMuted
        }
    ];

    return (
        <div className="flex flex-col gap-3 p-3 items-center h-full bg-card border-r border-border">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="video/mp4,video/webm"
                onChange={handleFileChange}
            />

            {tools.map((tool) => (
                <motion.button
                    key={tool.id}
                    layout
                    whileHover={{ scale: 1.05, backgroundColor: "var(--accent)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={tool.action}
                    className={`flex-shrink-0 w-12 h-12 rounded-xl transition-all flex flex-col items-center justify-center gap-1 group relative ${tool.isActive
                        ? 'text-red-500 bg-red-500/10'
                        : 'text-muted-foreground hover:text-foreground'
                        }`}
                    title={tool.label}
                >
                    <tool.icon size={22} strokeWidth={1.5} />
                </motion.button>
            ))}

            <div className="w-8 h-[1px] bg-border my-2" />

            {/* Placeholder for future tools */}
            <div className="opacity-50 pointer-events-none flex flex-col gap-3">
                <motion.button className="w-12 h-12 rounded-xl flex items-center justify-center text-muted-foreground">
                    <Scissors size={22} strokeWidth={1.5} />
                </motion.button>
                <motion.button className="w-12 h-12 rounded-xl flex items-center justify-center text-muted-foreground">
                    <Type size={22} strokeWidth={1.5} />
                </motion.button>
            </div>
        </div>
    );
};
