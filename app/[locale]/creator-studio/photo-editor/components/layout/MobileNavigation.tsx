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
            label: 'Adjust',
            icon: SlidersHorizontal,
            action: onToggleProperties, // Using Properties as Adjust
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
        <div className="w-full bg-background/50 border-t border-border/50 pb-safe z-50">
            <div className="grid grid-cols-5 gap-1 px-2 py-2">
                {tools.map((tool) => (
                    <button
                        key={tool.id}
                        onClick={tool.action}
                        className={`flex flex-col items-center justify-center transition-all duration-200 group w-full
                            ${tool.isActive
                                ? "text-primary"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        <div className={`p-1.5 rounded-xl transition-all duration-200 ${tool.isActive
                            ? "bg-primary/10 scale-100"
                            : "bg-transparent group-hover:bg-muted scale-95"
                            }`}>
                            <tool.icon
                                size={20}
                                strokeWidth={tool.isActive ? 2.5 : 2}
                                className="transition-transform duration-200"
                            />
                        </div>
                        <span className="text-[9px] font-medium tracking-wide max-w-full truncate leading-none">
                            {tool.label}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};
