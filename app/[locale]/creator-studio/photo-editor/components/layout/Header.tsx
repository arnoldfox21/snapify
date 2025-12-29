import React from "react";
import { Download, Undo, Redo, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

interface HeaderProps {
    onDownload: () => void;
    onUndo?: () => void;
    onRedo?: () => void;
    canUndo?: boolean;
    canRedo?: boolean;
    isDirty?: boolean;
}

export const Header = ({ onDownload, onUndo, onRedo, canUndo, canRedo, isDirty }: HeaderProps) => {
    return (
        <div className="h-14 border-b border-border flex items-center px-4 justify-between bg-card text-card-foreground">
            <div className="flex items-center gap-4">
                <Link href="/creator-studio" className="text-muted-foreground hover:text-foreground">
                    <motion.div whileHover={{ x: -2 }} whileTap={{ scale: 0.95 }}>
                        <ChevronLeft size={20} />
                    </motion.div>
                </Link>
                <h1 className="font-bold text-lg hidden sm:block">Snapify Editor</h1>
                {isDirty && (
                    <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 text-xs font-medium border border-yellow-500/20 animate-in fade-in slide-in-from-left-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                        Unsaved changes. Please export to save.
                    </span>
                )}
                <h1 className="font-bold text-lg sm:hidden block truncate max-w-[150px]">Editor</h1>
            </div>

            <div className="flex items-center gap-2">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onUndo}
                    disabled={!canUndo}
                    className={`p-2 rounded hover:bg-accent hover:text-accent-foreground ${!canUndo ? 'opacity-30 cursor-not-allowed' : 'text-muted-foreground'}`}
                >
                    <Undo size={18} />
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRedo}
                    disabled={!canRedo}
                    className={`p-2 rounded hover:bg-accent hover:text-accent-foreground ${!canRedo ? 'opacity-30 cursor-not-allowed' : 'text-muted-foreground'}`}
                >
                    <Redo size={18} />
                </motion.button>
                <div className="w-px h-6 bg-border mx-2" />

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onDownload}
                    className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full text-sm font-medium transition-colors shadow-sm"
                >
                    <Download size={16} />
                    Export
                </motion.button>
            </div>
        </div>
    );
};
