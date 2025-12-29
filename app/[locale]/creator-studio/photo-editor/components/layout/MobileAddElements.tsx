import React from "react";
import {
    Image as ImageIcon,
    Type,
    Square,
    Circle as CircleIcon,
    Smile,
    Crop
} from "lucide-react";

interface MobileAddElementsProps {
    onAddImage: (file: File) => void;
    onAddText: () => void;
    onAddRectangle: () => void;
    onAddCircle: () => void;
    onCrop: () => void;
    onToggleStickers: () => void;
    onClose: () => void;
}

export const MobileAddElements = ({
    onAddImage,
    onAddText,
    onAddRectangle,
    onAddCircle,
    onCrop,
    onToggleStickers,
    onClose,
}: MobileAddElementsProps) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onAddImage(e.target.files[0]);
            onClose();
        }
    };

    const actions = [
        {
            label: "Image",
            icon: ImageIcon,
            onClick: () => fileInputRef.current?.click(),
            description: "Upload from gallery"
        },
        {
            label: "Text",
            icon: Type,
            onClick: () => { onAddText(); onClose(); },
            description: "Add custom text"
        },
        {
            label: "Sticker",
            icon: Smile,
            onClick: () => { onToggleStickers(); }, // Don't close, switches sheet
            description: "Fun stickers"
        },
        {
            label: "Rectangle",
            icon: Square,
            onClick: () => { onAddRectangle(); onClose(); },
            description: "Geometric shape"
        },
        {
            label: "Circle",
            icon: CircleIcon,
            onClick: () => { onAddCircle(); onClose(); },
            description: "Round shape"
        },
        {
            label: "Crop",
            icon: Crop,
            onClick: () => { onCrop(); onClose(); },
            description: "Resize canvas"
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 p-4">
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
            />
            {actions.map((action, i) => (
                <button
                    key={i}
                    onClick={action.onClick}
                    className="flex flex-col items-start p-4 rounded-xl bg-muted/30 hover:bg-muted border border-border transition-colors gap-2 text-left"
                >
                    <div className="p-2 rounded-full bg-background border border-border">
                        <action.icon size={20} className="text-foreground" />
                    </div>
                    <div>
                        <span className="block text-sm font-medium text-foreground">{action.label}</span>
                        <span className="block text-xs text-muted-foreground">{action.description}</span>
                    </div>
                </button>
            ))}
        </div>
    );
};
