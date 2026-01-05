'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sliders,
    Palette,
    Type as TypeIcon,
    Layers,
    X,
    Plus,
    Trash2,
    Eye,
    EyeOff,
    Lock,
    Unlock,
    ChevronDown,
    Sparkles,
    Sun,
    Contrast,
    Droplet,
    Zap,
    Smile
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { CropSettings, FilterSettings, TextLayer, StickerLayer } from '../../hooks/useVideoEditor';

interface VideoPropertiesPanelProps {
    selectedTool?: string;
    filters: FilterSettings;
    onFilterChange: (filter: keyof FilterSettings, value: number) => void;
    onResetFilters: () => void;
    setFilters: (filters: Partial<FilterSettings>) => void;
    selectedFilterPreset: string;
    setFilterPreset: (name: string) => void;
    filterIntensity: number;
    setFilterIntensity: (value: number) => void;
    textLayers: TextLayer[];
    onAddTextLayer: (layer: Omit<TextLayer, 'id' | 'type' | 'zIndex' | 'isVisible' | 'isLocked'>) => string;
    onUpdateTextLayer: (id: string, updates: Partial<TextLayer>) => void;
    onDeleteTextLayer: (id: string) => void;
    onAddStickerLayer: (url: string, options?: Partial<StickerLayer>) => string;
    videoDimensions: { width: number; height: number };
    crop: CropSettings;
    onUpdateCrop: (crop: Partial<CropSettings>) => void;
    onResetCrop: () => void;
}

type FilterControl = {
    key: keyof FilterSettings;
    label: string;
    icon: any;
    min: number;
    max: number;
    default: number;
    unit?: string;
};

const filterControls: FilterControl[] = [
    { key: 'brightness', label: 'Brightness', icon: Sun, min: 0, max: 200, default: 100, unit: '%' },
    { key: 'contrast', label: 'Contrast', icon: Contrast, min: 0, max: 200, default: 100, unit: '%' },
    { key: 'saturation', label: 'Saturation', icon: Droplet, min: 0, max: 200, default: 100, unit: '%' },
    { key: 'hue', label: 'Hue Rotate', icon: Palette, min: 0, max: 360, default: 0, unit: '°' },
    { key: 'blur', label: 'Blur', icon: Sparkles, min: 0, max: 20, default: 0, unit: 'px' },
    { key: 'sepia', label: 'Sepia', icon: Zap, min: 0, max: 100, default: 0, unit: '%' },
    { key: 'grayscale', label: 'Grayscale', icon: Sliders, min: 0, max: 100, default: 0, unit: '%' },
];

