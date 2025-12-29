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
        <div className="flex items-center justify-around h-full px-6 w-full bg-background/80 backdrop-blur-xl border-t border-border pb-safe z-50 shadow-2xl">
            <button
                className={`p-3 rounded-2xl transition-all duration-300 flex flex-col items-center gap-1 ${activeTab === 'layers'
                    ? "bg-primary/20 text-primary scale-110 shadow-[0_0_15px_rgba(var(--primary),0.3)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                onClick={onToggleLayers}
            >
                <Layers className="w-6 h-6" strokeWidth={activeTab === 'layers' ? 2.5 : 1.5} />
            </button>

            <button
                className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary via-indigo-500 to-purple-600 shadow-[0_4px_20px_rgba(79,70,229,0.4)] -mt-10 border-[6px] border-background flex items-center justify-center text-primary-foreground active:scale-95 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(79,70,229,0.5)] hover:rotate-90 group"
                onClick={onAdd}
            >
                <Plus className="w-8 h-8 transition-transform duration-300 group-hover:rotate-90" strokeWidth={3} />
            </button>

            <button
                className={`p-3 rounded-2xl transition-all duration-300 flex flex-col items-center gap-1 ${activeTab === 'properties'
                    ? "bg-primary/20 text-primary scale-110 shadow-[0_0_15px_rgba(var(--primary),0.3)]"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                onClick={onToggleProperties}
            >
                <SlidersHorizontal className="w-6 h-6" strokeWidth={activeTab === 'properties' ? 2.5 : 1.5} />
            </button>
        </div>
    );
};
