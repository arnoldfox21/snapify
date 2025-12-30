import React from "react";
import { useTranslation } from "react-i18next";
import { Download, Undo, Redo, ChevronLeft, Maximize } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeaderProps {
    onDownload: () => void;
    onUndo?: () => void;
    onRedo?: () => void;
    onCenter?: () => void;
    canUndo?: boolean;
    canRedo?: boolean;
    isDirty?: boolean;
    hasActiveObject?: boolean;
}

export const Header = ({ onDownload, onUndo, onRedo, onCenter, canUndo, canRedo, isDirty, hasActiveObject }: HeaderProps) => {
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
                <div className="flex flex-col">
                    <span className="font-bold text-base md:text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
                        {t('photo-editor:header.title')}
                    </span>
                    {isDirty && (
                        <span className="text-[9px] md:text-[10px] text-amber-500 font-bold uppercase tracking-wider animate-pulse flex items-center gap-1">
                            <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-amber-500" />
                            {t('photo-editor:header.unsaved')}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-1.5 md:gap-2">
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "var(--muted)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onUndo}
                    disabled={!canUndo}
                    title={t('photo-editor:header.undo')}
                    className={`p-2 md:p-2.5 rounded-xl border border-transparent transition-colors ${!canUndo ? 'opacity-30 cursor-not-allowed text-muted-foreground' : 'text-foreground hover:text-primary hover:border-border cursor-pointer'}`}
                >
                    <Undo size={16} strokeWidth={2} className="md:w-[18px] md:h-[18px]" />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "var(--muted)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRedo}
                    disabled={!canRedo}
                    title={t('photo-editor:header.redo')}
                    className={`p-2 md:p-2.5 rounded-xl border border-transparent transition-colors ${!canRedo ? 'opacity-30 cursor-not-allowed text-muted-foreground' : 'text-foreground hover:text-primary hover:border-border cursor-pointer'}`}
                >
                    <Redo size={16} strokeWidth={2} className="md:w-[18px] md:h-[18px]" />
                </motion.button>

                {/* Center Object Button */}
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "var(--muted)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onCenter}
                    disabled={!hasActiveObject}
                    title={t('photo-editor:header.center_object')}
                    className={`p-2 md:p-2.5 rounded-xl border border-transparent transition-colors ${!hasActiveObject ? 'opacity-30 cursor-not-allowed text-muted-foreground' : 'text-foreground hover:text-primary hover:border-border cursor-pointer'}`}
                >
                    <Maximize size={16} strokeWidth={2} className="md:w-[18px] md:h-[18px]" />
                </motion.button>

                <div className="w-px h-6 md:h-8 bg-gradient-to-b from-transparent via-border to-transparent mx-1 md:mx-2" />

                <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 0 15px rgba(var(--primary), 0.5)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onDownload}
                    className="flex items-center gap-2 px-3 md:px-6 py-1.5 md:py-2 bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-600/90 text-primary-foreground rounded-lg md:rounded-xl text-sm font-bold tracking-wide shadow-lg transition-all"
                >
                    <Download size={16} strokeWidth={2.5} />
                    <span className="hidden md:inline">{t('photo-editor:header.export')}</span>
                </motion.button>
            </div>
        </div>
    );
};
