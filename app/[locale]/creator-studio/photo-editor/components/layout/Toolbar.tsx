import React from "react";
import {
    MousePointer2,
    Image as ImageIcon,
    Type,
    Square,
    Crop,
    Wand2
} from "lucide-react";
import { motion } from "framer-motion";

const tools = [
    { id: 'select', icon: MousePointer2, label: 'Select' },
    { id: 'image', icon: ImageIcon, label: 'Image' },
    { id: 'text', icon: Type, label: 'Text' },
    { id: 'shapes', icon: Square, label: 'Shapes' },
    { id: 'crop', icon: Crop, label: 'Crop' },
    { id: 'filters', icon: Wand2, label: 'Filters' },
];

interface ToolbarProps {
    onAddImage: (file: File) => void;
    onAddText: () => void;
    onAddRectangle: () => void;
    onAddCircle: () => void;
    onCrop: () => void;
    onToggleFilters: () => void;
    activeType?: string;
    isCropping?: boolean;
    isGlobalFilterMode?: boolean;
}

export const Toolbar = ({ onAddImage, onAddText, onAddRectangle, onAddCircle, onCrop, onToggleFilters, activeType, isCropping, isGlobalFilterMode }: ToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const getActiveTool = () => {
        if (isCropping) return 'crop';
        if (activeType === 'i-text') return 'text';
        if (activeType === 'image') return 'image';
        if (['rect', 'circle', 'triangle'].includes(activeType || '')) return 'shapes';
        return 'select';
    };

    const activeTool = getActiveTool();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onAddImage(e.target.files[0]);
        }
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <div className="flex flex-row md:flex-col items-center justify-center md:justify-start gap-4 py-2 md:py-4 w-full h-full overflow-x-auto md:overflow-visible noscroll-bar">
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />

            {tools.map((tool) => {
                const isActive = activeTool === tool.id;

                return (
                    <motion.button
                        key={tool.id}
                        layout
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                            if (tool.id === 'image') fileInputRef.current?.click();
                            if (tool.id === 'text') onAddText();
                            if (tool.id === 'shapes') onAddRectangle();
                            if (tool.id === 'crop') onCrop();
                            if (tool.id === 'filters') onToggleFilters();
                        }}
                        className={`flex-shrink-0 p-3 rounded-xl transition-colors flex flex-col items-center gap-1 group relative ${isActive || (tool.id === 'filters' && isGlobalFilterMode)
                            ? 'text-primary bg-primary/10'
                            : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
                            }`}
                        title={tool.label}
                    >
                        <tool.icon className="w-6 h-6" />
                    </motion.button>
                );
            })}
        </div>
    );
};
