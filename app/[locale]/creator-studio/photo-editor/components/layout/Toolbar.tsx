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
}

export const Toolbar = ({ onAddImage, onAddText, onAddRectangle, onAddCircle, onCrop }: ToolbarProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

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

            {tools.map((tool) => (
                <motion.button
                    key={tool.id}
                    layout
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(var(--primary), 0.1)" }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                        if (tool.id === 'image') fileInputRef.current?.click();
                        if (tool.id === 'text') onAddText();
                        if (tool.id === 'shapes') onAddRectangle();
                        if (tool.id === 'crop') onCrop();
                    }}
                    className="flex-shrink-0 p-3 rounded-xl text-muted-foreground hover:text-primary transition-colors flex flex-col items-center gap-1 group relative"
                    title={tool.label}
                >
                    <tool.icon className="w-6 h-6" />
                </motion.button>
            ))}
        </div>
    );
};