const filterPresets = [
    { name: 'None', filters: { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
    { name: 'Vintage', filters: { brightness: 110, contrast: 90, saturation: 80, hue: 20, blur: 0, sepia: 40, grayscale: 0 } },
    { name: 'B&W', filters: { brightness: 100, contrast: 120, saturation: 0, hue: 0, blur: 0, sepia: 0, grayscale: 100 } },
    { name: 'Warm', filters: { brightness: 105, contrast: 100, saturation: 110, hue: 10, blur: 0, sepia: 20, grayscale: 0 } },
    { name: 'Cool', filters: { brightness: 100, contrast: 100, saturation: 90, hue: 200, blur: 0, sepia: 0, grayscale: 0 } },
    { name: 'Vivid', filters: { brightness: 105, contrast: 115, saturation: 140, hue: 0, blur: 0, sepia: 0, grayscale: 0 } },
];

export const VideoPropertiesPanel: React.FC<VideoPropertiesPanelProps> = ({
    selectedTool = 'filters',
    filters,
    onFilterChange,
    onResetFilters,
    setFilters,
    selectedFilterPreset,
    setFilterPreset,
    filterIntensity,
    setFilterIntensity,
    textLayers,
    onAddTextLayer,
    onUpdateTextLayer,
    onDeleteTextLayer,
    videoDimensions,
    crop,
    onUpdateCrop,
    onResetCrop,
    onAddStickerLayer,
}) => {
    const [activeTab, setActiveTab] = useState<'filters' | 'adjustments' | 'text' | 'layers' | 'crop' | 'stickers'>('filters');
    const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['basic', 'presets']));
    const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
    const [newText, setNewText] = useState('Text');

    useEffect(() => {
        if (selectedTool === 'text') setActiveTab('text');
        else if (selectedTool === 'layers') setActiveTab('layers');
        else if (selectedTool === 'crop') setActiveTab('crop');
        else if (selectedTool === 'stickers') setActiveTab('stickers');
        else setActiveTab('filters');
    }, [selectedTool]);

    const toggleSection = (section: string) => {
        setExpandedSections(prev => {
            const newSet = new Set(prev);
            if (newSet.has(section)) {
                newSet.delete(section);
            } else {
                newSet.add(section);
            }
            return newSet;
        });
    };

    const handleAddText = () => {
        const id = onAddTextLayer({
            content: newText,
            name: newText || 'Text Layer',
            x: videoDimensions.width / 2,
            y: videoDimensions.height / 2,
            style: {
                fontSize: 48,
                fill: '#ffffff',
                fontFamily: 'Arial',
                fontWeight: 'bold',
                textAlign: 'center',
            },
            opacity: 1,
            rotation: 0,
            startTime: 0,
            duration: 5,
            scaleX: 1,
            scaleY: 1
        });
        setSelectedTextId(id);
        setNewText('Text');
    };

    const handleIntensityChange = (value: number) => {
        setFilterIntensity(value);

        if (selectedFilterPreset === 'None' || selectedFilterPreset === 'Custom') return;

        const preset = filterPresets.find(p => p.name === selectedFilterPreset);
        if (!preset) return;

        // Interpolate between default (100/0) and target
        const factor = value / 100;
        const newFilters: Partial<FilterSettings> = {};

        // Helper for interpolation
        const interpolate = (start: number, end: number) => start + (end - start) * factor;

        // Default values
        const defaults = { brightness: 100, contrast: 100, saturation: 100, hue: 0, blur: 0, sepia: 0, grayscale: 0 };

        (Object.keys(defaults) as Array<keyof FilterSettings>).forEach(key => {
            const start = defaults[key];
            const end = preset.filters[key];
            newFilters[key] = interpolate(start, end);
        });

        setFilters(newFilters);
    };

    const renderCropPanel = () => (
        <div className="space-y-4">
            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-muted-foreground">Zoom (Scale)</label>
                    <span className="text-xs font-mono">{Math.round(crop.scaleX * 100)}%</span>
                </div>

                {/* Aspect Ratio Shortcuts */}
                <div className="grid grid-cols-4 gap-2 pb-2">
                    <button
                        onClick={onResetCrop}
                        className="px-2 py-1 rounded text-[10px] bg-muted hover:bg-muted/80"
                    >
                        Reset
                    </button>
                    <button
                        onClick={() => onUpdateCrop({ scaleX: 1.5, scaleY: 1.5, x: 0, y: 0 })}
                        className="px-2 py-1 rounded text-[10px] bg-muted hover:bg-muted/80"
                    >
                        Zoom 1.5x
                    </button>
                    <button
                        onClick={() => onUpdateCrop({ scaleX: 2, scaleY: 2, x: 0, y: 0 })}
                        className="px-2 py-1 rounded text-[10px] bg-muted hover:bg-muted/80"
                    >
                        Zoom 2x
                    </button>
                </div>

                <input
                    type="range"
                    min="1"
                    max="3"
                    step="0.01"
                    value={crop.scaleX}
                    onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        onUpdateCrop({ scaleX: val, scaleY: val });
                    }}
                    className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                />
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-muted-foreground">Horizontal (X)</label>
                    <span className="text-xs font-mono">{Math.round(crop.x)}%</span>
                </div>
                <input
                    type="range"
                    min="-50"
                    max="50"
                    step="1"
                    value={crop.x}
                    onChange={(e) => onUpdateCrop({ x: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                />
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-muted-foreground">Vertical (Y)</label>
                    <span className="text-xs font-mono">{Math.round(crop.y)}%</span>
                </div>
                <input
                    type="range"
                    min="-50"
                    max="50"
                    step="1"
                    value={crop.y}
                    onChange={(e) => onUpdateCrop({ y: parseFloat(e.target.value) })}
                    className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                />
            </div>

            <button
                onClick={onResetCrop}
                className="w-full py-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors text-xs font-medium"
            >
                Reset Crop
            </button>
        </div>
    );

    const renderFiltersPanel = () => (
        <div className="space-y-4">
            {/* Filter Presets */}
            <div className="space-y-2">
                <button
                    onClick={() => toggleSection('presets')}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <Sparkles size={16} className="text-yellow-500" />
                        <span className="font-medium text-sm">Filter Presets</span>
                    </div>
                    <ChevronDown
                        size={16}
                        className={cn(
                            'transition-transform',
                            expandedSections.has('presets') ? 'rotate-180' : ''
                        )}
                    />
                </button>

                <AnimatePresence>
                    {expandedSections.has('presets') && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden space-y-3"
                        >
                            <div className="grid grid-cols-3 gap-2 p-2">
                                {filterPresets.map((preset) => (
                                    <motion.button
                                        key={preset.name}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => {
                                            setFilterPreset(preset.name);
                                            setFilters(preset.filters);
                                        }}
                                        className={cn(
                                            "p-2 rounded-lg transition-colors text-xs font-medium border",
                                            selectedFilterPreset === preset.name
                                                ? "bg-primary/20 border-primary text-primary"
                                                : "bg-muted border-transparent hover:bg-muted/80 text-muted-foreground"
                                        )}
                                    >
                                        {preset.name}
                                    </motion.button>
                                ))}
                            </div>

                            {/* Intensity Slider - Only show if a preset is selected and not None/Custom */}
                            {selectedFilterPreset !== 'None' && selectedFilterPreset !== 'Custom' && (
                                <div className="px-3 pb-2 space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-medium text-muted-foreground">Intensity</label>
                                        <span className="text-xs font-mono">{Math.round(filterIntensity)}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={filterIntensity}
                                        onChange={(e) => handleIntensityChange(parseInt(e.target.value))}
                                        className="w-full h-1.5 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
                                    />
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Basic Adjustments */}
            <div className="space-y-2">
                <button
                    onClick={() => toggleSection('basic')}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                >
                    <div className="flex items-center gap-2">
                        <Sliders size={16} className="text-blue-500" />
                        <span className="font-medium text-sm">Basic Adjustments</span>
                    </div>
                    <ChevronDown
                        size={16}
                        className={cn(
                            'transition-transform',
                            expandedSections.has('basic') ? 'rotate-180' : ''
                        )}
                    />
                </button>

                <AnimatePresence>
                    {expandedSections.has('basic') && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden px-3 space-y-4"
                        >
                            {filterControls.map((control) => {
                                const Icon = control.icon;
                                return (
                                    <div key={control.key} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Icon size={14} className="text-muted-foreground" />
                                                <label className="text-xs text-muted-foreground">{control.label}</label>
                                            </div>
                                            <span className="text-xs font-mono text-muted-foreground">
                                                {filters[control.key]}{control.unit}
                                            </span>
                                        </div>
                                        <input
                                            type="range"
                                            min={control.min}
                                            max={control.max}
                                            value={filters[control.key]}
                                            onChange={(e) => onFilterChange(control.key, parseFloat(e.target.value))}
                                            className="w-full h-1.5 bg-secondary rounded-full appearance-none cursor-pointer slider-primary"
                                        />
                                    </div>
                                );
                            })}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={onResetFilters}
                                className="w-full py-2 rounded-lg bg-muted hover:bg-muted/80 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Reset All Filters
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );

    const renderTextPanel = () => (
        <div className="space-y-4">
            {/* Add New Text */}
            <div className="p-3 rounded-xl bg-muted/50 space-y-3">
                <div className="flex items-center gap-2">
                    <TypeIcon size={16} className="text-cyan-500" />
                    <span className="font-medium text-sm">Add Text</span>
                </div>
                <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    placeholder="Enter text..."
                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                />
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAddText}
                    className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-sm font-bold"
                >
                    Add Text Layer
                </motion.button>
            </div>

            {/* Text Layers List */}
            <div className="space-y-2">
                <div className="flex items-center justify-between px-3">
                    <span className="text-xs font-medium text-muted-foreground">Text Layers ({textLayers.length})</span>
                </div>

                {textLayers.length === 0 ? (
                    <div className="p-6 text-center text-muted-foreground text-xs">
                        No text layers yet.<br />Add some text to get started!
                    </div>
                ) : (
                    <div className="space-y-1">
                        {textLayers.map((layer) => (
                            <motion.div
                                key={layer.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={cn(
                                    "p-3 rounded-lg transition-colors cursor-pointer group",
                                    selectedTextId === layer.id
                                        ? 'bg-primary/20 border border-primary/30'
                                        : 'bg-muted/30 hover:bg-muted/50'
                                )}
                                onClick={() => setSelectedTextId(layer.id)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 flex-1 min-w-0">
                                        <TypeIcon size={14} className="text-muted-foreground flex-shrink-0" />
                                        <span className="text-sm text-foreground truncate">{layer.content}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); onUpdateTextLayer(layer.id, { opacity: layer.opacity === 1 ? 0.5 : 1 }); }}
                                            className={cn(
                                                "p-1 rounded transition-colors",
                                                layer.opacity < 1 ? 'text-yellow-500' : 'text-muted-foreground hover:text-foreground'
                                            )}
                                        >
                                            <Eye size={12} />
                                        </button>
                                        <button
                                            onClick={(e) => { e.stopPropagation(); onDeleteTextLayer(layer.id); }}
                                            className="p-1 rounded text-muted-foreground hover:text-destructive transition-colors"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Selected Text Properties */}
            <AnimatePresence>
                {selectedTextId && (() => {
                    const selectedLayer = textLayers.find(l => l.id === selectedTextId);
                    if (!selectedLayer) return null;

                    return (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="p-3 rounded-xl bg-muted/30 space-y-3"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-muted-foreground">Text Properties</span>
                                <button
                                    onClick={() => setSelectedTextId(null)}
                                    className="p-1 rounded text-muted-foreground hover:text-foreground"
                                >
                                    <X size={14} />
                                </button>
                            </div>

                            <input
                                type="text"
                                value={selectedLayer.content}
                                onChange={(e) => onUpdateTextLayer(selectedLayer.id, { content: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-foreground"
                            />

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <label className="text-[10px] text-muted-foreground uppercase tracking-wider">Size</label>
                                    <input
                                        type="number"
                                        value={selectedLayer.style.fontSize}
                                        onChange={(e) => onUpdateTextLayer(selectedLayer.id, {
                                            style: { ...selectedLayer.style, fontSize: parseInt(e.target.value) }
                                        })}
                                        className="w-full px-2 py-1.5 rounded bg-background border border-border text-sm text-foreground"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] text-muted-foreground uppercase tracking-wider">Rotation</label>
                                    <input
                                        type="number"
                                        value={selectedLayer.rotation}
                                        onChange={(e) => onUpdateTextLayer(selectedLayer.id, { rotation: parseInt(e.target.value) })}
                                        className="w-full px-2 py-1.5 rounded bg-background border border-border text-sm text-foreground"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] text-muted-foreground uppercase tracking-wider">Color</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        value={selectedLayer.style.fill}
                                        onChange={(e) => onUpdateTextLayer(selectedLayer.id, {
                                            style: { ...selectedLayer.style, fill: e.target.value }
                                        })}
                                        className="w-10 h-8 rounded cursor-pointer"
                                    />
                                    <input
                                        type="text"
                                        value={selectedLayer.style.fill}
                                        onChange={(e) => onUpdateTextLayer(selectedLayer.id, {
                                            style: { ...selectedLayer.style, fill: e.target.value }
                                        })}
                                        className="flex-1 px-2 py-1.5 rounded bg-background border border-border text-sm text-foreground"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    );
                })()}
            </AnimatePresence>
        </div>
    );

    const renderLayersPanel = () => (
        <div className="space-y-2">
            <div className="p-4 text-center text-muted-foreground text-sm">
                <Layers className="mx-auto mb-2 opacity-50" size={32} />
                <p>Layer management coming soon!</p>
                <p className="text-xs mt-1">Use the timeline to manage your layers.</p>
            </div>
        </div>
    );

    const STICKERS = [
        '/images/stickers/cat_01.png',
        '/images/stickers/cat_02_angry.png',
        '/images/stickers/cat_03_stretch.png',
        '/images/stickers/cat_04_ball.png',
        '/images/stickers/cat_05_dizzy.png',
        '/images/stickers/cat_06_love.png',
        '/images/stickers/cat_07_writing.png',
        '/images/stickers/cat_08_hearteyes.png',
    ];

    const renderStickersPanel = () => (
        <div className="space-y-4">
            <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Stickers</label>
                <div className="grid grid-cols-4 gap-2">
                    {STICKERS.map((url, i) => (
                        <button
                            key={i}
                            onClick={() => onAddStickerLayer(url)}
                            className="aspect-square bg-muted/50 rounded-lg p-2 hover:bg-primary/20 hover:scale-105 transition-all flex items-center justify-center relative border border-transparent hover:border-primary"
                        >
                            <img src={url} alt="sticker" className="w-full h-full object-contain pointer-events-none" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col h-full bg-card/95 backdrop-blur-xl border-l border-border">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-bold text-foreground">Properties</h2>
                <div className="flex gap-1">
                    <button
                        onClick={() => setActiveTab('filters')}
                        className={cn(
                            'p-2 rounded-lg transition-colors',
                            activeTab === 'filters' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Palette size={16} />
                    </button>
                    <button
                        onClick={() => setActiveTab('text')}
                        className={cn(
                            'p-2 rounded-lg transition-colors',
                            activeTab === 'text' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <TypeIcon size={16} />
                    </button>
                    <button
                        onClick={() => setActiveTab('stickers')}
                        className={cn(
                            'p-2 rounded-lg transition-colors',
                            activeTab === 'stickers' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Smile size={16} />
                    </button>
                    <button
                        onClick={() => setActiveTab('layers')}
                        className={cn(
                            'p-2 rounded-lg transition-colors',
                            activeTab === 'layers' ? 'bg-primary/20 text-primary' : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        <Layers size={16} />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
                {activeTab === 'filters' && renderFiltersPanel()}
                {activeTab === 'text' && renderTextPanel()}
                {activeTab === 'stickers' && renderStickersPanel()}
                {activeTab === 'layers' && renderLayersPanel()}
                {activeTab === 'crop' && renderCropPanel()}
            </div>
        </div>
    );
};
