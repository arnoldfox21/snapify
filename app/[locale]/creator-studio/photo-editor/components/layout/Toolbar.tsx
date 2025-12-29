import React from "react";
import {
    MousePointer2,
    Image as ImageIcon,
    Type,
    Square,
    Crop,
    Wand2,
    Smile
} from "lucide-react";
import { motion } from "framer-motion";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const tools = [
    { id: 'select', icon: MousePointer2, label: 'Select' },
    { id: 'image', icon: ImageIcon, label: 'Image' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'shapes', icon: Square, label: 'Shapes' },
    { id: 'crop', icon: Crop, label: 'Crop' },
    { id: 'stickers', icon: Smile, label: 'Stickers' },
    { id: 'filters', icon: Wand2, label: 'Filters' },
];

interface ToolbarProps {
    onAddImage: (file: File) => void;
    onAddText: () => void;
    onAddRectangle: () => void;
    onAddCircle: () => void;
    onCrop: () => void;
    onToggleFilters: () => void;
    onToggleStickers: () => void;
    activeType?: string;
    isCropping?: boolean;
    isGlobalFilterMode?: boolean;
    isStickerMode?: boolean;
    stickerPopoverContent?: React.ReactNode;
}

export const Toolbar = ({ onAddImage, onAddText, onAddRectangle, onAddCircle, onCrop, onToggleFilters, onToggleStickers, activeType, isCropping, isGlobalFilterMode, isStickerMode, stickerPopoverContent }: ToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const getActiveTool = () => {
        if (isCropping) return 'crop';
        if (isGlobalFilterMode) return 'filters';
        if (isStickerMode) return 'stickers';
        if (activeType === 'i-text') return 'text';
        if (activeType === 'rect') return 'shapes';
        if (activeType === 'circle') return 'shapes';
        return null;
    };

    const activeToolId = getActiveTool();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onAddImage(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col gap-2 p-2 items-center h-full">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />

            {tools.map((tool) => {
                const isActive = activeToolId === tool.id;

                const ButtonContent = (
                    <motion.button
                        layout
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                            if (tool.id === 'image') fileInputRef.current?.click();
                            if (tool.id === 'text') onAddText();
                            // if (tool.id === 'shapes') // Managed by Popover now
                            if (tool.id === 'crop') onCrop();
                            if (tool.id === 'filters') onToggleFilters();
                            if (tool.id === 'stickers' && !stickerPopoverContent) onToggleStickers();
                        }}
                        className={`flex-shrink-0 p-3 rounded-xl transition-colors flex flex-col items-center gap-1 group relative ${isActive || (tool.id === 'filters' && isGlobalFilterMode) || (tool.id === 'stickers' && isStickerMode)
                            ? 'text-primary bg-primary/10'
                            : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                        title={tool.label}
                    >
                        <tool.icon size={20} />
                        <span className="text-[10px] font-medium hidden md:block">{tool.label}</span>
                    </motion.button>
                );

                if (tool.id === 'stickers' && stickerPopoverContent) {
                    return (
                        <Popover key={tool.id}>
                            <PopoverTrigger asChild>
                                {ButtonContent}
                            </PopoverTrigger>
                            <PopoverContent side="right" align="start" className="w-80 p-0 ml-2" sideOffset={10}>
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
                            <PopoverContent side="right" align="start" className="w-40 p-2 ml-2 flex flex-col gap-1" sideOffset={10}>
                                <button
                                    onClick={() => { onAddRectangle(); }}
                                    className="flex items-center gap-2 w-full p-2 hover:bg-muted rounded-md text-sm text-foreground transition-colors"
                                >
                                    <Square size={16} />
                                    <span>Rectangle</span>
                                </button>
                                <button
                                    onClick={() => { onAddCircle(); }}
                                    className="flex items-center gap-2 w-full p-2 hover:bg-muted rounded-md text-sm text-foreground transition-colors"
                                >
                                    <div className="w-4 h-4 rounded-full border-2 border-current" />
                                    <span>Circle</span>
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
