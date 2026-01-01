import React from "react";
import { useTranslation } from "react-i18next";
import { Download, ChevronLeft, Clapperboard, MonitorPlay } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface VideoHeaderProps {
    onExport: () => void;
    title?: string;
}

export const VideoHeader = ({ onExport, title }: VideoHeaderProps) => {
    const { t } = useTranslation();

    return (
        <div className="h-14 md:h-16 border-b border-border/50 flex items-center px-3 md:px-4 justify-between bg-background/95 backdrop-blur-md z-50 sticky top-0 shadow-sm">
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />

            <div className="flex items-center gap-2 md:gap-4">
                <Link href="/creator-studio" className="text-muted-foreground hover:text-primary transition-colors p-1.5 md:p-2 hover:bg-muted/50 rounded-full">
                    <motion.div whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }}>
                        <ChevronLeft size={22} strokeWidth={2.5} className="md:w-6 md:h-6" />
                    </motion.div>
                </Link>
                <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-red-500/10 text-red-500">
                        <Clapperboard size={20} />
                    </div>
                    <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-base md:text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-orange-600">
                                {title || t('common:tool_details.video_editor.title', 'Video Editor')}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-600 text-[10px] font-bold uppercase tracking-wider border border-amber-500/30">
                                Beta Test
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-2">
                <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(239, 68, 68, 0.5)" }} // Red glow
                    whileTap={{ scale: 0.98 }}
                    onClick={onExport}
                    className="flex items-center gap-2 px-3 md:px-6 py-1.5 md:py-2 bg-gradient-to-r from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 text-white rounded-lg md:rounded-xl text-sm font-bold tracking-wide shadow-lg transition-all"
                >
                    <Download size={16} strokeWidth={2.5} />
                    <span className="hidden md:inline">{t('photo-editor:header.export', 'Export')}</span>
                </motion.button>
            </div>
        </div>
    );
};
