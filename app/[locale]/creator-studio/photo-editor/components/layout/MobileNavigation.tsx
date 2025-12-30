import React from "react";
import { Layers, Plus, SlidersHorizontal, Crop, Wand2 } from "lucide-react";
import { useTranslation } from "react-i18next";

interface MobileNavProps {
    onToggleLayers: () => void;
    onToggleProperties: () => void;
    onAdd: () => void;
    onCrop: () => void;
    onFilter: () => void;
    activeTab: 'layers' | 'properties' | 'add' | null;
    isCropping: boolean;
    isGlobalFilterMode: boolean;
}

export const MobileNavigation = ({
    onToggleLayers,
    onToggleProperties,
    onAdd,
    onCrop,
    onFilter,
    activeTab,
    isCropping,
    isGlobalFilterMode
}: MobileNavProps) => {
    const { t } = useTranslation("photo-editor");

    const tools = [
        {
            id: 'crop',
            label: t('toolbar.crop'),
            icon: Crop,
            action: onCrop,
            isActive: isCropping
        },
        {
            id: 'filter',
            label: t('toolbar.filters'),
            icon: Wand2,
            action: onFilter,
            isActive: isGlobalFilterMode
        },
        {
            id: 'add',
            label: t('mobile.add_elements'),
            icon: Plus,
            action: onAdd,
            isActive: activeTab === 'add'
        },
        {
            id: 'adjust',
            label: 'Adjust', // TODO: Add translation key if missing, or use t('toolbar.select')/Properties
            icon: SlidersHorizontal, // Properties icon
            action: onToggleProperties,
            isActive: activeTab === 'properties'
        },
        {
            id: 'layers',
            label: t('mobile.layers'),
            icon: Layers,
            action: onToggleLayers,
            isActive: activeTab === 'layers'
        }
    ];

    return (
        <div className="w-full bg-background/95 backdrop-blur-xl border-t border-border/50 pb-safe z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between px-2 py-1 overflow-x-auto no-scrollbar gap-1 md:gap-4 md:justify-center">
                {tools.map((tool) => (
                    <button
                        key={tool.id}
                        onClick={tool.action}
                        className={`flex flex-col items-center gap-0.5 min-w-[3rem] p-1 rounded-lg transition-all duration-200
                            ${tool.isActive
                                ? "text-primary bg-primary/10 scale-100 font-medium"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                            }`}
                    >
                        <tool.icon
                            size={18}
                            strokeWidth={tool.isActive ? 2 : 1.5}
                            className="transition-transform duration-200"
                        />
                        <span className="text-[8px] tracking-wide whitespace-nowrap">
                            {tool.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};
