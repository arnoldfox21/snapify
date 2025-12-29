import React from "react";
import { useTranslation } from "react-i18next";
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

    const { t } = useTranslation();

    const actions = [
        {
            label: t('photo-editor:toolbar.image'),
            icon: ImageIcon,
            onClick: () => fileInputRef.current?.click(),
            description: t('photo-editor:mobile.desc.image')
        },
        {
            label: t('photo-editor:toolbar.text'),
            icon: Type,
            onClick: () => { onAddText(); onClose(); },
            description: t('photo-editor:mobile.desc.text')
        },
        {
            label: t('photo-editor:mobile.sticker'),
            icon: Smile,
            onClick: () => { onToggleStickers(); }, // Don't close, switches sheet
            description: t('photo-editor:mobile.desc.sticker')
        },
        {
            label: t('photo-editor:toolbar.rectangle'),
            icon: Square,
            onClick: () => { onAddRectangle(); onClose(); },
            description: t('photo-editor:mobile.desc.rectangle')
        },
        {
            label: t('photo-editor:toolbar.circle'),
            icon: CircleIcon,
            onClick: () => { onAddCircle(); onClose(); },
            description: t('photo-editor:mobile.desc.circle')
        },
        {
            label: t('photo-editor:toolbar.crop'),
            icon: Crop,
            onClick: () => { onCrop(); onClose(); },
            description: t('photo-editor:mobile.desc.crop')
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
