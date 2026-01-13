import React from "react";
// @ts-ignore
import type { FabricObject } from "fabric";
import { ArrowUp, ArrowDown, Trash2, Image as ImageIcon, Type, Square, Circle, GripVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LayersPanelProps {
    layers: FabricObject[];
    activeObject: FabricObject | null;
    onMoveUp?: (layer: FabricObject) => void;
    onMoveDown?: (layer: FabricObject) => void;
    onDelete?: (layer: FabricObject) => void;
}

const getLayerIcon = (type: string) => {
    switch (type) {
        case 'image': return <ImageIcon size={14} className="text-blue-500" />;
        case 'i-text': return <Type size={14} className="text-green-500" />;
        case 'rect': return <Square size={14} className="text-red-500" />;
        case 'circle': return <Circle size={14} className="text-purple-500" />;
        default: return <Square size={14} className="text-gray-500" />;
    }
};

export const LayersPanel = ({ layers, activeObject, onMoveUp, onMoveDown, onDelete }: LayersPanelProps) => {
    return (
        <div className="p-4 h-full flex flex-col">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                Layers
                <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded-full text-foreground">{layers.length}</span>
            </h3>

            <div className="space-y-2 flex-1 overflow-y-auto pr-2">
                {layers.length === 0 && (
                    <div className="text-muted-foreground text-sm flex flex-col items-center justify-center p-8 border-2 border-dashed border-muted rounded-xl gap-2">
                        <div className="p-3 bg-muted rounded-full">
                            <ImageIcon size={20} className="text-muted-foreground/50" />
                        </div>
                        <span className="text-xs">No layers yet</span>
                    </div>
                )}
                <AnimatePresence mode="popLayout">
                    {layers.map((layer, index) => {
                        const isActive = activeObject === layer;
                        // @ts-ignore
                        const type = layer.type;
                        // @ts-ignore
                        const name = layer.name || `${type} ${index + 1}`;

                        return (
                            <motion.div
                                key={index} // Ideally use a unique ID if available, but object ref index works for simple list
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className={`
                                    group flex items-center justify-between p-3 rounded-lg text-sm cursor-pointer transition-all border
                                    ${isActive
                                        ? 'bg-primary/10 border-primary/20 shadow-sm border-l-4 border-l-primary'
                                        : 'hover:bg-accent/50 border-transparent hover:border-border border-l-4 border-l-transparent'
                                    }
                                `}
                            >
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className={`p-1.5 rounded-md ${isActive ? 'bg-background shadow-sm text-primary' : 'bg-muted'}`}>
                                        {getLayerIcon(type)}
                                    </div>
                                    <div className="flex flex-col min-w-0">
                                        <span className={`truncate text-sm ${isActive ? 'font-bold text-primary' : 'font-medium text-foreground'}`}>
                                            {name}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground capitalize truncate">
                                            {type === 'i-text' ? 'Text' : type}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onMoveUp?.(layer); }}
                                        className="p-1.5 hover:bg-background rounded-md text-muted-foreground hover:text-foreground shadow-sm border border-transparent hover:border-border"
                                        title="Move Forward"
                                    >
                                        <ArrowUp size={12} />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onMoveDown?.(layer); }}
                                        className="p-1.5 hover:bg-background rounded-md text-muted-foreground hover:text-foreground shadow-sm border border-transparent hover:border-border"
                                        title="Move Backward"
                                    >
                                        <ArrowDown size={12} />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1, color: "#ef4444" }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onDelete?.(layer); }}
                                        className="p-1.5 hover:bg-red-50 rounded-md text-muted-foreground hover:text-red-500 shadow-sm border border-transparent hover:border-red-100"
                                        title="Delete Layer"
                                    >
                                        <Trash2 size={12} />
                                    </motion.button>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
};
