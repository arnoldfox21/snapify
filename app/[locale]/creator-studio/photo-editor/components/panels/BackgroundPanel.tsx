import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Check, Ban } from 'lucide-react';

interface BackgroundPanelProps {
    currentColor: string | null;
    onChange: (color: string | null) => void;
    onClose: () => void;
}

const PRESET_COLORS = [
    { label: 'White', value: '#ffffff' },
    { label: 'Black', value: '#000000' },
    { label: 'Gray', value: '#808080' },
    { label: 'Red', value: '#ef4444' },
    { label: 'Blue', value: '#3b82f6' },
    { label: 'Green', value: '#22c55e' },
    { label: 'Yellow', value: '#eab308' },
];

export const BackgroundPanel = ({ currentColor, onChange, onClose }: BackgroundPanelProps) => {
    const { t } = useTranslation('photo-editor');

    return (
        <div className="space-y-4">
            {/* Header removed for embedded use */}

            <div className="grid grid-cols-4 gap-3">
                {/* Transparent Option */}
                <button
                    onClick={() => onChange(null)}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center relative overflow-hidden transition-all ${!currentColor ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}
                >
                    <div
                        className="absolute inset-0 opacity-50"
                        style={{
                            backgroundImage: `conic-gradient(#e5e7eb 90deg, transparent 90deg 180deg, #e5e7eb 180deg 270deg, transparent 270deg)`,
                            backgroundSize: '16px 16px'
                        }}
                    />
                    <div className="z-10 bg-background/80 p-1 rounded-full backdrop-blur-sm">
                        <Ban size={20} className="text-muted-foreground" />
                    </div>
                    {!currentColor && (
                        <div className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full ring-2 ring-white" />
                    )}
                </button>

                {/* Preset Colors */}
                {PRESET_COLORS.map((color) => (
                    <button
                        key={color.value}
                        onClick={() => onChange(color.value)}
                        className={`aspect-square rounded-xl border-2 transition-all relative ${currentColor === color.value ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-border/50'}`}
                        style={{ backgroundColor: color.value }}
                    >
                        {currentColor === color.value && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-black/20 p-1 rounded-full">
                                    <Check className="text-white w-4 h-4" strokeWidth={3} />
                                </div>
                            </div>
                        )}
                    </button>
                ))}

                {/* Color Picker Native Input Wrapper */}
                <div className="relative aspect-square rounded-xl border-2 border-border overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
                    <input
                        type="color"
                        value={currentColor || '#ffffff'}
                        onChange={(e) => onChange(e.target.value)}
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                    />
                    <span className="text-white font-bold text-xs uppercase">Pick</span>
                </div>
            </div>
        </div>
    );
};
