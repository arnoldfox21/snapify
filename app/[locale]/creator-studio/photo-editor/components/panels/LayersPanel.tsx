import React from "react";
// @ts-ignore
import type { FabricObject } from "fabric";
import { ArrowUp, ArrowDown, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LayersPanelProps {
    layers: FabricObject[];
    activeObject: FabricObject | null;
    onMoveUp?: (layer: FabricObject) => void;
    onMoveDown?: (layer: FabricObject) => void;
    onDelete?: (layer: FabricObject) => void;
}

export const LayersPanel = ({ layers, activeObject, onMoveUp, onMoveDown, onDelete }: LayersPanelProps) => {
    return (
        <div className="p-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Layers</h3>

            <div className="space-y-1">
                {layers.length === 0 && (
                    <div className="text-muted-foreground text-xs italic p-2 text-center">No layers</div>
                )}
                <AnimatePresence>
                    {layers.map((layer, index) => {
                        const isActive = activeObject === layer;
                        // @ts-ignore
                        const type = layer.type;

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                layout
                                className={`flex items-center justify-between p-2 rounded text-sm group cursor-pointer transition-colors ${isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-accent text-muted-foreground'}`}
                            >
                                <div className="flex items-center gap-2 truncate">
                                    <span className="capitalize">{type}</span>
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onMoveUp?.(layer); }}
                                        className="p-1 hover:bg-background rounded text-muted-foreground hover:text-foreground"
                                        title="Move Up"
                                    >
                                        <ArrowUp size={12} />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onMoveDown?.(layer); }}
                                        className="p-1 hover:bg-background rounded text-muted-foreground hover:text-foreground"
                                        title="Move Down"
                                    >
                                        <ArrowDown size={12} />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1, color: "#ef4444" }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => { e.stopPropagation(); onDelete?.(layer); }}
                                        className="p-1 hover:bg-background rounded text-muted-foreground hover:text-red-500"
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
