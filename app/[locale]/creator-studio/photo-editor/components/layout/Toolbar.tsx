import React from "react";
import {
    MousePointer2,
    ImageIcon,
    Type,
    Square,
    Circle,
    Sticker,
    SlidersHorizontal,
    Crop
} from "lucide-react";
import { motion } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { useTranslation } from "react-i18next";


interface ToolbarProps {
    onAddImage: (file: File) => void;
    onAddText: () => void;
    onAddRectangle: () => void;
    onAddCircle: () => void;
    onCrop: () => void;
    onToggleFilters: () => void;
    onToggleStickers: () => void;
    activeType?: string;
    isCropping: boolean;
    isGlobalFilterMode: boolean;
    isStickerMode: boolean;
    stickerPopoverContent: React.ReactNode;
}

export const Toolbar = ({ onAddImage, onAddText, onAddRectangle, onAddCircle, onCrop, onToggleFilters, onToggleStickers, activeType, isCropping, isGlobalFilterMode, isStickerMode, stickerPopoverContent }: ToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const getActiveTool = () => {
        if (isCropping) return 'crop';
        if (isGlobalFilterMode) return 'filters';
        if (isStickerMode) return 'stickers';

        // If any object is selected, the Select tool should be active
        if (activeType) return 'select';

        return null;
    };

    const activeToolId = getActiveTool();

    const { t } = useTranslation();

    const tools = [
        { id: 'select', icon: MousePointer2, label: t('photo-editor:toolbar.select') },
        { id: 'image', icon: ImageIcon, label: t('photo-editor:toolbar.image') },
        { id: 'text', icon: Type, label: t('photo-editor:toolbar.text') },
        { id: 'shapes', icon: Square, label: t('photo-editor:toolbar.shapes') },
        { id: 'crop', icon: Crop, label: t('photo-editor:toolbar.crop') },
        { id: 'filters', icon: SlidersHorizontal, label: t('photo-editor:toolbar.filters') },
        { id: 'stickers', icon: Sticker, label: t('photo-editor:toolbar.stickers') },
    ];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onAddImage(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col gap-3 p-3 items-center h-full bg-card border-r border-border">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

            {tools.map((tool) => {
                const isActive = activeToolId === tool.id;
                const isSpecialActive = (tool.id === 'filters' && isGlobalFilterMode) || (tool.id === 'stickers' && isStickerMode);

                const ButtonContent = (
                    <motion.button
                        layout
                        whileHover={isCropping && tool.id === 'crop' ? {} : { scale: 1.05, backgroundColor: "var(--accent)" }}
                        whileTap={isCropping && tool.id === 'crop' ? {} : { scale: 0.95 }}
                        onClick={() => {
                            if (tool.id === 'image') fileInputRef.current?.click();
                            if (tool.id === 'text') onAddText();
                            // if (tool.id === 'shapes') // Managed by Popover now
                            if (tool.id === 'crop' && !isCropping) onCrop();
                            if (tool.id === 'filters') onToggleFilters();
                        }}
                        className={`flex-shrink-0 w-12 h-12 rounded-xl transition-all flex flex-col items-center justify-center gap-1 group relative ${isActive || isSpecialActive
                            ? 'text-primary bg-primary/10'
                            : isCropping && tool.id === 'crop'
                                ? 'text-muted-foreground/30 cursor-not-allowed'
                                : 'text-muted-foreground hover:text-foreground'
                            }`}
                        title={tool.label}
                        disabled={isCropping && tool.id === 'crop'}
                    >
                        <tool.icon size={22} strokeWidth={1.5} />
                    </motion.button>
                );

                if (tool.id === 'stickers' && stickerPopoverContent) {
                    return (
                        <Popover key={tool.id}>
                            <PopoverTrigger asChild>
                                {ButtonContent}
                            </PopoverTrigger>
                            <PopoverContent side="right" align="start" className="w-80 p-0 ml-4 border-border bg-card" sideOffset={10}>
                                {stickerPopoverContent}
                            </PopoverContent>
                        </Popover>
                    );
                }

                if (tool.id === 'shapes') {
                    return (
                        <Popover key={tool.id}>
                            <PopoverTrigger asChild>
                                {ButtonContent}
                            </PopoverTrigger>
                            <PopoverContent side="right" align="start" className="w-40 p-2 ml-4 flex flex-col gap-1 border-border bg-card text-card-foreground" sideOffset={10}>
                                <button
                                    onClick={() => { onAddRectangle(); }}
                                    className="flex items-center gap-3 w-full p-2.5 hover:bg-white/10 rounded-lg text-sm transition-colors"
                                >
                                    <Square size={16} />
                                    <span>{t('photo-editor:toolbar.rectangle')}</span>
                                </button>
                                <button
                                    onClick={() => { onAddCircle(); }}
                                    className="flex items-center gap-3 w-full p-2.5 hover:bg-accent rounded-lg text-sm transition-colors"
                                >
                                    <div className="w-4 h-4 rounded-full border-2 border-current" />
                                    <span>{t('photo-editor:toolbar.circle')}</span>
                                </button>
                            </PopoverContent>
                        </Popover>
                    );
                }

                return (
                    <div key={tool.id}>
                        {ButtonContent}
                    </div>
                )
            })}
        </div>
    );
};
