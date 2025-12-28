import React from "react";
import { filterConfig } from "../../../utils/filter-utils";

interface FilterControlsProps {
    onChange: (filterName: string, value: number) => void;
}

export const FilterControls = ({ onChange }: FilterControlsProps) => {
    return (
        <div className="space-y-6">
            {filterConfig.map((config) => (
                <div key={config.id} className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{config.label}</span>
                    </div>
                    <input
                        type="range"
                        min={config.min}
                        max={config.max}
                        step={config.step}
                        defaultValue={0}
                        onChange={(e) => onChange(config.filter, parseFloat(e.target.value))}
                        className="w-full accent-primary h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                </div>
            ))}
        </div>
    );
};
