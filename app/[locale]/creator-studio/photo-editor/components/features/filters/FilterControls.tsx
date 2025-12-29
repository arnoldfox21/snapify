import Image from "next/image";
import React from "react";
import { filterConfig } from "../../../utils/filter-utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FILTER_PRESETS } from "../../../utils/filters/presets";

interface FilterControlsProps {
    onChange: (filterName: string, value: number) => void;
    onPresetChange?: (presetId: string) => void;
}

const getCSSFilter = (id: string) => {
    switch (id) {
        case 'vintage': return 'sepia(0.5) contrast(0.8) brightness(1.1)';
        case 'sepia': return 'sepia(1)';
        case 'grayscale': return 'grayscale(1)';
        case 'kodachrome': return 'contrast(1.2) saturate(1.3) sepia(0.3)';
        case 'technicolor': return 'saturate(2) contrast(1.2)';
        case 'polaroid': return 'sepia(0.2) contrast(1.1) brightness(1.1)';
        default: return 'none';
    }
};

export const FilterControls = ({ onChange, onPresetChange }: FilterControlsProps) => {
    return (
        <Tabs defaultValue="presets" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="presets">Presets</TabsTrigger>
                <TabsTrigger value="adjust">Adjust</TabsTrigger>
            </TabsList>

            <TabsContent value="presets" className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                    {FILTER_PRESETS.map((preset) => (
                        <button
                            key={preset.id}
                            onClick={() => onPresetChange?.(preset.id)}
                            className="flex flex-col items-center gap-2 group"
                        >
                            <div className="w-full aspect-square rounded-lg border border-border group-hover:border-primary transition-colors overflow-hidden relative bg-muted">
                                <Image
                                    src="/images/filter-ilustration.webp"
                                    alt={preset.name}
                                    fill
                                    sizes="(max-width: 768px) 33vw, 15vw"
                                    className="object-cover"
                                    style={{
                                        filter: getCSSFilter(preset.id)
                                    }}
                                />
                            </div>
                            <span className="text-[10px] text-muted-foreground group-hover:text-foreground transition-colors">
                                {preset.name}
                            </span>
                        </button>
                    ))}
                </div>

                <div className="pt-4 border-t border-border space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Filter Intensity</span>
                        <span className="text-foreground font-mono">
                            {/* TODO: Bind proper value */}
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-[10px] w-8 text-right text-muted-foreground">0%</span>
                        <input
                            type="range"
                            min={0}
                            max={1}
                            step={0.05}
                            defaultValue={1}
                            onChange={(e) => onPresetChange?.('intensity-' + e.target.value)}
                            className="flex-1 accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                        />
                        <span className="text-[10px] w-8 text-muted-foreground">100%</span>
                    </div>
                </div>
            </TabsContent>

            <TabsContent value="adjust" className="space-y-6">
                {filterConfig.map((config) => {
                    const isBipolar = config.min < 0; // e.g. -1 to 1

                    // Convert raw (-1..1) to percentage (-100..100)
                    const toPercentage = (val: number) => Math.round(val * 100);
                    // Convert percentage (-100..100) to raw
                    const toRaw = (val: number) => val / 100;

                    return (
                        <div key={config.id} className="space-y-2">
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{config.label}</span>
                                <span className="text-foreground font-mono">
                                    {/* Placeholder, will need real value passed in props or state if we want 2-way binding */}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] w-8 text-right text-muted-foreground">
                                    {isBipolar ? '-100' : '0'}%
                                </span>
                                <input
                                    type="range"
                                    min={isBipolar ? -100 : 0}
                                    max={100}
                                    step={1}
                                    defaultValue={0}
                                    onChange={(e) => {
                                        const percent = parseFloat(e.target.value);
                                        const raw = toRaw(percent);
                                        onChange(config.filter, raw);
                                    }}
                                    className="flex-1 accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                                />
                                <span className="text-[10px] w-8 text-muted-foreground">100%</span>
                            </div>
                        </div>
                    );
                })}
            </TabsContent>
        </Tabs>
    );
};
