import React from "react";
import { Layers, Wand2, Plus, SlidersHorizontal, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileNavProps {
    onToggleLayers: () => void;
    onToggleProperties: () => void;
    onAdd: () => void;
    activeTab: 'layers' | 'properties' | 'add' | null;
}

export const MobileNavigation = ({ onToggleLayers, onToggleProperties, onAdd, activeTab }: MobileNavProps) => {
    return (
        <div className="flex items-center justify-around h-full px-4 w-full">
            <Button
                variant="ghost"
                size="icon"
                className={activeTab === 'layers' ? "bg-muted text-primary" : "text-muted-foreground"}
                onClick={onToggleLayers}
            >
                <Layers className="w-6 h-6" />
            </Button>

            <Button
                variant="default" // Primary action
                size="icon"
                className="h-12 w-12 rounded-full shadow-lg -mt-6 border-4 border-background"
                onClick={onAdd}
            >
                <Plus className="w-6 h-6" />
            </Button>

            <Button
                variant="ghost"
                size="icon"
                className={activeTab === 'properties' ? "bg-muted text-primary" : "text-muted-foreground"}
                onClick={onToggleProperties}
            >
                <SlidersHorizontal className="w-6 h-6" />
            </Button>
        </div>
    );
};
