import React from "react";
import { useTranslation } from "react-i18next";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DesktopCropPanelProps {
    onCancel: () => void;
    onApply: () => void;
    cropType: 'canvas' | 'selection';
}

export const DesktopCropPanel = ({ onCancel, onApply, cropType }: DesktopCropPanelProps) => {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col h-full w-full bg-card">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                <span className="font-medium text-sm">
                    {t('photo-editor:crop.title', 'Crop')}
                </span>
            </div>

            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center gap-4">
                <p className="text-sm text-muted-foreground">
                    {cropType === 'canvas'
                        ? t('photo-editor:crop.adjust_canvas', 'Drag the handles to crop the canvas')
                        : t('photo-editor:crop.adjust_selection', 'Drag the handles to crop the selection')}
                </p>

                <div className="text-xs text-muted-foreground/50">
                    {cropType === 'canvas' ? 'Canvas Mode' : 'Selection Mode'}
                </div>
            </div>

            <div className="p-4 border-t border-border flex flex-col gap-3">
                <Button
                    onClick={onApply}
                    className="w-full gap-2"
                >
                    <Check size={16} />
                    {t('common:apply', 'Apply')}
                </Button>
                <Button
                    variant="outline"
                    onClick={onCancel}
                    className="w-full gap-2"
                >
                    <X size={16} />
                    {t('common:cancel', 'Cancel')}
                </Button>
            </div>
        </div>
    );
};
