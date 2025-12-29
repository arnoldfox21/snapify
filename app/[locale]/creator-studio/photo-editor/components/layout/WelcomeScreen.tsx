import React, { useRef } from "react";
import { Upload, Image as ImageIcon, Wand2, Sticker, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";


import { useTranslation } from "react-i18next";

interface WelcomeScreenProps {
    onUpload: (file: File) => void;
    onStartEmpty: () => void;
}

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
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-background text-foreground p-6 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse delay-1000" />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="relative z-10 max-w-md w-full text-center space-y-8"
            >
                {/* Hero Icon */}
                <motion.div variants={itemVariants} className="mx-auto w-24 h-24 bg-gradient-to-tr from-primary to-primary/60 rounded-3xl shadow-2xl flex items-center justify-center transform rotate-3 hover:rotate-6 transition-transform duration-500">
                    <Wand2 size={48} className="text-primary-foreground" />
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                        {t('welcome.title')}
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        {t('welcome.subtitle')}
                    </p>
                </motion.div>

                {/* Actions */}
                <motion.div variants={itemVariants} className="flex flex-col gap-4 w-full">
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
                        className="w-full h-14 text-base font-semibold rounded-2xl shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <Upload className="mr-2 h-5 w-5" />
                        {t('welcome.open_photo')}
                    </Button>

                    <Button
                        variant="outline"
                        size="lg"
                        onClick={onStartEmpty}
                        className="w-full h-14 text-base font-medium rounded-2xl bg-card/50 hover:bg-accent/50 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <Plus className="mr-2 h-5 w-5" />
                        {t('welcome.start_blank')}
                    </Button>
                </motion.div>

                {/* Features Grid */}
                <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default">
                        <div className="p-3 rounded-full bg-secondary/50 ring-1 ring-border/50">
                            <ImageIcon size={20} />
                        </div>
                        <span className="text-xs font-medium">{t('welcome.filters')}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default">
                        <div className="p-3 rounded-full bg-secondary/50 ring-1 ring-border/50">
                            <Sticker size={20} />
                        </div>
                        <span className="text-xs font-medium">{t('welcome.stickers')}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-default">
                        <div className="p-3 rounded-full bg-secondary/50 ring-1 ring-border/50">
                            <Plus size={20} />
                        </div>
                        <span className="text-xs font-medium">{t('welcome.shapes')}</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};
